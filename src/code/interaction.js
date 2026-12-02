/**
 * interaction.js
 * Orchestrator — the only file that loads immediately.
 * Everything else is imported dynamically on demand.
 *
 * Loading strategy:
 *  1. menu.js          → immediate (tiny, must work before interaction)
 *  2. animation.js     → on first user interaction OR after 10s
 *  3. lazy.js          → on first user interaction OR after 10s
 *  4. Section modules  → when their section is 200px from the viewport
 */

// ─────────────────────────────────────────────
// 1. MOBILE MENU — loads immediately, it's ~20 lines
// ─────────────────────────────────────────────
import { initMobileMenu } from "./modules/menu.js";
import { initStickyBar } from "./modules/stickybar.js";
initMobileMenu();
// Phone sticky bar — immediate too, so it hides before the visitor scrolls.
initStickyBar();
// A claimed offer from another page (/?offer=<id>#quote): show it in the quote form straight away.
if (new URLSearchParams(location.search).has("offer")) {
    import("./modules/offers.js").then((module) => module.applyFromUrl());
}
// The thank-you page: the visitor's name and sent fields, on the first screen.
if (document.querySelector(".thanks")) {
    import("./modules/thankyou.js").then((module) => module.init());
}
// The one-row quote form in service and town page heroes: on the first screen, so it loads straight away.
if (document.querySelector(".quote-form--row")) {
    import("./modules/quoteform.js").then((module) => module.init());
}

// ─────────────────────────────────────────────
// 2. CORE (Lenis + GSAP + lazy load)
//    Triggered by first interaction or 10s timeout
// ─────────────────────────────────────────────
let coreLoaded = false;
let coreTimeoutId;

async function loadCore() {
    if (coreLoaded) return;
    coreLoaded = true;

    // Cancel the 10s timeout if interaction fired first
    clearTimeout(coreTimeoutId);

    // Remove all remaining event listeners — only the
    // fired event was removed by once:true, the rest stay
    CORE_EVENTS.forEach((e) => window.removeEventListener(e, loadCore));

    try {
        const [animationModule, lazyModule] = await Promise.all([
            import("./modules/animation.js"),
            import("./modules/lazy.js"),
        ]);
        animationModule.init();
        lazyModule.init();
    } catch (err) {
        console.error("[core] Failed to load:", err);
    }
}

const CORE_EVENTS = [
    "scroll",
    "mousemove",
    "mousedown",
    "touchstart",
    "keydown",
];

CORE_EVENTS.forEach((e) =>
    window.addEventListener(e, loadCore, { once: true, passive: true }),
);

// Fallback — load after 10s even with no interaction
coreTimeoutId = setTimeout(() => {
    CORE_EVENTS.forEach((e) => window.removeEventListener(e, loadCore));
    loadCore();
}, 10000);

// ─────────────────────────────────────────────
// 3. SECTION MODULES — each loads when its section
//    is 200px from entering the viewport
// ─────────────────────────────────────────────
const SECTION_MODULES = {
    // Add one entry per section that needs a script, e.g.:
    // ".faq": () => import("./modules/accordion.js"),
    ".reviews": () => import("./modules/reviews.js"),
    ".work": () => import("./modules/work.js"),
    ".offers": () => import("./modules/offers.js"),
    // Offers page: its tickets and its form's "Your offer" dropdown (offers.js starts once).
    ".coupons": () => import("./modules/offers.js"),
    ".claim": () => import("./modules/offers.js"),
    ".faq": () => import("./modules/faq.js"),
    ".wall": () => import("./modules/wall.js"),
    ".projects": () => import("./modules/projects.js"),
    ".message-form": () => import("./modules/messageform.js"),
    ".footer": () => import("./modules/footer.js"),
    // Blog post: marks the part being read in the contents column; closes the phone contents after a pick.
    ".article__body": () => import("./modules/blogpost.js"),
    // Legal pages: the same for their Contents.
    ".legal__body": () => import("./modules/legal.js"),
};

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(async (entry) => {
            if (!entry.isIntersecting) return;

            const selector = entry.target.dataset.lazyModule;
            const loader = SECTION_MODULES[selector];

            if (!loader) return;

            sectionObserver.unobserve(entry.target);

            try {
                const module = await loader();
                module.init?.();
            } catch (err) {
                console.error(
                    `[section] Failed to load module for ${selector}:`,
                    err,
                );
            }
        });
    },
    { rootMargin: "200px" },
);

// Attach observer to each section that has a module
Object.keys(SECTION_MODULES).forEach((selector) => {
    const el = document.querySelector(selector);
    if (el) {
        el.dataset.lazyModule = selector;
        sectionObserver.observe(el);
    }
});
