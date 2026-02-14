# 💍 Wedding Planner Platform

A clean, structured platform for couples exploring wedding ideas and booking consultations.

---

## 📁 File Structure — What Goes Where

```
wedding-planner/
│
├── index.html              ← Entry point. Loads CSS and main.js. Rarely edited.
│
├── data/                   ← CONTENT — edit these most often
│   ├── ideas.js            ← All wedding ideas (add/edit/remove ideas here)
│   └── config.js           ← Site name, pricing, categories, quiz options
│
├── pages/                  ← PAGE LAYOUTS — one file per page
│   ├── home.js             ← Homepage: hero, features, quiz
│   ├── ideas.js            ← Ideas page: filter buttons, cards grid
│   └── consultation.js     ← Consultation page: info panel + contact form
│
├── js/                     ← APP LOGIC — rarely needs changing
│   ├── main.js             ← Entry point. Just boots the app.
│   ├── state.js            ← Tracks current page, selected category, preferences
│   ├── events.js           ← Button clicks, form submissions
│   ├── components.js       ← Shared header and footer
│   └── types.js            ← Documentation of data shapes (no runtime code)
│
└── styles/                 ← STYLING — split by concern
    ├── base.css            ← Colours, fonts, spacing variables. Change brand here.
    ├── components.css      ← Buttons, nav, forms, cards, footer
    ├── pages.css           ← Hero, features grid, ideas layout, consultation layout
    └── responsive.css      ← All mobile / tablet breakpoints
```

---

## ✏️ How to Make Common Changes

### Change the company name or colours
→ Open `data/config.js` and edit `companyName`, `logo`, `tagline`  
→ Open `styles/base.css` and change the CSS variables at the top (`--color-primary`, etc.)

### Add a new wedding idea
→ Open `data/ideas.js`  
→ Copy any existing idea block and paste it at the bottom of the array  
→ Edit the `id`, `title`, `description`, `category`, `estimatedCost`, and `tips`  
→ Save — it appears on the site immediately

### Add a new category
→ Open `data/config.js` → add to the `categories` array  
→ Open `data/ideas.js` → add ideas with the new category value

### Update consultation pricing
→ Open `data/config.js` → edit the `packages` array

### Change what happens when a form is submitted
→ Open `js/events.js` → find `attachConsultationForm()` and update the TODO section

### Change the homepage text
→ Open `pages/home.js` → edit `renderHero()` or `renderFeatures()`

### Change mobile breakpoints
→ Open `styles/responsive.css`

---

## 🚀 Deployment

### Fastest — Netlify Drop (2 minutes)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire project folder into the browser
3. Share the live URL!

### Best — GitHub Pages (5 minutes)
1. Create a new GitHub repository (set it to Public)
2. Upload all files, keeping the folder structure intact
3. Go to Settings → Pages → Source: `main` branch → Save
4. Your site is live at `https://USERNAME.github.io/wedding-planner/`

> ⚠️ The app uses ES Modules (`import`/`export`). You **must** serve it over HTTP — double-clicking `index.html` won't work locally. Use one of these instead:
> - `python -m http.server 8000` (then visit `http://localhost:8000`)
> - VS Code's **Live Server** extension (right-click `index.html` → Open with Live Server)
> - Any of the deployment options above

---

## 🔧 Connecting the Contact Form to Email

When you're ready to receive real enquiries, open `js/events.js` and find the TODO comment inside `attachConsultationForm()`. Replace it with one of:

**Option A — Formspree (easiest, free tier available)**
```js
fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contactData)
});
```

**Option B — EmailJS (no backend needed)**
```js
emailjs.send('SERVICE_ID', 'TEMPLATE_ID', contactData);
```

---

## 🐛 Troubleshooting

| Problem | Fix |
|---|---|
| Blank page when opening `index.html` directly | Serve via HTTP (see deployment section above) |
| Styles look wrong | Check all four CSS files are present in `styles/` |
| Ideas not showing | Check category name in `ideas.js` matches one in `config.js` |
| Console error about `import` | You must use a local server, not the file:// protocol |
