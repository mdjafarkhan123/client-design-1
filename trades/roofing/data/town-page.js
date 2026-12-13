/**
 * town-page.js
 * Copy shared by every town page (/areas/<slug>/). Each town's own facts and text are its `page` in areas.js.
 * Functions take the town ({ name, page }) and return the words for it.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const { rating } = publicSite;
const minutes = (town) => town.page.driveMinutes;
const reviewsFrom = (town) => (town.page.reviewCount ? `${town.page.reviewCount} reviews from ${town.name}` : "");

export const townPage = {
    seo: {
        title: (town) => `Plumber in ${town.name}, ${publicSite.region} | ${publicSite.name}`,
        description: (town) =>
            `Licensed local plumbers ${minutes(town) ? `${minutes(town)} minutes` : "minutes"} from ${town.name}. Same-day visits, a flat price before we start, ${rating.value}★ on ${rating.source}.`,
    },

    // Breadcrumbs: Home › Plumber in <town>.
    crumb: (town) => `Plumber in ${town.name}`,

    hero: {
        title: "Plumber in",
        accent: (town) => `${town.name}.`,
        lead: (town) =>
            `Licensed local plumbers ${minutes(town) ? `${minutes(town)} minutes away` : "nearby"}. Same-day visits, flat price first.`,
        photoAlt: (town) => `A street of family homes in ${town.name}`,
        call: `Call ${publicSite.contact.phone}`,
        quote: "Get a free quote",
        // The green band: at most four. `label` is the phone's words; `long` replaces it from 768px.
        facts: (town) =>
            [
                town.page.reviewCount
                    ? { value: String(rating.value), star: true, label: `${town.name} reviews`, long: reviewsFrom(town) }
                    : { value: String(rating.value), star: true, label: `${rating.source} reviews`, long: `${rating.count.toLocaleString("en-US")} ${rating.source} reviews` },
                minutes(town) && { value: `${minutes(town)} min`, label: `to ${town.name}`, long: `to ${town.name}, most calls` },
                town.page.jobs && { value: town.page.jobs, label: `${town.name} jobs`, long: `jobs done in ${town.name}` },
                { value: "Flat price", label: "before we start", long: "agreed before we start" },
            ].filter(Boolean),
        // The quote form's live line: "2 plumbers near Chatham today".
        availability: (town) => (town.page.nearby ? `${town.page.nearby} plumber${town.page.nearby === 1 ? "" : "s"} near ${town.name} today` : undefined),
    },

    // Services: the homepage section with the town's own head.
    services: (town) => ({
        label: `Services in ${town.name}`,
        title: `What we fix in ${town.name}`,
        accent: "homes.",
        intro: `Every service below is available in ${town.name}, from a dripping faucet to a burst pipe at 2 a.m., with one flat price agreed before we start.`,
    }),

    // Your local plumbers in <town>: the town's text, its facts and the plumber who covers it.
    local: {
        label: (town) => `Local to ${town.name}`,
        title: "Your local plumbers",
        accent: (town) => `in ${town.name}.`,
        // The chip on the photo: "4.9 in Chatham" over "41 reviews".
        rating: (town) => `${rating.value} in ${town.name}`,
        ratingCount: (town) => `${town.page.reviewCount} reviews`,
        ratingLabel: (town) => `Rated ${rating.value} out of 5 from ${town.page.reviewCount} ${rating.source} reviews in ${town.name}`,
        plumberLabel: (town) => `Your ${town.name} plumber`,
        // Follows the plumber's line: "Ask for Dave by name when you call."
        askFor: (plumber) => `Ask for ${plumber.name.split(" ")[0]} by name when you call.`,
        plumberAlt: (plumber, town) => `${plumber.name}, the plumber who covers ${town.name}`,
        drive: {
            title: (town) => `About ${minutes(town)} minutes away`,
            text: (town) => `From our ${publicSite.city} shop. Most ${town.name} calls get a plumber the same day.`,
        },
        area: {
            title: (town) => `All of ${town.name}${town.page.zips?.length ? ` · ZIP ${town.page.zips.join(", ")}` : ""}`,
        },
        tripFee: { title: (town) => town.page.tripFeeTitle ?? "No extra trip fee" },
        fixMost: { title: "What we fix most here" },
    },

    reviews: (town) => ({
        label: `${town.name} reviews`,
        title: `Your neighbours in ${town.name},`,
        accent: "in their words.",
        allLink: "Read all reviews",
        ...(town.page.reviewCount ? { count: reviewsFrom(town) } : {}),
    }),

    work: { allLink: "See all our work" },

    faq: (town) => ({
        label: `${town.name} FAQ`,
        intro: `What ${town.name} homeowners ask us most. Anything else, just ask — a real person answers.`,
    }),

    // Nearby towns: the homepage Service areas section with this town marked.
    areas: (town) => ({
        label: "Nearby towns",
        title: "Also serving",
        accent: `near ${town.name}.`,
        intro: `The same crew covers every town around ${town.name}, so help is never far away.`,
        here: "You're here",
        // The town's map label: "Chatham · You're here".
        pinLabel: `${town.name} · You're here`,
    }),
};
