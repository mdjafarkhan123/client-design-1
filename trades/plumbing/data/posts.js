/**
 * posts.js (plumbing trade)
 * Blog posts. The homepage "Tips & guides" shows the three newest (by `date`, YYYY-MM-DD); the blog pages (part
 * 12 of the build) will list them all at /blog/<slug>/. Each photo is images/blog/<slug>.jpg. `minutes` is the
 * reading time. Every post is a placeholder until the client approves its text.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

export const posts = [
    {
        slug: "water-heater-warning-signs",
        title: "5 signs your water heater is about to fail",
        excerpt: "Rusty water, rumbling noises and a damp floor: what each sign means, and when a repair still makes sense.",
        category: "Water heaters",
        minutes: 6,
        date: "2026-11-24",
        alt: "A rusted water heater tank leaking onto a basement floor",
    },
    {
        slug: "burst-pipe-first-10-minutes",
        title: "What to do in the first 10 minutes of a burst pipe",
        excerpt: "Find the main shut-off, kill the power near the water and save what you can, before the plumber arrives.",
        category: "Emergencies",
        minutes: 4,
        date: "2026-11-12",
        alt: "A hand turning the red main shut-off valve on a basement water pipe",
    },
    {
        slug: "store-bought-drain-cleaners",
        title: "Are store-bought drain cleaners safe for your pipes?",
        excerpt: "What chemical cleaners do to old pipes, and three safer ways to clear a slow drain yourself.",
        category: "Drains",
        minutes: 5,
        date: "2026-10-30",
        alt: "Water swirling down the drain of a white bathroom sink",
    },
];
