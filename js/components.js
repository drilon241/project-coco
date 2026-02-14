// ============================================================
// js/components.js — SHARED HTML COMPONENTS
//
// Contains UI pieces reused across multiple pages:
//   • renderHeader()  — top navigation bar
//   • renderFooter()  — bottom footer
//
// Edit this file when you need to:
//   • Add a new nav link
//   • Change the logo or footer text
//   • Add a banner or announcement bar
// ============================================================

import { siteConfig } from '../data/config.js';

/**
 * Renders the site header with navigation.
 * The active page's nav link is highlighted automatically.
 *
 * @param {'home'|'ideas'|'consultation'} currentView
 * @returns {string} HTML string
 */
export function renderHeader(currentView) {
    const { logo, companyName } = siteConfig;

    const navLinks = [
        { view: 'home',         label: 'Home' },
        { view: 'ideas',        label: 'Wedding Ideas' },
        { view: 'consultation', label: 'Get Consultation', isCta: true },
    ];

    const linksHTML = navLinks.map(link => {
        const isActive  = currentView === link.view ? 'active' : '';
        const ctaClass  = link.isCta ? 'cta' : '';
        return `
            <button data-nav="${link.view}" class="nav-link ${ctaClass} ${isActive}">
                ${link.label}
            </button>
        `;
    }).join('');

    return `
        <header class="header">
            <div class="container">
                <nav class="nav">
                    <h1 class="logo">${logo} ${companyName}</h1>
                    <div class="nav-links">
                        ${linksHTML}
                    </div>
                </nav>
            </div>
        </header>
    `;
}

/**
 * Renders the site footer.
 * @returns {string} HTML string
 */
export function renderFooter() {
    return `
        <footer class="footer">
            <div class="container">
                <p>${siteConfig.footerText}</p>
            </div>
        </footer>
    `;
}
