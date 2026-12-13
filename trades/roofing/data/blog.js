/**
 * blog.js (plumbing trade)
 * Copy of the blog list (/blog/, its category, author and page-number lists) and of every post page, plus the
 * categories and authors the posts in posts/<slug>.json name. The posts themselves are in posts.js.
 * Photos: images/blog/hero.jpg (the list's hero), images/blog/call.jpg (the call box in each post),
 * images/blog/authors/<id>.jpg.
 * Invented until the client confirms: the author, his years and license, "more than 2,000 water heaters",
 * "Same-day visits, 7 days a week".
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { posts } from "./posts.js";

const { rating, contact, emergency } = publicSite;
const count = rating.count.toLocaleString("en-US");

// "2026-11-24" → "Nov 24, 2026"; `short` leaves the year off ("Nov 24").
export const formatDate = (date, short = false) =>
    new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", ...(short ? {} : { year: "numeric" }), timeZone: "UTC" });

// Every category a post may name, in the order the blog list's chips show them. `slug` makes its list's address
// (/blog/category/water-heaters/); `more` is the start of the related guides heading on its posts ("More water
// heater guides."); `call` the call box title on its posts.
export const categories = [
    { name: "Water heaters", slug: "water-heaters", more: "More water heater", call: "Water heater acting up?" },
    { name: "Drains", slug: "drains", more: "More drain", call: "Drain still slow?" },
    { name: "Leaks", slug: "leaks", more: "More leak", call: "Think you have a leak?" },
    { name: "Emergencies", slug: "emergencies", more: "More emergency", call: "Water where it shouldn't be?" },
    { name: "Maintenance", slug: "maintenance", more: "More maintenance", call: "Something not working right?" },
];

// Who writes the guides. `id` is what a post's `author` names and makes the address of their list
// (/blog/author/mike-reyes/); the photo is images/blog/authors/<id>.jpg.
export const authors = [
    {
        id: "mike-reyes",
        name: "Mike Reyes",
        firstName: "Mike",
        role: "Master plumber",
        years: 18,
        license: "PL-058812",
        bio: "Mike has put in more than 2,000 water heaters across the county. He writes our guides so you know what you are looking at before you pick up the phone.",
    },
];

export const blogPage = {
    seo: {
        title: `Plumbing tips & guides | ${publicSite.name}`,
        description: `Plain advice from licensed plumbers in ${publicSite.areaName}: what you can fix yourself, what to watch for, and when to call.`,
    },
    crumb: "Blog",
    hero: {
        title: "Tips &",
        accent: "guides.",
        lead: "Plain advice from licensed plumbers: what you can fix yourself, what to watch for, and when to call us.",
        imageAlt: "A plumber fitting a new faucet on a marble bathroom sink",
        call: `Call ${contact.phone}`,
        quote: "Get a free quote",
        // The green band under the photo, at most four. `long` replaces `label` from 768px.
        facts: [
            { value: String(rating.value), star: true, google: true, label: "reviews", long: `${count} reviews` },
            { value: String(posts.length), label: "plumber guides", long: "guides by licensed plumbers" },
            { value: "Free", label: "no sign-up", long: "no sign-up, no email" },
            emergency ? { value: "24/7", label: "emergency line" } : { value: "Same day", label: "visits" },
        ],
    },
    // A category, author or later page of the list: its title and description in search results.
    categorySeo: (name) => ({
        title: `${name} guides | ${publicSite.name}`,
        description: `Every ${name.toLowerCase()} guide from the licensed plumbers at ${publicSite.name}.`,
    }),
    authorSeo: (author) => ({
        title: `Guides by ${author.name} | ${publicSite.name}`,
        description: `Plumbing guides written by ${author.name}, ${author.role.toLowerCase()} at ${publicSite.name}.`,
    }),
    // A later page: "All guides · Page 2"; in a full title the page goes before " | Acme…".
    pageTitle: (title, page) => {
        if (page < 2) return title;
        const brand = title.indexOf(" | ");
        return brand < 0 ? `${title} · Page ${page}` : `${title.slice(0, brand)} · Page ${page}${title.slice(brand)}`;
    },

    // The list. Its heading is read by screen readers only.
    listTitle: "All guides",
    categoryListTitle: (name) => `${name} guides`,
    authorListTitle: (author) => `Guides by ${author.name}`,
    chipsLabel: "Guide topics",
    all: "All guides",
    // Screen readers hear the chip's count as "9 guides".
    countLabel: (number) => `${number} guides`,
    sort: "Newest first",
    latest: "Latest guide",
    readGuide: "Read the guide",
    // "Nov 18 · 6 min read" on cards; the latest guide shows the year.
    readTime: (minutes) => `${minutes} min read`,
    // "Master plumber · 18 years on the job".
    authorLine: (author) => `${author.role} · ${author.years} years on the job`,
    pages: {
        label: "Guide pages",
        newer: "Newer",
        older: "Older",
        olderLong: "Older guides",
        // Phones: "Page 1 of 7".
        status: (page, total) => `Page ${page} of ${total}`,
        pageLabel: (page) => `Page ${page}`,
    },
    empty: "No guides here yet.",
};

export const postPage = {
    // The hero's call and quote buttons.
    call: `Call ${contact.phone}`,
    quote: "Get a free quote",
    // The green band under the hero. `long` replaces `label` from 768px.
    band: {
        // Phones show the photo and name only (no room for the role at 360px); from 768px "master plumber, 18 years".
        author: (author) => ({ label: "", long: `${author.role.toLowerCase()}, ${author.years} years` }),
        minutes: (minutes) => ({ value: `${minutes} min`, label: "read" }),
        updated: (date) => ({ value: formatDate(date, true), label: `updated ${date.slice(0, 4)}`, longValue: formatDate(date), long: "last updated" }),
        checked: (author) => ({ value: "Plumber", label: "checked", longValue: "Checked", long: `by a licensed plumber · #${author.license}` }),
    },
    contents: {
        label: "On this page",
        // Phones: "5 parts" beside the folded list.
        parts: (number) => `${number} parts`,
    },
    answer: "The short answer",
    tip: "Plumber's tip",
    // The desktop box under the contents when a post sets none of its own.
    ask: {
        title: "Questions about your home?",
        text: "Tell us what you see and we'll tell you what it takes, with a written price before we start.",
    },
    askCall: `Call ${contact.phone}`,
    // The dark call box in the text, before the post's third heading; its title comes from the post's category.
    callBox: {
        label: "Same-day visits, 7 days a week",
        then: "We can check it today.",
        text: "A licensed plumber at your door and a written price before we touch anything.",
        call: `Call ${contact.phone}`,
        quote: "Get a free quote",
        imageAlt: "A plumber in uniform checking the pipes of a wall-mounted water heater in a garage",
    },
    author: {
        label: "Written by",
        // "Master plumber · 18 years on the job · License #PL-058812".
        line: (author) => `${author.role} · ${author.years} years on the job · License #${author.license}`,
        more: (author) => `More guides from ${author.firstName}`,
    },
    related: {
        label: "Keep reading",
        accent: "guides.",
        allLink: "All guides",
    },
};
