/**
 * about.js
 * About page copy (src/pages/about.astro). Photos are in images/about/.
 * Every fact here is a placeholder the client must confirm: the timeline, team names and roles, insurance amounts,
 * BBB year and licence expiry. A part with an empty list (timeline, members, credentials) is left off the page.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite, yearsInBusiness } from "../../../src/data/client.js";

const brandWord = publicSite.name.split(" ")[0];
const { rating } = publicSite;

export const aboutPage = {
    seo: {
        title: `About ${publicSite.name} | ${publicSite.city} plumbers since ${publicSite.foundingYear}`,
        description: `Meet the family-owned plumbers behind ${publicSite.name}: twelve licensed plumbers, a flat price before we start, serving ${publicSite.areaName} since ${publicSite.foundingYear}.`,
    },
    // The page's name in the breadcrumbs and the structured data.
    crumb: "About us",

    hero: {
        title: "The family behind",
        accent: `${brandWord} Plumbing.`,
        lead: `Serving ${publicSite.city} since ${publicSite.foundingYear}: one owner, twelve licensed plumbers, and a flat price before we start.`,
        imageAlt: `The ${publicSite.name} team standing together outside the shop`,
        call: `Call ${publicSite.contact.phone}`,
        quote: "Get a free quote",
        // The green band under the photo, at most four. `long` replaces `label` from 768px.
        facts: [
            { value: String(rating.value), star: true, label: `${rating.source} reviews`, long: `${rating.count.toLocaleString("en-US")} ${rating.source} reviews` },
            { value: `${yearsInBusiness} yrs`, label: `in ${publicSite.city}` },
            { value: "9,800+", label: "jobs done" },
            { value: "12", label: "licensed plumbers" },
        ],
    },

    story: {
        label: "Our story",
        title: "It started with one van",
        accent: "and one rule.",
        paragraphs: [
            `I started ${brandWord} in ${publicSite.foundingYear} with one van, a set of tools, and a rule my dad taught me: treat every home like your mother's.`,
            "That rule still decides how we work. We call before we come. We tell you the price before we touch a pipe, and that price doesn't change. We cover the floors, and we leave the room cleaner than we found it.",
            "Twelve plumbers later, I still answer some of the calls myself. If anything we did isn't right, ask for me by name — I'll make it right.",
        ],
        signature: publicSite.owner,
        role: `Owner, ${publicSite.name}`,
        imageAlt: `${publicSite.owner}, the owner, with arms crossed in the ${brandWord} workshop`,
        badge: {
            title: "Master plumber, 22 years",
            text: publicSite.licenseNumber ? `State license #${publicSite.licenseNumber}` : "",
        },
        timelineTitle: "How we got here",
        timeline: [
            { year: "2015", title: "One van, one plumber", text: `${publicSite.owner.split(" ")[0]} opens ${brandWord} from his garage in ${publicSite.city}.` },
            { year: "2017", title: "BBB accredited", text: "An A+ rating, kept every year since." },
            { year: "2019", title: "24/7 emergency line", text: "A real person answers, day or night." },
            { year: "2022", title: "Our shop on Main St", text: "Parts on hand, so most jobs finish in one visit." },
            { year: "2026", title: "12 plumbers, 9,800+ jobs", text: "Still family-owned. Still the same rule." },
        ],
    },

    team: {
        label: "Meet the team",
        title: "The people who come",
        accent: "to your door.",
        intro: "Every plumber on our team is licensed, background-checked and drug-tested. They wear our uniform and an ID badge, and text you their photo before they arrive.",
        // `photo` is a file in images/about/ without ".jpg". `check` is the line under the card on wider screens.
        members: [
            { name: "Tom Becker", role: "Lead plumber", text: "Water heaters · licensed since 2008", photo: "about/tom-becker", check: "Background-checked & drug-tested" },
            { name: "Mateo Flores", role: "Drain & sewer specialist", text: "Camera inspections · licensed since 2016", photo: "about/mateo-flores", check: "Background-checked & drug-tested" },
            { name: "David Chen", role: "Service plumber", text: "Leaks & repairs · licensed since 2019", photo: "about/david-chen", check: "Background-checked & drug-tested" },
            { name: "Sarah Kim", role: "Dispatch & scheduling", text: "Answers when you call · since 2017", photo: "about/sarah-kim", check: "Background-checked" },
        ],
        photoAlt: (member) => `${member.name}, ${member.role.toLowerCase()} at ${brandWord}`,
        askByName: "Had a plumber you liked? Ask for them by name when you book.",
        call: publicSite.contact.phone,
        book: "Book a plumber",
    },

    credentials: {
        label: "Licensed & insured",
        title: "Licensed, insured",
        accent: "and easy to check.",
        lead: "You shouldn't have to take our word for it. Look up our license with the state board, or ask for our insurance certificate — we'll email it the same day.",
        // The state board's licence lookup for this client (placeholder address). "" hides the button.
        verifyUrl: "https://www.example.com/license-lookup",
        verify: "Verify our license",
        verifyNote: "(opens the state's website)",
        certificate: "Request our insurance certificate",
        certificateSubject: "Insurance certificate request",
        // `icon` is a symbol id in public/sprite.svg.
        items: [
            { icon: "file-badge", title: "State master plumber license", value: publicSite.licenseNumber ? `#${publicSite.licenseNumber}` : "", text: "State Plumbing Board · active through 2027" },
            { icon: "shield-check", title: "General liability insurance", value: "$2,000,000", text: "Covers your home and belongings on every job" },
            { icon: "hard-hat", title: "Workers' compensation", value: "Every employee", text: "If someone is hurt on your property, you're not liable" },
            { icon: "award", title: "Better Business Bureau", value: "A+ since 2017", text: "Accredited, every complaint answered in 48 hours" },
        ],
    },
};
