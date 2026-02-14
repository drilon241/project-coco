// ============================================================
// js/events.js — ALL EVENT HANDLERS
//
// Edit this file when you need to:
//   • Change what happens when the quiz is submitted
//   • Change what happens when the consultation form is sent
//   • Add a new button action
//
// Every time the page re-renders, attachEventListeners() is
// called automatically to wire up the new HTML elements.
// ============================================================

/**
 * Wire up all buttons and forms on the current page.
 * Called automatically by state.render() after every update.
 *
 * @param {import('./state.js').AppState} state
 */
export function attachEventListeners(state) {
    attachNavLinks(state);
    attachCategoryFilters(state);
    attachQuizForm(state);
    attachConsultationForm();
}

// ── NAVIGATION LINKS ───────────────────────────────────────

function attachNavLinks(state) {
    document.querySelectorAll('[data-nav]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget.getAttribute('data-nav');
            if (target === 'home' || target === 'ideas' || target === 'consultation') {
                state.setView(target);
            }
        });
    });
}

// ── CATEGORY FILTER BUTTONS ────────────────────────────────

function attachCategoryFilters(state) {
    document.querySelectorAll('[data-category]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.currentTarget.getAttribute('data-category');
            if (category) state.setCategory(category);
        });
    });
}

// ── HOMEPAGE QUIZ ──────────────────────────────────────────

function attachQuizForm(state) {
    const form = document.getElementById('quiz-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);

        state.setPreferences({
            budget:     data.get('budget'),
            style:      data.get('style'),
            guestCount: data.get('guestCount')
        });

        // Navigate to Ideas page after quiz
        state.setView('ideas');
    });
}

// ── CONSULTATION FORM ──────────────────────────────────────

function attachConsultationForm() {
    const form = document.getElementById('consult-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);

        const contactData = {
            name:    data.get('name'),
            email:   data.get('email'),
            phone:   data.get('phone'),
            message: data.get('message')
        };

        // ── TODO: Replace this with your real backend call ──
        // Example with a service like Formspree (free tier):
        //
        // fetch('https://formspree.io/f/YOUR_FORM_ID', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(contactData)
        // });
        //
        // Or EmailJS:
        // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactData);
        // ────────────────────────────────────────────────────

        console.log('📬 Consultation request received:', contactData);
        showConsultationSuccess(form);
    });
}

/** Hide the form and show the thank-you message */
function showConsultationSuccess(form) {
    const successMessage = document.getElementById('form-success');
    if (!successMessage) return;

    form.style.display = 'none';
    successMessage.style.display = 'block';
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
