// ============================================================
// js/main.js — APPLICATION ENTRY POINT
//
// This is the ONLY script loaded by index.html.
// It just boots the app — all logic is in other files.
//
// You should almost never need to edit this file.
// ============================================================

import { state } from './state.js';

// Start the app as soon as the page loads
document.addEventListener('DOMContentLoaded', () => {
    state.render();
});
