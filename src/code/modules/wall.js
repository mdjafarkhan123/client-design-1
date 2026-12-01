/**
 * wall.js
 * Reviews page, All reviews: shows the newest reviews (9 from 768px, 5 on phones) and a "Show more reviews" button
 * for the rest. Without this script every review shows and the button stays hidden. Loaded by interaction.js. Safe
 * when the section is absent.
 */

export function init() {
    const section = document.querySelector(".wall");
    const button = section?.querySelector(".wall__show");
    if (!section || !button) return;

    section.classList.add("wall--collapsed");
    button.hidden = false;
    button.addEventListener(
        "click",
        () => {
            const wide = window.matchMedia("(min-width: 768px)").matches;
            const limit = Number(wide ? button.dataset.limitWide : button.dataset.limitPhone);
            section.classList.remove("wall--collapsed");
            button.setAttribute("aria-expanded", "true");
            button.hidden = true;
            // Move focus to the first review that was hidden, so keyboard users carry on where they were.
            section.querySelector(`.wall__card[data-index="${limit}"]`)?.focus();
        },
        { once: true },
    );
}
