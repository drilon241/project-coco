// ============================================================
// data/ideas.js — WEDDING IDEAS CONTENT
//
// THIS IS THE MAIN FILE YOU'LL EDIT MOST OFTEN.
//
// To add a new idea:
//   1. Copy any existing block below
//   2. Paste it at the end of the array (before the last ']')
//   3. Change the id, title, description, category, cost, tips
//   4. Save — it appears on the site immediately!
//
// Valid categories: 'venue' | 'catering' | 'photography' | 'flowers' | 'music'
// ============================================================

/** @type {import('../js/types.js').WeddingIdea[]} */
export const weddingIdeas = [

    // ── VENUES ─────────────────────────────────────────────
    {
        id: 'venue-1',
        title: 'Garden Wedding',
        description: 'Beautiful outdoor ceremony in a botanical garden or private estate',
        category: 'venue',
        estimatedCost: '$3,000 – $8,000',
        tips: [
            'Have a backup indoor plan for weather',
            'Book 12–18 months in advance',
            'Consider sunset timing for best photos'
        ]
    },
    {
        id: 'venue-2',
        title: 'Beach Ceremony',
        description: 'Romantic seaside wedding with ocean views',
        category: 'venue',
        estimatedCost: '$2,000 – $6,000',
        tips: [
            'Check tide schedules in advance',
            'Provide shade for guests',
            'Sand-friendly footwear recommended'
        ]
    },
    {
        id: 'venue-3',
        title: 'Historic Venue',
        description: 'Classic wedding in a historic mansion, museum, or estate',
        category: 'venue',
        estimatedCost: '$5,000 – $15,000',
        tips: [
            'Often includes stunning architecture for photos',
            'May have vendor restrictions — check early',
            'Great for elegant, formal weddings'
        ]
    },

    // ── CATERING ───────────────────────────────────────────
    {
        id: 'catering-1',
        title: 'Plated Dinner',
        description: 'Traditional sit-down meal with multiple courses',
        category: 'catering',
        estimatedCost: '$75 – $150 per person',
        tips: [
            'Collect dietary restrictions with RSVPs',
            'Schedule a tasting before booking',
            'Always include vegetarian / vegan options'
        ]
    },
    {
        id: 'catering-2',
        title: 'Food Stations',
        description: 'Interactive buffet-style stations with various cuisines',
        category: 'catering',
        estimatedCost: '$50 – $100 per person',
        tips: [
            'Encourages guest mingling',
            'Allows for more variety in one meal',
            'Ensure clear signage for allergens'
        ]
    },
    {
        id: 'catering-3',
        title: 'Food Trucks',
        description: 'Casual, fun dining with specialty food trucks',
        category: 'catering',
        estimatedCost: '$30 – $60 per person',
        tips: [
            'Perfect for casual outdoor weddings',
            'Book multiple trucks to offer variety',
            'Confirm venue permits truck access'
        ]
    },

    // ── PHOTOGRAPHY ────────────────────────────────────────
    {
        id: 'photo-1',
        title: 'Full-Day Photography',
        description: 'Professional photographer from preparation to reception',
        category: 'photography',
        estimatedCost: '$2,500 – $5,000',
        tips: [
            'Review at least 3 full wedding portfolios',
            'Meet your photographer before booking',
            'Create a shot list of must-have photos'
        ]
    },
    {
        id: 'photo-2',
        title: 'Photo Booth',
        description: 'Interactive photo booth with props for guests',
        category: 'photography',
        estimatedCost: '$500 – $1,200',
        tips: [
            'Great entertainment between course changes',
            'Digital and print options both available',
            'Set it up near the bar for traffic'
        ]
    },

    // ── FLOWERS ────────────────────────────────────────────
    {
        id: 'flowers-1',
        title: 'Seasonal Bouquets',
        description: 'Fresh seasonal flowers for bridal party and table decorations',
        category: 'flowers',
        estimatedCost: '$1,500 – $3,500',
        tips: [
            'Seasonal flowers are significantly more affordable',
            'Book florist 6–8 months ahead',
            'Ask about allergy-safe options'
        ]
    },
    {
        id: 'flowers-2',
        title: 'Greenery & Minimalist',
        description: 'Modern aesthetic with eucalyptus, ferns, and minimal blooms',
        category: 'flowers',
        estimatedCost: '$800 – $2,000',
        tips: [
            'Trendy, photogenic, and cost-effective',
            'Works with almost any colour scheme',
            'Long-lasting — less wilting risk on warm days'
        ]
    },

    // ── MUSIC ──────────────────────────────────────────────
    {
        id: 'music-1',
        title: 'Live Band',
        description: 'Professional band for ceremony and reception',
        category: 'music',
        estimatedCost: '$2,000 – $6,000',
        tips: [
            'Attend a live performance before booking',
            'Discuss song requests and set timeline',
            'Confirm they supply their own PA system'
        ]
    },
    {
        id: 'music-2',
        title: 'DJ Services',
        description: 'Professional DJ with a huge music library',
        category: 'music',
        estimatedCost: '$800 – $2,000',
        tips: [
            'More music variety than a live band',
            'Can also MC speeches and announcements',
            'Share must-play and do-not-play lists early'
        ]
    }

];
