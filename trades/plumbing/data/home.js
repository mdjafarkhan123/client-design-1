/**
 * home.js
 * Homepage copy (src/pages/index.astro). Add one named export per homepage section as it is designed
 * (hero, services, reviews...), and render the page from them.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

export const homeSeo = {
    title: `${publicSite.name} | ${publicSite.city}, ${publicSite.region}`,
    description: `${publicSite.name} serves homes and businesses across ${publicSite.areaName}. Licensed, insured and local. Call or text for a free quote.`,
};

// Hero: the photo is images/home/hero.jpg. The title is written before its accent word, which shows in italics.
export const hero = {
    title: `${publicSite.city} plumbers who fix it right,`,
    accent: "guaranteed.",
    lead: "Leaks, clogs, water heaters and burst pipes. A flat price before we start, and a clean home when we leave.",
    licensed: "Licensed & insured",
    call: `Call ${publicSite.contact.phone}`,
    text: "Text us a photo",
    imageAlt: "A plumber in uniform smiling as he repairs the pipes under a kitchen sink",
};

// The moving band of review sites and awards under the hero photo. Names show as wordmarks.
export const proofLogos = {
    label: "Find our reviews on",
    items: ["Google", "Yelp", "Angi", "BBB", "HomeAdvisor", "Nextdoor", "Facebook"],
};
