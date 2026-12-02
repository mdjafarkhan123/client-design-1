/**
 * utils.js
 * Shared utility functions used across modules.
 * Import from here — never duplicate in individual modules.
 */

/**
 * Throttle a function to fire at most once per `delay` ms.
 * Guarantees a final call after the last invocation settles.
 *
 * @param {Function} func
 * @param {number} delay - milliseconds
 * @returns {Function}
 */
export function throttle(func, delay) {
    let timeoutId = null;
    let lastCall = 0;

    return function (...args) {
        const now = Date.now();
        const timeSinceLastCall = now - lastCall;

        if (timeSinceLastCall >= delay) {
            lastCall = now;
            func.apply(this, args);
        } else {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                lastCall = Date.now();
                func.apply(this, args);
            }, delay - timeSinceLastCall);
        }
    };
}

/**
 * A contents list beside a long text (blog post, legal pages): marks the link of the part being read, the last
 * target that has passed the line a third of the way down the screen; before the first, none. Measures only
 * while `section` is on screen.
 *
 * @param {Element} section - the text the links point into
 * @param {HTMLAnchorElement[]} links - links to ids in the page
 * @param {string} currentClass - the class the current link gets
 */
export function markCurrentPart(section, links, currentClass) {
    const targets = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))));
    let current = null;

    const mark = () => {
        const line = window.innerHeight / 3;
        let index = -1;
        targets.forEach((target, i) => {
            if (target && target.getBoundingClientRect().top <= line) index = i;
        });
        const link = links[index] || null;
        if (link === current) return;
        current?.classList.remove(currentClass);
        current?.removeAttribute("aria-current");
        link?.classList.add(currentClass);
        link?.setAttribute("aria-current", "location");
        current = link;
    };

    let frame = 0;
    const onScroll = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            mark();
        });
    };
    new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            window.addEventListener("scroll", onScroll, { passive: true });
            mark();
        } else {
            window.removeEventListener("scroll", onScroll);
        }
    }).observe(section);
}
