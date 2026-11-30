/**
 * services.js
 * The trade's services: the header's Services menu, the quote form's "What do you need?" list, and later the
 * homepage service cards and one page per service (/services/<slug>/).
 * Each entry: slug (its address, lower case with hyphens), name, short text, and an optional price line
 * ("" hides it). `emergency: true` marks the 24/7 service; it shows only when client.js has `emergency: true`.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

export const services = [
    {
        slug: "emergency-plumbing",
        name: "Emergency plumbing",
        emergency: true,
        text: "Burst pipe, flooding or no water at all? A plumber at your door in about 60 minutes, day or night.",
        price: "",
    },
    {
        slug: "drain-cleaning",
        name: "Drain cleaning",
        text: "Slow sinks, clogged toilets and backed-up main lines, cleared and camera-checked.",
        price: "From $99",
    },
    {
        slug: "water-heaters",
        name: "Water heaters",
        text: "Repair or same-day replacement of tank and tankless heaters. No hot water, no problem.",
        price: "From $149",
    },
    {
        slug: "leak-detection",
        name: "Leak detection",
        text: "We find hidden leaks behind walls and under slabs with acoustic and thermal tools.",
        price: "From $129",
    },
    {
        slug: "sewer-lines",
        name: "Sewer lines",
        text: "Camera inspection, hydro-jetting and trenchless repair for roots and broken pipes.",
        price: "Camera check $199",
    },
    {
        slug: "toilets-faucets",
        name: "Toilets & faucets",
        text: "Running toilets, dripping faucets and new fixtures, installed and sealed properly.",
        price: "From $89",
    },
    {
        slug: "repiping",
        name: "Repiping",
        text: "Whole-home repiping in PEX or copper, done in days with walls patched after.",
        price: "Free estimate",
    },
];
