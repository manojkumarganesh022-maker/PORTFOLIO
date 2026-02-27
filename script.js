/* ==========================================
   Textile Portfolio – script.js
   Author: Manoj Kumar G
   Purpose: Minimal professional interactivity
   Frontend only – No frameworks
========================================== */

/* ---------- Smooth Scroll for Anchor Links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ---------- Fade-in Animation on Scroll ---------- */
const observerOptions = {
    threshold: 0.15
};

const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

/* Apply fade-in to sections */
document.querySelectorAll(
    '.about, .tasks, .education, .contact, .task-card, .edu-card'
).forEach(el => {
    el.classList.add('fade-in-hidden');
    fadeObserver.observe(el);
});

/* ---------- Task Card Safety (Image Link Only) ---------- */
/* Ensures task clicks always open the image directly */
document.querySelectorAll('.task-card').forEach(card => {
    card.addEventListener('click', function () {
        const link = this.getAttribute('href');
        if (link) {
            window.open(link, '_blank');
        }
    });
});

/* ---------- Optional: Dynamic Year in Footer ---------- */
const footerYear = document.querySelector('.footer-year');
if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

/* ==========================================
   End of script.js
========================================== */
