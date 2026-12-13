/**
 * legal.js
 * What the three legal pages share (src/pages/[legal].astro): the tabs between them, the Contents label and the
 * date line. Each page's own text is in its file in this folder: privacy.js, terms.js, accessibility.js.
 * A page's `blocks` are its text in order:
 *   { type: "p", text }           a paragraph
 *   { type: "h2", text }          a numbered heading ("1. …": the number is added) and a Contents link
 *   { type: "list", items }       a bullet list
 *   { type: "contact" }           the business's name, address, email and phone from client.js
 * Every page here is a starting text, not legal advice: each client needs their own policy checked for their
 * state before launch.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { privacyPage } from "./privacy.js";
import { termsPage } from "./terms.js";
import { accessibilityPage } from "./accessibility.js";

// The tabs, in this order, and the pages built: /privacy/, /terms/, /accessibility/.
export const legalPages = [privacyPage, termsPage, accessibilityPage];

// "2026-11-01" → "November 1, 2026".
const longDate = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export const legalCopy = {
    tabsLabel: "Legal pages",
    contents: "Contents",
    // The document section's name for screen readers, so it is not a second "Privacy Policy" region.
    documentLabel: (title) => `${title}, full text`,
    // Phones: "10 parts" beside the folded Contents.
    parts: (number) => `${number} parts`,
    effective: (date) => `Effective ${longDate(date)}`,
    updated: (date) => `Last updated ${longDate(date)}`,
    contact: {
        email: "Email:",
        phone: "Phone:",
    },
};
