/**
 * home.js
 * Homepage copy (src/pages/index.astro). Add one named export per homepage section as it is designed
 * (hero, services, reviews...), and render the page from them.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite, yearsInBusiness } from "../../../src/data/client.js";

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

// About & team: the team photo is images/home/team.jpg, the owner's photo images/home/owner.jpg. The title is
// written before its accent words, which show in italics. The first stat counts the years since foundingYear in
// client.js; the others are the client's own numbers. Leave a stat out and the row closes up.
export const aboutSection = {
    label: `About ${publicSite.name.split(" ")[0]}`,
    title: "A family business,",
    accent: `since ${publicSite.foundingYear}.`,
    story: `${publicSite.owner.split(" ")[0]} started ${publicSite.name.split(" ")[0]} with one van and a simple rule: treat every home like your mother's. Today our team of twelve licensed plumbers still follows it — we show up when we say, explain the problem in plain words, and charge what we quoted.`,
    owner: publicSite.owner,
    role: `Owner & master plumber${publicSite.licenseNumber ? `, license #${publicSite.licenseNumber}` : ""}`,
    stats: [
        { value: `${yearsInBusiness} yrs`, label: `in ${publicSite.city}` },
        { value: "9,800+", label: "jobs completed" },
        { value: "12", label: "licensed plumbers" },
        { value: "60 min", label: "emergency arrival" },
    ],
    link: "Meet the team",
    teamAlt: "Five plumbers in matching teal uniforms standing in front of the company van",
    ownerAlt: `${publicSite.owner}, the owner, holding a pipe wrench in the workshop`,
};

// Tips & guides: the three newest posts in posts.js. The title is written before its accent words, which show
// on their own line in italics.
export const tipsSection = {
    label: "Tips & guides",
    title: "Advice from",
    accent: "our plumbers.",
    allLink: "Read the blog",
    // "6 min read".
    readTime: (minutes) => `${minutes} min read`,
};

