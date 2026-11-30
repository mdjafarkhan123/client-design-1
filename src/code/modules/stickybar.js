/**
 * stickybar.js
 * Phone sticky bar (Call · Text · Free quote, Footer.astro): hidden while the hero's call button
 * ([data-sticky-trigger]) or a quote form is on screen, so it never covers them. Loaded immediately.
 * Safe when the elements are absent: without them the bar stays on screen.
 */

export function initStickyBar() {
    const bar = document.querySelector(".sticky-bar");
    const watched = [...document.querySelectorAll("[data-sticky-trigger], .quote-form")];
    if (!bar || !watched.length || !("IntersectionObserver" in window)) return;

    const onScreen = new Set();
    // The strip under the sticky header does not count as on screen.
    const headerHeight = document.querySelector(".header")?.offsetHeight ?? 0;
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => (entry.isIntersecting ? onScreen.add(entry.target) : onScreen.delete(entry.target)));
            bar.classList.toggle("is-hidden", onScreen.size > 0);
        },
        { rootMargin: `-${headerHeight}px 0px 0px 0px` },
    );
    watched.forEach((element) => observer.observe(element));
}
