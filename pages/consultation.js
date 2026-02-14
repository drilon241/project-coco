// ============================================================
// pages/consultation.js — CONSULTATION PAGE
//
// Edit this file when you need to:
//   • Change form fields (add phone ext, date picker, etc.)
//   • Change the success/thank-you message
//   • Rearrange the two-column layout
//
// To update pricing packages, see: data/config.js
// To update the benefits list,    see: data/config.js
// ============================================================

import { renderHeader, renderFooter } from '../js/components.js';
import { siteConfig } from '../data/config.js';

/**
 * Renders the full Consultation page.
 *
 * @param {import('../js/state.js').AppState} state
 * @returns {string} HTML string
 */
export function renderConsultation(state) {
    return `
        ${renderHeader(state.getView())}

        <main>
            <section class="consultation-section">
                <div class="container">
                    <div class="consultation-content">
                        ${renderConsultationInfo()}
                        ${renderConsultationForm()}
                    </div>
                </div>
            </section>
        </main>

        ${renderFooter()}
    `;
}

// ── LEFT COLUMN: INFO ──────────────────────────────────────

function renderConsultationInfo() {
    const { consultationBenefits, packages } = siteConfig;

    const benefitsHTML = consultationBenefits
        .map(b => `<li>✅ ${b}</li>`)
        .join('');

    const packagesHTML = packages.map(pkg => `
        <div class="package ${pkg.featured ? 'featured' : ''}">
            <h4>${pkg.name}</h4>
            <p class="price">${pkg.price}</p>
            <p>${pkg.description}</p>
        </div>
    `).join('');

    return `
        <div class="consultation-info">
            <h2>Custom Wedding Planning Consultation</h2>
            <p class="lead">
                Let our expert planners help you create the perfect wedding
                tailored to your unique vision and needs.
            </p>

            <div class="services-list">
                <h3>What You Get:</h3>
                <ul>${benefitsHTML}</ul>
            </div>

            <div class="pricing-info">
                <h3>Consultation Packages:</h3>
                <div class="packages">
                    ${packagesHTML}
                </div>
            </div>
        </div>
    `;
}

// ── RIGHT COLUMN: FORM ─────────────────────────────────────

function renderConsultationForm() {
    return `
        <div class="consultation-form-container">
            <h3>Request a Consultation</h3>

            <form id="consult-form" class="contact-form">

                <div class="form-group">
                    <label for="name">Your Name *</label>
                    <input
                        type="text" id="name" name="name" required
                        placeholder="Enter your full name">
                </div>

                <div class="form-group">
                    <label for="email">Email Address *</label>
                    <input
                        type="email" id="email" name="email" required
                        placeholder="your.email@example.com">
                </div>

                <div class="form-group">
                    <label for="phone">Phone Number *</label>
                    <input
                        type="tel" id="phone" name="phone" required
                        placeholder="(123) 456-7890">
                </div>

                <div class="form-group">
                    <label for="wedding-date">Wedding Date (if known)</label>
                    <input type="date" id="wedding-date" name="weddingDate">
                </div>

                <div class="form-group">
                    <label for="message">Tell Us About Your Vision *</label>
                    <textarea
                        id="message" name="message" rows="5" required
                        placeholder="Share your dream wedding details, budget, guest count, style preferences, or any questions…">
                    </textarea>
                </div>

                <button type="submit" class="btn btn-primary btn-full">
                    Submit Consultation Request
                </button>

                <p class="form-note">
                    We'll respond within 24 hours to schedule your consultation.
                </p>
            </form>

            <!-- Shown after successful form submission -->
            <div id="form-success" class="success-message" style="display:none;">
                <h3>✅ Request Received!</h3>
                <p>
                    Thank you for your interest! We'll contact you within 24 hours
                    to schedule your consultation.
                </p>
            </div>
        </div>
    `;
}
