// ============================================================
// js/state.js — APPLICATION STATE
//
// This file tracks what the app "remembers":
//   • Which page is currently showing
//   • Which ideas category is selected
//   • The user's quiz preferences
//
// You rarely need to edit this file unless you want to
// add new state (e.g., a search query, a selected idea).
//
// HOW STATE WORKS:
//   1. Any page can call state.setView('ideas') to navigate
//   2. Any page can call state.setCategory('venue') to filter
//   3. state.render() re-draws the page automatically
// ============================================================

import { renderHome }         from '../pages/home.js';
import { renderIdeas }        from '../pages/ideas.js';
import { renderConsultation } from '../pages/consultation.js';
import { attachEventListeners } from './events.js';

class AppState {
    constructor() {
        /** @type {'home'|'ideas'|'consultation'} */
        this.currentView = 'home';

        /** @type {string} */
        this.selectedCategory = 'all';

        /** @type {{ budget: string, style: string, guestCount: string }} */
        this.preferences = {
            budget: '',
            style: '',
            guestCount: ''
        };
    }

    // ── NAVIGATION ─────────────────────────────────────────

    /**
     * Switch to a different page and re-render.
     * @param {'home'|'ideas'|'consultation'} view
     */
    setView(view) {
        this.currentView = view;
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    getView() {
        return this.currentView;
    }

    // ── CATEGORY FILTER ────────────────────────────────────

    /**
     * Filter ideas by category and re-render.
     * @param {string} category - matches a category id from config.js
     */
    setCategory(category) {
        this.selectedCategory = category;
        this.render();
    }

    getCategory() {
        return this.selectedCategory;
    }

    // ── USER PREFERENCES ───────────────────────────────────

    /**
     * Save quiz answers (used when navigating to ideas page).
     * @param {{ budget?: string, style?: string, guestCount?: string }} prefs
     */
    setPreferences(prefs) {
        this.preferences = { ...this.preferences, ...prefs };
    }

    getPreferences() {
        return this.preferences;
    }

    // ── RENDERING ──────────────────────────────────────────

    /**
     * Re-draw the app based on the current view.
     * Called automatically whenever state changes.
     */
    render() {
        const app = document.getElementById('app');
        if (!app) return;

        switch (this.currentView) {
            case 'home':
                app.innerHTML = renderHome(this);
                break;
            case 'ideas':
                app.innerHTML = renderIdeas(this);
                break;
            case 'consultation':
                app.innerHTML = renderConsultation(this);
                break;
            default:
                console.error(`Unknown view: "${this.currentView}"`);
        }

        // Re-attach click handlers after every render
        attachEventListeners(this);
    }
}

// Single shared instance — import `state` anywhere in the app
export const state = new AppState();
