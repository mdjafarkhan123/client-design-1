/**
 * services-list.js
 * Copy for the services list page (/services/, src/pages/services/index.astro). The services themselves, their
 * groups, common jobs and starting prices are in services.js. Photos: images/services-list/hero.jpg (the hero) and
 * images/services-list/text-photo.jpg (the "Text us a photo" section).
 * Placeholders the client must confirm: the sample text thread ("Mike", "Maria", "4 pm today").
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const { rating, contact } = publicSite;

export const servicesList = {
    seo: {
        title: `Plumbing Services & Starting Prices | ${publicSite.name}`,
        description: `Every plumbing service in ${publicSite.areaName} with its starting price, from drains to repiping and 24/7 emergencies. Flat price before work starts.`,
    },
    // The page's name in the breadcrumbs.
    crumb: "Services",

    hero: {
        title: "Every plumbing job,",
        accent: "one call.",
        lead: "Repairs, installs and 24/7 emergencies, each with a flat price agreed before we start.",
        imageAlt: "A plumber kneeling at a kitchen sink while the homeowner looks on",
        call: `Call ${contact.phone}`,
        quote: "Get a free quote",
        // The green band, at most four. `long` replaces `label` from 768px; `google` adds Google's G from 768px.
        facts: [
            { value: String(rating.value), star: true, google: true, label: `${rating.count.toLocaleString("en-US")} reviews` },
            { value: "Licensed", label: "& insured", long: `& insured · Lic. #${publicSite.licenseNumber}` },
            { value: "Flat price", label: "upfront", long: "agreed before we start" },
            ...(publicSite.emergency ? [{ value: "60 min", label: "emergency visit", long: "to your door in an emergency" }] : []),
        ],
    },

    all: {
        label: "All services",
        // Phones set `titleEnd` in the accent font too, on the second line.
        title: "Find your job,",
        titleEnd: "see the",
        accent: "starting price.",
        intro: "Each service lists the jobs we do most and where its price starts. The full price is agreed with you before any work begins.",
        notFound: "Can't find your job?",
        call: `Call ${contact.phone}`,
        // The wide emergency card.
        emergencyTag: "24/7 · nights & weekends",
        emergencyCall: `Call now ${contact.phone}`,
        emergencyLink: "See emergency service",
        // Each group's line beside its heading, by the `group` name in services.js. A group without one shows its name only.
        groups: {
            Repairs: "Fixes for what is leaking, dripping or blocked.",
            "Installs & replacements": "New equipment and bigger jobs, with a written estimate first.",
        },
        // The heading for services without a group, when other services have one.
        otherGroup: "More services",
        jobsLabel: "Common jobs",
        priceLabel: "Starting price",
        details: "See details",
        // `name` is the service's name, for screen readers ("See details: Drain cleaning").
        detailsLabel: (name) => `See details: ${name}`,
        quote: "Get a quote",
        quoteLabel: (name) => `Get a quote for ${name}`,
    },

    textPhoto: {
        label: "Not sure what you need?",
        title: "Text us a photo,",
        titleEnd: "we'll",
        accent: "tell you what it needs.",
        lead: "Snap the leak, the drain or the label on your water heater. A licensed plumber texts back with what it likely needs and when we can come.",
        imageAlt: "A plumber with a torch checking a rusty, leaking water heater in a basement",
        steps: [
            { icon: "camera", text: "Take a photo" },
            { icon: "message-square", text: "Text it to us" },
            { icon: "calendar-check", text: "Pick a time" },
        ],
        button: `Text a photo ${contact.phone}`,
        call: "Call instead",
        // The sample text from a plumber over the photo.
        thread: {
            name: "Mike, licensed plumber",
            time: "Text · 2:14 pm",
            message: "Thanks, Maria! That looks like a leaking relief valve. We can be there at 4 pm today. Does that work?",
        },
    },
};
