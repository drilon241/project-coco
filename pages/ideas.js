// ============================================================
// pages/ideas.js — WEDDING IDEAS PAGE
//
// Edit this file when you need to:
//   • Change the layout of idea cards
//   • Add new fields to display (e.g. an image, a rating)
//   • Change the "no results" message
//   • Modify the CTA section at the bottom
//
// To add/edit actual idea content, see: data/ideas.js
// To add/edit category buttons,    see: data/config.js
// ============================================================

import { renderHeader, renderFooter } from '../js/components.js';
import { weddingIdeas } from '../data/ideas.js';
import { siteConfig } from '../data/config.js';

/**
 * Renders the full Ideas page.
 *
 * @param {import('../js/state.js').AppState} state
 * @returns {string} HTML string
 */
export function renderIdeas(state) {
    return `
        ${renderHeader(state.getView())}

        <main>
            ${renderIdeasHero()}
            ${renderIdeasGrid(state.getCategory())}
            ${renderIdeasCTA()}
        </main>

        ${renderFooter()}
    `;
}

// ── HERO BANNER ────────────────────────────────────────────

function renderIdeasHero() {
    return `
        <section class="ideas-hero">
            <div class="container">
                <h2>Wedding Ideas & Inspiration</h2>
                <p>Explore curated ideas to bring your vision to life</p>
            </div>
        </section>
    `;
}

// ── FILTER BUTTONS + GRID ──────────────────────────────────

function renderIdeasGrid(selectedCategory) {
    const { categories } = siteConfig;

    const filteredIdeas = selectedCategory === 'all'
        ? weddingIdeas
        : weddingIdeas.filter(idea => idea.category === selectedCategory);

    const filterButtonsHTML = categories.map(cat => `
        <button
            data-category="${cat.id}"
            class="category-btn ${selectedCategory === cat.id ? 'active' : ''}">
            <span class="category-icon">${cat.icon}</span>
            ${cat.label}
        </button>
    `).join('');

    const ideasHTML = filteredIdeas.length > 0
        ? filteredIdeas.map(renderIdeaCard).join('')
        : `<div class="no-results">
               <p>No ideas in this category yet — check back soon!</p>
           </div>`;

    return `
        <section class="ideas-section">
            <div class="container">
                <div class="category-filters">
                    ${filterButtonsHTML}
                </div>
                <div class="ideas-grid">
                    ${ideasHTML}
                </div>
            </div>
        </section>
    `;
}

// ── SINGLE IDEA CARD ───────────────────────────────────────

/**
 * Renders one idea card.
 * Edit the HTML here to change how each card looks.
 *
 * @param {import('../js/types.js').WeddingIdea} idea
 * @returns {string} HTML string
 */
function renderIdeaCard(idea) {
    const tipsHTML = idea.tips
        .map(tip => `<li>${tip}</li>`)
        .join('');

    return `
        <div class="idea-card">
            <div class="idea-header">
                <h3>${idea.title}</h3>
                <span class="idea-cost">${idea.estimatedCost}</span>
            </div>
            <p class="idea-description">${idea.description}</p>
            <div class="idea-tips">
                <h4>Pro Tips:</h4>
                <ul>${tipsHTML}</ul>
            </div>
        </div>
    `;
}

// ── CTA SECTION ────────────────────────────────────────────

function renderIdeasCTA() {
    return `
        <section class="cta-section">
            <div class="container">
                <div class="cta-content">
                    <h2>Need Help Choosing?</h2>
                    <p>Our wedding planning experts can provide personalised recommendations</p>
                    <button data-nav="consultation" class="btn btn-primary">
                        Schedule Consultation
                    </button>
                </div>
            </div>
        </section>
    `;
}
