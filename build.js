// =============================================================
// build.js — SITE BUILDER
//
// This script runs during deployment (via GitHub Actions).
// It reads your content files and bakes them into the
// final site that goes live.
//
// You rarely need to edit this — it just works.
//
// To run locally: node build.js
// Output goes to: dist/ folder
// =============================================================

import fs   from 'fs';
import path from 'path';

const SRC  = '.';        // source files
const DIST = './dist';   // output folder GitHub Pages serves

// ── HELPERS ──────────────────────────────────────────────────

function readJSON(filePath) {
    try {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch {
        return null;
    }
}

function readAllJSON(folder) {
    if (!fs.existsSync(folder)) return [];
    return fs.readdirSync(folder)
        .filter(f => f.endsWith('.json'))
        .map(f => readJSON(path.join(folder, f)))
        .filter(Boolean);
}

/** Very simple Markdown → HTML (covers headings, bold, italic, paragraphs, lists) */
function markdownToHTML(md = '') {
    return md
        .replace(/^### (.+)$/gm, '<h3>$1</h3>')
        .replace(/^## (.+)$/gm, '<h2>$1</h2>')
        .replace(/^# (.+)$/gm, '<h1>$1</h1>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/^- (.+)$/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
        .replace(/\n\n/g, '</p><p>')
        .replace(/^(?!<[hul])(.+)$/gm, '<p>$1</p>')
        .replace(/<p><\/p>/g, '');
}

function readBlogPosts(folder) {
    if (!fs.existsSync(folder)) return [];

    return fs.readdirSync(folder)
        .filter(f => f.endsWith('.md'))
        .map(f => {
            const raw  = fs.readFileSync(path.join(folder, f), 'utf8');
            const meta = {};
            let body   = raw;

            // Parse frontmatter (--- key: value ---)
            const fmMatch = raw.match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/);
            if (fmMatch) {
                fmMatch[1].split('\n').forEach(line => {
                    const [key, ...val] = line.split(':');
                    if (key) meta[key.trim()] = val.join(':').trim();
                });
                body = fmMatch[2];
            }

            return {
                slug:       f.replace(/\.md$/, ''),
                title:      meta.title      || 'Untitled',
                date:       meta.date       || '',
                excerpt:    meta.excerpt    || '',
                coverImage: meta.coverImage || '',
                tags:       meta.tags       ? meta.tags.split(',').map(t => t.trim()) : [],
                body:       markdownToHTML(body)
            };
        })
        .sort((a, b) => new Date(b.date) - new Date(a.date)); // newest first
}

// ── COPY STATIC FILES ─────────────────────────────────────────

function copyDir(src, dest) {
    fs.mkdirSync(dest, { recursive: true });
    for (const item of fs.readdirSync(src)) {
        const srcPath  = path.join(src, item);
        const destPath = path.join(dest, item);
        if (fs.statSync(srcPath).isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

// ── BUILD ─────────────────────────────────────────────────────

function build() {
    console.log('🔨 Building site...');

    // Clean and create dist
    fs.rmSync(DIST, { recursive: true, force: true });
    fs.mkdirSync(DIST, { recursive: true });

    // Load content from CMS-generated files
    const settings = readJSON('data/settings.json') || {
        companyName:  'Perfect Day Planner',
        tagline:      'Plan Your Dream Wedding',
        logo:         '💍',
        footerText:   '© 2026 Perfect Day Planner.',
        contactEmail: 'hello@example.com'
    };

    const packages = readJSON('data/packages.json')?.packages || [];
    const ideas    = readAllJSON('data/ideas');
    const posts    = readBlogPosts('blog');

    // Write content as JS files the browser can load
    fs.mkdirSync(`${DIST}/data`, { recursive: true });
    fs.writeFileSync(`${DIST}/data/settings.js`,  `export const settings = ${JSON.stringify(settings, null, 2)};`);
    fs.writeFileSync(`${DIST}/data/packages.js`,  `export const packages = ${JSON.stringify(packages, null, 2)};`);
    fs.writeFileSync(`${DIST}/data/ideas.js`,     `export const weddingIdeas = ${JSON.stringify(ideas, null, 2)};`);
    fs.writeFileSync(`${DIST}/data/blogPosts.js`, `export const blogPosts = ${JSON.stringify(posts, null, 2)};`);

    // Copy all site files (JS, CSS, pages, admin)
    const foldersToCoby = ['js', 'pages', 'styles', 'admin'];
    for (const folder of foldersToCoby) {
        if (fs.existsSync(folder)) copyDir(folder, `${DIST}/${folder}`);
    }

    // Copy images
    if (fs.existsSync('public')) copyDir('public', `${DIST}`);

    // Copy index.html
    fs.copyFileSync('index.html', `${DIST}/index.html`);

    console.log(`✅ Built ${ideas.length} ideas, ${posts.length} blog posts`);
    console.log(`📁 Output: ${DIST}/`);
}

build();
