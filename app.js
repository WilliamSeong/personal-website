// Reveal sections as they scroll into view.
// Gracefully no-ops when reduced motion is preferred or IntersectionObserver
// is unavailable — the CSS falls back to fully visible content.
(function () {
    const revealables = document.querySelectorAll('.reveal');
    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealables.forEach((el) => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealables.forEach((el) => observer.observe(el));
})();
