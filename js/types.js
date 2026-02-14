// ============================================================
// types.js — ALL SHARED DATA TYPES
//
// Edit this file when you need to:
//   • Add a new field to a wedding idea
//   • Add a new field to the contact form
//   • Add new user preference options
//
// IMPORTANT: After changing a type here, search the rest of
// the codebase for places that use it and update those too.
// ============================================================

// This file contains JSDoc type definitions.
// They act like TypeScript interfaces but work in plain JS.
// They appear in your editor as autocomplete hints.

/**
 * @typedef {Object} WeddingIdea
 * @property {string} id            - Unique identifier, e.g. 'venue-1'
 * @property {string} title         - Display title, e.g. 'Garden Wedding'
 * @property {string} description   - One-sentence description
 * @property {'venue'|'catering'|'photography'|'flowers'|'music'} category
 * @property {string} estimatedCost - e.g. '$3,000 - $8,000'
 * @property {string[]} tips        - Array of short pro-tip strings
 */

/**
 * @typedef {Object} UserPreferences
 * @property {string} budget     - e.g. 'under-10k'
 * @property {string} style      - e.g. 'classic'
 * @property {string} guestCount - e.g. 'medium'
 */

/**
 * @typedef {Object} ContactFormData
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {string} message
 */

/**
 * @typedef {'home'|'ideas'|'consultation'} ViewName
 */

// No runtime code needed — this file is documentation + hints only.
export {};
