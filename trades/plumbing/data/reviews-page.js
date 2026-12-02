/**
 * reviews-page.js
 * Reviews page copy (src/pages/reviews.astro). The reviews themselves are in reviews.js; the ratings on each site
 * and the "leave a review" links are business facts in client.js. Hero photo: images/reviews/hero.jpg.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite, yearsInBusiness } from "../../../src/data/client.js";

const { rating, otherRatings = [] } = publicSite;
const count = rating.count.toLocaleString("en-US");
const yelp = otherRatings.find((item) => item.source === "Yelp");
const bbb = otherRatings.find((item) => item.source === "BBB");

export const reviewsPage = {
    seo: {
        title: `Reviews | ${rating.value}★ from ${count} ${rating.source} reviews | ${publicSite.name}`,
        description: `Read ${count} ${rating.source} reviews of ${publicSite.name} from homeowners in ${publicSite.areaName}, plus our scores on other review sites.`,
    },
    // The page's name in the breadcrumbs.
    crumb: "Reviews",

    hero: {
        title: "Reviews from your",
        accent: "neighbors.",
        lead: `${count} ${rating.source} reviews and counting, every one from a real job in ${publicSite.city} and nearby towns. Read them, then call us.`,
        imageAlt: "A plumber shaking hands with a smiling homeowner at her front door after a job",
        call: `Call ${publicSite.contact.phone}`,
        quote: "Get a free quote",
        // The green band under the photo, at most four. `long` replaces `label` from 768px.
        facts: [
            { value: String(rating.value), star: true, google: true, label: `${rating.source} reviews`, long: `${count} reviews` },
            ...(yelp ? [{ value: yelp.value, star: true, label: `on ${yelp.source}` }] : []),
            ...(bbb ? [{ value: bbb.value, label: "BBB rating" }] : []),
            { value: `${yearsInBusiness} yrs`, label: `in ${publicSite.city}` },
        ],
    },

    summary: {
        label: "Our ratings",
        title: "Checked on four sites,",
        accent: "not just ours.",
        intro: "Every score below links to the site it comes from, so you can read each review there yourself, good or bad.",
        mainTitle: `${rating.source} rating`,
        from: `From ${count} reviews`,
        readAll: `Read all ${count} on ${rating.source}`,
        // What screen readers hear instead of a row of stars.
        ratingLabel: (value) => `Rated ${value} out of 5`,
        ask: {
            title: "Had us out? Tell your neighbors how it went.",
            text: "It takes a minute and helps a family nearby choose a plumber.",
            // "Review us on Google".
            button: (source) => `Review us on ${source}`,
        },
        // Read after an outside link: "Read on Yelp, opens in a new tab".
        newTab: "opens in a new tab",
    },

    list: {
        label: "All reviews",
        title: "Every review,",
        accent: "newest first.",
        intro: `Straight from ${rating.source}, with the stars, dates and our replies as they appear there.`,
        // "Reply from Alex Morgan, owner".
        reply: `Reply from ${publicSite.owner}, owner`,
        // The button under the first reviews (9 on wide screens, 5 on phones).
        showMore: "Show more reviews",
        moreLead: "Want them all in one place?",
        readAll: `Read all ${count} on ${rating.source}`,
    },
};
