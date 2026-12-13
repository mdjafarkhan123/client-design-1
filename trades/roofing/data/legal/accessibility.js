/**
 * accessibility.js
 * The accessibility statement (/accessibility/). Block types: legal.js.
 * Made-up facts for the client to confirm: the WCAG 2.2 AA aim, the reply within 2 business days.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../../src/data/client.js";

export const accessibilityPage = {
    slug: "accessibility",
    tab: "Accessibility",
    title: "Accessibility Statement",
    seo: {
        title: `Accessibility Statement | ${publicSite.name}`,
        description: `How ${publicSite.name} makes this website easy to use for everyone, and how to tell us about a problem.`,
    },
    effective: "2026-11-01",
    updated: "2026-11-01",
    blocks: [
        {
            type: "p",
            text: `${publicSite.name} wants everyone to be able to use this website, read about our services and reach us, whatever device or assistive technology they use.`,
        },
        { type: "h2", text: "Our aim" },
        {
            type: "p",
            text: "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. We check the website when we add or change pages.",
        },
        { type: "h2", text: "What we do" },
        {
            type: "list",
            items: [
                "Every page works with a keyboard and with screen readers.",
                "Text has strong contrast and grows when you zoom, up to 200%.",
                "Photos have text descriptions, and headings follow a clear order.",
                "Forms say what each field is for and what to fix when something is missing.",
                "The website works without animation if your device asks for reduced motion.",
            ],
        },
        { type: "h2", text: "Known limits" },
        {
            type: "p",
            text: "Some content comes from other companies, such as maps and review sites, and we cannot always make it fully accessible. Where that happens, the same information is on our own pages or available by phone.",
        },
        { type: "h2", text: "Other ways to reach us" },
        {
            type: "p",
            text: "You can always call or text us to ask a question, get a quote or book a visit, without using the website.",
        },
        { type: "h2", text: "Tell us about a problem" },
        {
            type: "p",
            text: "If something on the website is hard to use, tell us which page and what went wrong. We will reply within 2 business days and fix it or give you the information another way.",
        },
        { type: "contact" },
    ],
};
