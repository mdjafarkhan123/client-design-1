/**
 * blogpost.js
 * Blog post contents column (from 1200px): marks the link of the part being read, the last heading (or the short
 * answer box) that has passed the top third of the screen. On phones the column is hidden and nothing is marked.
 * The phone contents bar is a <details> element: it opens without scripts; here it closes after a link is picked.
 * Loaded by interaction.js when the article comes near the screen.
 */

let started = false;

export function init() {
    if (started) return;
    const article = document.querySelector(".article");
    if (!article) return;
    started = true;

    // Phones: close the folded contents once a part is picked.
    const details = document.querySelector(".article__contents");
    details?.addEventListener("click", (event) => {
        if (event.target.closest(".article__contents-link")) details.open = false;
    });

    const links = [...document.querySelectorAll(".article__toc-link")];
    if (!links.length) return;

    const targets = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1)))).filter(Boolean);
    let current = null;

    const mark = () => {
        // The last target whose top is above the line a third of the way down; before the first, none.
        const line = window.innerHeight / 3;
        let index = -1;
        targets.forEach((target, i) => {
            if (target.getBoundingClientRect().top <= line) index = i;
        });
        const link = links[index] || null;
        if (link === current) return;
        current?.classList.remove("article__toc-link--current");
        current?.removeAttribute("aria-current");
        link?.classList.add("article__toc-link--current");
        link?.setAttribute("aria-current", "location");
        current = link;
    };

    // Only measure while the article is on screen.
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
    }).observe(article);
}
