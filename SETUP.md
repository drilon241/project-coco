# 🚀 Setup Guide — From Zero to Live

Follow these steps in order. Each one takes 5–15 minutes.
Total time: about 1 hour.

---

## Step 1 — Create your GitHub repository

1. Go to **github.com** → click the **+** button → **New repository**
2. Name it: `wedding-planner`
3. Set it to **Public** (required for free GitHub Pages)
4. **Don't** tick "Add a README" — leave everything unchecked
5. Click **Create repository**

---

## Step 2 — Upload your files

1. On the empty repo page, click **uploading an existing file**
2. Drag the entire `wedding-planner-v3` folder contents in
   (everything inside the folder — not the folder itself)
3. Make sure you can see these in the file list before committing:
   - `index.html`
   - `build.js`
   - `package.json`
   - `admin/` folder
   - `data/` folder
   - `blog/` folder
   - `js/` folder
   - `pages/` folder
   - `styles/` folder
   - `.github/workflows/deploy.yml`
4. Scroll down → type commit message: `Initial upload`
5. Click **Commit changes**

---

## Step 3 — Update the CMS config with your repo details

1. In your repo, click on `admin/config.yml`
2. Click the **pencil icon** (Edit)
3. Find this line near the top:
   ```
   repo: YOUR-GITHUB-USERNAME/YOUR-REPO-NAME
   ```
4. Replace it with your actual details, e.g.:
   ```
   repo: janedoe/wedding-planner
   ```
5. Click **Commit changes**

---

## Step 4 — Enable GitHub Pages

1. In your repo, click **Settings** (top tab)
2. Click **Pages** in the left sidebar
3. Under **Source**, select **GitHub Actions**
4. That's it — no other settings needed

GitHub will now run your build automatically.
Wait about 60 seconds, then refresh the page.
You'll see: *"Your site is live at https://USERNAME.github.io/wedding-planner/"*

---

## Step 5 — Set up the CMS OAuth (so your partner can log in)

The CMS uses GitHub OAuth to let your partner log in securely.
You need to register your site as a GitHub OAuth app.

1. Go to **github.com → Settings → Developer settings → OAuth Apps**
   (direct link: https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in:
   - **Application name:** Wedding Planner CMS
   - **Homepage URL:** `https://USERNAME.github.io/wedding-planner`
   - **Authorization callback URL:** `https://USERNAME.github.io/wedding-planner/`
4. Click **Register application**
5. Copy the **Client ID** — you'll need it in the next step

### Add the Client ID to your CMS config

1. Go back to your repo → `admin/config.yml`
2. Click Edit (pencil)
3. Under the `backend:` section, add:
   ```yaml
   backend:
     name: github
     repo: USERNAME/wedding-planner
     branch: main
     base_url: https://sveltia-cms-auth.pages.dev  # free OAuth proxy
   ```
4. Commit changes

> **Note:** `sveltia-cms-auth` is a free, open-source OAuth proxy that handles
> GitHub login without needing your own server. It's safe and widely used.

---

## Step 6 — Invite your partner as a collaborator

1. In your repo → **Settings** → **Collaborators**
2. Click **Add people**
3. Enter her GitHub username or email
4. She accepts the invite from her email
5. She can now log into the CMS at:
   `https://USERNAME.github.io/wedding-planner/admin/`

---

## Step 7 — Test everything

Check these work before showing anyone:

- [ ] `https://USERNAME.github.io/wedding-planner/` loads the homepage
- [ ] Navigation between pages works
- [ ] `https://USERNAME.github.io/wedding-planner/admin/` shows the CMS login
- [ ] Your partner can log in and see the editor
- [ ] She edits an idea title → hits Save → site rebuilds in ~60 seconds
- [ ] Contact form shows success message when submitted

---

## Your partner's daily workflow

Once set up, she never touches GitHub or code. Her workflow is:

1. Go to `https://USERNAME.github.io/wedding-planner/admin/`
2. Log in with her GitHub account
3. Click **Wedding Ideas** → **New Idea** or click an existing one to edit
4. Fill in the form, upload a photo, click **Publish**
5. Site updates automatically within 60 seconds

---

## Common problems

| Problem | Fix |
|---|---|
| Build fails in GitHub Actions | Click Actions tab in your repo → click the failed run → read the error |
| Admin page shows "No OAuth credentials" | You haven't completed Step 5 yet |
| Partner can't log in to CMS | Make sure you've added her as a collaborator (Step 6) |
| Site shows old content | Wait 60 seconds and hard-refresh (Ctrl+Shift+R) |
| Ideas not showing on site | Check the JSON file in `data/ideas/` is valid (no missing commas) |

---

## Adding a custom domain later (when you're ready)

1. Buy a domain (Namecheap or Google Domains, ~$12/year)
2. In GitHub repo → Settings → Pages → Custom domain → enter your domain
3. In your domain registrar → DNS settings → add a CNAME record:
   - Name: `www`
   - Value: `USERNAME.github.io`
4. Wait up to 24 hours for DNS to propagate
5. Tick "Enforce HTTPS" in GitHub Pages settings

That's the entire setup. No servers, no monthly fees, no DevOps.
