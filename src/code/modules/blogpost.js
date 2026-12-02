/**
 * blogpost.js
 * Blog post contents column (from 1200px): marks the link of the part being read, the last heading (or the short
 * answer box) that has passed the top third of the screen. On phones the column is hidden and nothing is marked.
 * The phone contents bar is a <details> element: it opens without scripts; here it closes after a link is picked.
 * Loaded by interaction.js when the article comes near the screen.
 */

import { markCurrentPart } from "./utils.js";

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
    if (links.length) markCurrentPart(article, links, "article__toc-link--current");
}
