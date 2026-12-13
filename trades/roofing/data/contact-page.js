/**
 * contact-page.js
 * Contact page copy (src/pages/contact.astro): the hero, the ways to reach us and the message form. The phone,
 * email, address and hours are business facts in client.js; the page's questions are `contactQuestions` in
 * questions.js. Hero photo: images/contact/hero.jpg.
 * Every promise here (reply the same working day, emails within one business day, 5 files and 20 MB, office
 * visits in office hours) is a placeholder until the client confirms it.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const { contact, address, hours, rating, emergency, state } = publicSite;
const count = rating.count.toLocaleString("en-US");

export const contactPage = {
    seo: {
        title: `Contact us | Call, text or message | ${publicSite.name}`,
        description: `Call or text ${contact.phone}, email ${contact.email} or send us a message with photos. A local ${publicSite.city} office: ${address.street}, ${hours.text}.`,
    },
    // The page's name in the breadcrumbs.
    crumb: "Contact",

    hero: {
        title: "Talk to a real",
        accent: "plumber.",
        lead: emergency
            ? "Call or text us any time, day or night. Or send us a message below, with photos of the problem if you have them."
            : `Call or text us ${hours.text}. Or send us a message below, with photos of the problem if you have them.`,
        imageAlt: "A plumber showing a homeowner the job on a tablet at her front door",
        call: `Call ${contact.phone}`,
        // The second button: texts the business, in place of the quote button.
        text: "Text us a photo",
        // The green band under the photo, at most four. `long` replaces `label` from 768px.
        facts: [
            { value: String(rating.value), star: true, google: true, label: "reviews", long: `${count} reviews` },
            ...(emergency ? [{ value: "24/7", label: "emergency line" }] : []),
            { value: "Same day", label: "replies", long: "reply to every message" },
            { value: "Licensed", label: "& insured", long: `& insured in ${state}` },
        ],
    },

    ways: {
        label: "Contact us",
        title: "Real people,",
        accent: "real fast.",
        intro: `A local office in ${publicSite.city}, not a call center. Choose whatever suits you: every call, text and message reaches the same small team.`,
        // Read after the office link: "Get directions, opens in a new tab".
        newTab: "opens in a new tab",
        // The call row: the emergency line when client.js has `emergency: true`, else the office phone.
        emergency: {
            label: "24/7 emergency line",
            text: "Burst pipe or no water? Shut off the main valve, then call. A plumber answers day and night.",
            short: "Burst pipe or no water? Shut off the main valve, then call.",
            button: "Call now",
        },
        call: {
            label: "Call us",
            text: `A real person answers ${hours.text}.`,
            short: `${hours.days}, ${hours.range}.`,
            button: "Call now",
        },
        text: {
            label: "Text us a photo",
            text: "Send a photo of the problem and we'll reply with a price range, 7am–9pm.",
            short: "Send a photo, get a price range.",
            button: "Text us",
        },
        email: {
            label: "Email",
            text: "For invoices, warranty claims and paperwork. We reply within one business day.",
            short: "Invoices, warranty and paperwork.",
            button: "Email us",
        },
        office: {
            label: "Office",
            // Phones add the hours to the label: "Office · Mon–Fri, 8am–6pm".
            hours: `${hours.days}, ${hours.range}`,
            text: emergency
                ? `${hours.text} · closed ${hours.closed}, when the emergency line stays open.`
                : `${hours.text} · closed ${hours.closed}.`,
            directions: "Get directions",
            button: "Get directions",
        },
    },

    form: {
        title: "Send us a message",
        lead: "A question, a past job, a bill or a new job. Add photos if they help. We reply the same working day.",
        topic: {
            label: "What's it about?",
            options: ["A new job", "A past job", "Billing", "Other"],
        },
        name: { label: "Your name", placeholder: "Full name" },
        phone: {
            label: "Phone",
            placeholder: "(555) 000-0000",
            // The browser's message when the number is not 10 digits.
            invalid: "Enter a 10-digit phone number, like (555) 010-0000.",
        },
        email: { label: "Email", placeholder: "you@example.com" },
        optional: "Optional",
        message: {
            label: "Your message",
            placeholder: "What's going on, where in the house, and since when? The more you tell us, the better we can help.",
        },
        files: {
            label: "Photos or a video",
            // Phones put the limits on their own line under the label.
            limits: "Optional · up to 5 files, 20 MB",
            add: "Add photos",
            addPhone: "Take or add photos",
            drag: "or drag them here",
            formats: "JPG, PNG, HEIC, PDF or MP4",
            // Read out for the remove button: "Remove under-sink-leak.jpg".
            remove: (name) => `Remove ${name}`,
            // Shown when a visitor picks too many or too large files.
            tooMany: "Up to 5 files, please. We kept the first 5.",
            tooBig: "Those files are over 20 MB together. Remove one, or text us the photos instead.",
        },
        reply: {
            label: "How should we reply?",
            options: [
                { value: "Call", label: "Call" },
                { value: "Text", label: "Text", checked: true },
                { value: "Email", label: "Email" },
            ],
        },
        submit: "Send message",
        call: emergency ? `Emergency? Call ${contact.phone}` : `Prefer to talk? Call ${contact.phone}`,
        privacy: "No spam, ever",
    },

    // The FAQ's heading on this page; its questions are contactQuestions in questions.js.
    faq: {
        intro: "Quick answers about getting in touch. Anything else, just ask — a real person answers.",
    },
};

// The files the form takes: the limits above and the types the file picker offers.
export const messageFiles = {
    max: 5,
    maxBytes: 20 * 1024 * 1024,
    accept: "image/jpeg,image/png,image/heic,image/heif,.heic,.heif,application/pdf,video/mp4",
};
