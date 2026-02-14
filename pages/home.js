// ============================================================
// pages/home.js — HOME PAGE
//
// Edit this file when you need to:
//   • Change the hero headline or subtitle
//   • Add/remove feature cards
//   • Change the quiz questions or options
//
// This file only handles the HOME page layout.
// ============================================================

import { renderHeader, renderFooter } from '../js/components.js';
import { siteConfig } from '../data/config.js';

/**
 * Renders the full Home page.
 *
 * @param {import('../js/state.js').AppState} state
 * @returns {string} HTML string
 */
export function renderHome(state) {
    return `
        ${renderHeader(state.getView())}

        <main>
            ${renderHero()}
            ${renderFeatures()}
            ${renderQuiz()}
        </main>

        ${renderFooter()}
    `;
}

// ── HERO ───────────────────────────────────────────────────

function renderHero() {
    return `
        <section class="hero">
            <div class="container">
                <div class="hero-content">
                    <h2 class="hero-title">Plan Your Dream Wedding</h2>
                    <p class="hero-subtitle">
                        Get personalised ideas and expert consultation for your perfect day
                    </p>
                    <div class="hero-buttons">
                        <button data-nav="ideas" class="btn btn-primary">Explore Ideas</button>
                        <button data-nav="consultation" class="btn btn-secondary">Book Consultation</button>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// ── FEATURE CARDS ──────────────────────────────────────────

function renderFeatures() {
    // Edit the features array to change the three cards
    const features = [
        {
            icon: '💡',
            title: 'Get Inspired',
            description: 'Browse curated wedding ideas across venues, catering, photography, and more'
        },
        {
            icon: '📋',
            title: 'Plan Smart',
            description: 'Filter ideas by budget, style, and guest count to match your vision'
        },
        {
            icon: '🎯',
            title: 'Expert Guidance',
            description: 'Book a personalised consultation for custom-tailored planning assistance'
        }
    ];

    const cardsHTML = features.map(f => `
        <div class="feature-card">
            <div class="feature-icon">${f.icon}</div>
            <h3>${f.title}</h3>
            <p>${f.description}</p>
        </div>
    `).join('');

    return `
        <section class="features">
            <div class="container">
                <h2 class="section-title">How We Help You</h2>
                <div class="features-grid">
                    ${cardsHTML}
                </div>
            </div>
        </section>
    `;
}

// ── QUIZ ───────────────────────────────────────────────────

function renderQuiz() {
    const { budgets, guestCounts, styles } = siteConfig.quizOptions;

    const buildOptions = (options) =>
        options.map(o => `<option value="${o.value}">${o.label}</option>`).join('');

    return `
        <section class="quiz-section">
            <div class="container">
                <div class="quiz-card">
                    <h2>Find Your Perfect Wedding Style</h2>
                    <p>Answer a few quick questions to get personalised recommendations</p>
                    <form id="quiz-form" class="quiz-form">

                        <div class="form-group">
                            <label for="quiz-budget">What's your estimated budget?</label>
                            <select id="quiz-budget" name="budget" required>
                                <option value="">Select budget range</option>
                                ${buildOptions(budgets)}
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="quiz-guests">How many guests?</label>
                            <select id="quiz-guests" name="guestCount" required>
                                <option value="">Select guest count</option>
                                ${buildOptions(guestCounts)}
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="quiz-style">What's your wedding style?</label>
                            <select id="quiz-style" name="style" required>
                                <option value="">Select a style</option>
                                ${buildOptions(styles)}
                            </select>
                        </div>

                        <button type="submit" class="btn btn-primary">Get Recommendations</button>
                    </form>
                </div>
            </div>
        </section>
    `;
}
