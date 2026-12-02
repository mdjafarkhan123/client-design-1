/**
 * legal.js
 * Legal pages (privacy, terms, accessibility). From 1200px: marks the Contents link of the part being read. On
 * phones the Contents are a <details> bar that opens without scripts; here it closes after a link is picked.
 * Loaded by interaction.js when the document comes near the screen.
 */

import { markCurrentPart } from "./utils.js";

let started = false;

export function init() {
    if (started) return;
    const legal = document.querySelector(".legal");
    if (!legal) return;
    started = true;

    const details = legal.querySelector(".legal__contents");
    details?.addEventListener("click", (event) => {
        if (event.target.closest(".legal__contents-link")) details.open = false;
    });

    const links = [...legal.querySelectorAll(".legal__toc-link")];
    if (links.length) markCurrentPart(legal, links, "legal__toc-link--current");
}
