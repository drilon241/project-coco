// ============================================================
// data/config.js — SITE-WIDE SETTINGS
//
// Edit this file when you need to:
//   • Change your company name / tagline
//   • Update consultation pricing
//   • Add or rename navigation links
//   • Change the footer text
//   • Update category labels or icons
//
// This is the ONE place for all settings — never scattered
// across different page files.
// ============================================================

export const siteConfig = {

    // ── BRAND ──────────────────────────────────────────────
    companyName: 'Perfect Day Planner',
    logo: '💍',
    tagline: 'Plan Your Dream Wedding',
    footerText: '© 2026 Perfect Day Planner. Making your dreams come true.',

    // ── IDEA CATEGORIES ────────────────────────────────────
    // Controls the filter buttons on the Ideas page.
    // To add a new category:
    //   1. Add it here
    //   2. Add ideas with that category in data/ideas.js
    categories: [
        { id: 'all',           label: 'All Ideas',   icon: '✨' },
        { id: 'venue',         label: 'Venues',      icon: '🏛️' },
        { id: 'catering',      label: 'Catering',    icon: '🍽️' },
        { id: 'photography',   label: 'Photography', icon: '📸' },
        { id: 'flowers',       label: 'Flowers',     icon: '💐' },
        { id: 'music',         label: 'Music',       icon: '🎵' },
    ],

    // ── CONSULTATION PACKAGES ──────────────────────────────
    // Edit prices, names, and descriptions here.
    // Set 'featured: true' on the one you want highlighted.
    packages: [
        {
            name: 'Initial Consultation',
            price: '$150',
            description: '1-hour session to discuss your vision',
            featured: false
        },
        {
            name: 'Planning Package',
            price: '$500',
            description: '3 sessions + vendor coordination',
            featured: true
        },
        {
            name: 'Full Service',
            price: 'Custom',
            description: 'Complete planning from start to finish',
            featured: false
        }
    ],

    // ── CONSULTATION BENEFITS ──────────────────────────────
    // The bullet-point list on the consultation page.
    consultationBenefits: [
        'One-on-one session with a certified wedding planner',
        'Personalised vendor recommendations',
        'Custom budget planning and optimisation',
        'Timeline creation and milestone tracking',
        'Design and theme development',
        'Stress-free planning support'
    ],

    // ── QUIZ OPTIONS ───────────────────────────────────────
    // Dropdown options for the homepage quiz.
    quizOptions: {
        budgets: [
            { value: 'under-10k', label: 'Under $10,000' },
            { value: '10k-25k',   label: '$10,000 – $25,000' },
            { value: '25k-50k',   label: '$25,000 – $50,000' },
            { value: '50k-plus',  label: '$50,000+' },
        ],
        guestCounts: [
            { value: 'small',  label: 'Intimate (under 50)' },
            { value: 'medium', label: 'Medium (50–150)' },
            { value: 'large',  label: 'Large (150+)' },
        ],
        styles: [
            { value: 'classic',   label: 'Classic & Elegant' },
            { value: 'rustic',    label: 'Rustic & Bohemian' },
            { value: 'modern',    label: 'Modern & Minimalist' },
            { value: 'romantic',  label: 'Romantic & Whimsical' },
            { value: 'beach',     label: 'Beach & Coastal' },
        ]
    }
};
