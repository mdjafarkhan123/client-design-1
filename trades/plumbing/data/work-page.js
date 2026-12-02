/**
 * work-page.js
 * Our work page copy (src/pages/our-work.astro). The jobs and videos themselves are in work.js; service and town
 * names come from services.js and areas.js. Hero photo: images/work/hero.jpg.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const { rating } = publicSite;

export const workPage = {
    seo: {
        title: `Our work | Real jobs, before and after | ${publicSite.name}`,
        description: `Videos and before-and-after photos of real jobs in ${publicSite.city} and nearby towns: what went wrong, how ${publicSite.name} fixed it, and what it cost.`,
    },
    // The page's name in the breadcrumbs.
    crumb: "Our work",

    hero: {
        title: "Our work, before",
        accent: "and after.",
        lead: `Real jobs in ${publicSite.city} and nearby towns: what went wrong, how we fixed it, and what it cost.`,
        imageAlt: "New white water lines and shut-off valves fitted along a freshly framed basement wall",
        call: `Call ${publicSite.contact.phone}`,
        quote: "Get a free quote",
        // The green band under the photo, at most four. `long` replaces `label` from 768px.
        facts: [
            { value: "9,800+", label: "jobs finished" },
            { value: String(rating.value), star: true, label: "reviews", long: `${rating.count.toLocaleString("en-US")} reviews` },
            { value: "1 yr", label: "labor warranty", long: "warranty on our labor" },
            { value: "100%", label: "photographed", long: "of jobs photographed before & after" },
        ],
    },

    // Projects: every video (first), then every job photo, as cards.
    projects: {
        label: "Projects",
        title: "Watch the work,",
        accent: "see the results.",
        intro: "Videos and before-and-after photos from real jobs. Tap any one to watch it or see it full size.",
        // The switch between kinds of project.
        all: "All",
        videos: "Videos",
        photos: "Photos",
        kindsLabel: "Show projects of this kind",
        // The service chips (a dropdown on phones).
        servicesLabel: "Show projects for one service",
        allServices: "All services",
        show: "Show:",
        // A card.
        videoTag: "Video",
        storyTag: "Customer story",
        before: "Before",
        after: "After",
        sliderLabel: "Slide to compare before and after",
        problem: "Problem",
        fix: "Fix",
        time: "Time on the job",
        price: "Price",
        play: (title) => `Play the video: ${title}`,
        open: (title) => `See it full size: ${title}`,
        serviceLink: (service) => `${service} service`,
        showMore: "Show more projects",
        showing: (shown, total) => `Showing ${shown} of ${total} projects`,
        none: "No projects of this kind for this service yet.",
    },

    // The viewer that opens any project large, with the projects around it.
    viewer: {
        label: "Project viewer",
        close: "Close",
        previous: "Previous project",
        next: "Next project",
        position: (index, total) => `${index} of ${total}`,
        allProjects: "All projects",
        swipe: "Swipe for the next project",
        quote: "Get a price for a job like this",
        thumbs: "All projects in this view",
    },

    // Featured job: one job told in full. Its review is the customer's real words; every fact is a placeholder the
    // client must confirm. `service` and `town` are slugs from services.js and areas.js.
    featured: {
        label: "Featured job",
        title: "From a leaking tank",
        accent: "to endless hot water.",
        service: "water-heaters",
        serviceName: "Water heater",
        town: "chatham",
        date: "March 2026",
        before: "work/before",
        after: "work/after",
        beforeAlt: "A rusted, leaking water heater in a dark basement, water pooled on the floor around it",
        afterAlt: "The same basement wall, now clean and white, with a new tankless water heater and copper pipes",
        details: [
            { label: "The problem", text: "A 14-year-old 50-gallon tank rusted through and flooded the basement floor overnight." },
            { label: "Our fix", text: "Drained and hauled the old tank, then fitted a wall-hung tankless heater with new copper lines and a shut-off valve." },
        ],
        facts: [
            { label: "Time on site", value: "5 hours", sub: "one visit" },
            { label: "Price", value: "$3,450", sub: "quoted before work" },
            { label: "Warranty", value: "12 yrs parts", sub: "1 yr labor" },
        ],
        review: {
            text: "Endless hot water, and they left the basement cleaner than they found it.",
            by: "Melissa R., Chatham",
            source: "Google",
            rating: 5,
        },
        quote: "Get a price for your job",
        serviceLink: "Water heater service",
        ratingLabel: (value) => `Rated ${value} out of 5`,
    },
};
