/**
 * home.js
 * Homepage copy (src/pages/index.astro). Add one named export per homepage section as it is designed
 * (hero, services, reviews...), and render the page from them.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite, yearsInBusiness } from "../../../src/data/client.js";

export const homeSeo = {
    title: `${publicSite.name} | ${publicSite.city}, ${publicSite.region}`,
    description: `${publicSite.name} serves homes and businesses across ${publicSite.areaName}. Licensed, insured and local. Call or text for a free quote.`,
};

// Hero: the photo is images/home/hero.jpg. The title is written before its accent word, which shows in italics.
export const hero = {
    title: `${publicSite.city} plumbers who fix it right,`,
    accent: "guaranteed.",
    lead: "Leaks, clogs, water heaters and burst pipes. A flat price before we start, and a clean home when we leave.",
    licensed: "Licensed & insured",
    call: `Call ${publicSite.contact.phone}`,
    text: "Text us a photo",
    imageAlt: "A plumber in uniform smiling as he repairs the pipes under a kitchen sink",
};

// The moving band of review sites and awards under the hero photo. Names show as wordmarks.
export const proofLogos = {
    label: "Find our reviews on",
    items: ["Google", "Yelp", "Angi", "BBB", "HomeAdvisor", "Nextdoor", "Facebook"],
};

// Services: one card per service in services.js, its photo images/services/<slug>.jpg. The emergency service
// becomes the tall photo card with the call button (only when client.js has `emergency: true`).
export const servicesSection = {
    label: "Our services",
    title: "Every plumbing job, fixed",
    accent: "right the first time.",
    intro: "From a dripping faucet to a burst pipe at 2 a.m. — one call, one licensed plumber, one flat price agreed before we start.",
    allLink: "See all services",
    emergencyTag: "24/7 · nights & weekends",
    emergencyCall: `Call now ${publicSite.contact.phone}`,
    // Read after each card's name by screen readers: "Drain cleaning, see the service".
    cardLinkHint: "see the service",
};

// Why choose us: our own promises only, never a comparison with other companies. Photos: images/home/why.jpg and
// images/home/owner.jpg. `icon` is a symbol id in public/sprite.svg. The review is a real customer's words.
export const whyUs = {
    label: `Why homeowners pick ${publicSite.name.split(" ")[0]}`,
    title: "The plumber you'll",
    accent: "want to call again.",
    intro: "Most plumbing stress comes from not knowing: when they'll show up, what it will cost, whether it will hold. We take all three off the table.",
    guarantees: [
        { icon: "badge-dollar-sign", title: "Flat price before we start", text: "The price we quote is the price you pay." },
        { icon: "clock-3", title: "On time, or $50 off", text: "2-hour arrival window, text when we're on the way." },
        { icon: "shield-check", title: "1-year warranty on labor", text: "If our fix fails, we come back free." },
        { icon: "sparkles", title: "Spotless clean-up", text: "Shoe covers, floor mats, and we take the mess." },
    ],
    cta: "Book a plumber",
    imageAlt: "A plumber in shoe covers wiping down a bathroom sink after a repair, his tool case open beside him",
    review: {
        ratingLabel: "Rated 5 out of 5",
        text: "Shoe covers on before he even stepped inside, and the bathroom was cleaner when he left.",
        by: "Laura M. · Chatham · Google review",
    },
    owner: {
        name: publicSite.owner,
        role: "Owner · Master plumber",
    },
};

// How it works: four steps, the first filled in the brand colour. `icon` is a symbol id in public/sprite.svg;
// `proof` is the short promise under each step.
export const howItWorks = {
    label: "How it works",
    title: "From your call to fixed,",
    accent: "in four easy steps.",
    intro: "Here's exactly what happens after you reach out — no surprises on the day, and none on the bill.",
    book: "Book my visit",
    call: `Call ${publicSite.contact.phone}`,
    steps: [
        {
            icon: "message-circle",
            title: "Tell us what's wrong",
            text: "Call, text a photo or book online. We confirm your arrival window within minutes.",
            proof: "Replies in under 5 minutes",
        },
        {
            icon: "clipboard-check",
            title: "Get a flat price first",
            text: "Your plumber finds the cause and quotes one fixed price. Nothing starts until you say yes.",
            proof: "Price agreed before any work",
        },
        {
            icon: "wrench",
            title: "We fix it and clean up",
            text: "Most repairs are done in a single visit, with shoe covers on and the mess taken away.",
            proof: "Most jobs finished in one visit",
        },
        {
            icon: "shield-check",
            title: "Pay when it's done",
            text: "Card, cash or monthly payments. Job photos and your warranty arrive by text.",
            proof: "1-year labor warranty",
        },
    ],
};

// Reviews: the overall rating from client.js, then one card per review in reviews.js. The title is written before
// its accent words, which show on their own line in italics. The labels are read by screen readers only.
export const reviewsSection = {
    label: "Reviews",
    title: "Your neighbors",
    accent: "say it best.",
    count: `${publicSite.rating.count.toLocaleString("en-US")} reviews on ${publicSite.rating.source}`,
    // What screen readers hear instead of a row of stars.
    ratingLabel: (value) => `Rated ${value} out of 5`,
    allLink: "Read them all",
    listLabel: "Customer reviews",
    previous: "Previous reviews",
    next: "Next reviews",
};

// Our work: the jobs are in work.js. The labels on the before/after photos, the slider and the video player are
// read or seen on every job.
export const workSection = {
    label: "Our work",
    title: "Real jobs.",
    accent: "Real results.",
    intro: "Every job is photographed before and after, so you can see exactly what you are paying for.",
    allLink: "See all projects",
    before: "Before",
    after: "After",
    sliderLabel: "Slide to compare before and after",
    quoteButton: "Get a price for your job",
    videosTitle: "Watch us work",
    videosNote: "Real jobs, filmed by our crew — no actors.",
    storyBadge: "Customer story",
    // Read after each video's title: "Burst pipe at 11 p.m., play the video".
    playHint: "play the video",
    close: "Close the video",
};

// Offers & financing: the deals are in offers.js. A coupon's end date shows as "Ends Dec 31".
export const offersSection = {
    label: "Offers & financing",
    title: "Save on your",
    accent: "next repair.",
    intro: "Mention an offer when you book. Bigger job? Spread the cost with simple monthly payments.",
    ends: "Ends",
    always: "Always on",
    claim: "Claim offer",
    // Read after "Claim offer": "Claim offer, $50 off water heater installation".
    claimHint: (coupon) => `${coupon.amount} ${coupon.title.toLowerCase()}`,
};

// About & team: the team photo is images/home/team.jpg, the owner's photo images/home/owner.jpg. The title is
// written before its accent words, which show in italics. The first stat counts the years since foundingYear in
// client.js; the others are the client's own numbers. Leave a stat out and the row closes up.
export const aboutSection = {
    label: `About ${publicSite.name.split(" ")[0]}`,
    title: "A family business,",
    accent: `since ${publicSite.foundingYear}.`,
    story: `${publicSite.owner.split(" ")[0]} started ${publicSite.name.split(" ")[0]} with one van and a simple rule: treat every home like your mother's. Today our team of twelve licensed plumbers still follows it — we show up when we say, explain the problem in plain words, and charge what we quoted.`,
    owner: publicSite.owner,
    role: `Owner & master plumber${publicSite.licenseNumber ? `, license #${publicSite.licenseNumber}` : ""}`,
    stats: [
        { value: `${yearsInBusiness} yrs`, label: `in ${publicSite.city}` },
        { value: "9,800+", label: "jobs completed" },
        { value: "12", label: "licensed plumbers" },
        { value: "60 min", label: "emergency arrival" },
    ],
    link: "Meet the team",
    teamAlt: "Five plumbers in matching teal uniforms standing in front of the company van",
    ownerAlt: `${publicSite.owner}, the owner, holding a pipe wrench in the workshop`,
};

// Service areas: the towns in areas.js, each linking to its page, beside the map images/home/service-map.jpg,
// which opens the business on Google Maps. The title is written before its accent words, which show on their own
// line in italics. `notListed`, the call link and `notListedEnd` make one line under the towns.
export const areasSection = {
    label: "Service areas",
    title: "Proudly serving",
    accent: `Greater ${publicSite.city}.`,
    intro: "Local plumbers based minutes from you, with vans across the county so help is never far away.",
    townsLabel: "Towns we serve",
    mapAlt: `Map of the towns we serve around ${publicSite.city}. Opens ${publicSite.name} in Google Maps`,
    office: `${publicSite.name.split(" ")[0]} HQ · ${publicSite.city}`,
    notListed: "Don't see your town?",
    call: `Call ${publicSite.contact.phone}`,
    notListedEnd: "— we'll tell you right away.",
};

// FAQ: the questions are in questions.js. The person card is whoever answers the phones; their photo is
// images/home/office.jpg. Phones show the first five questions and a button for the rest.
export const faqSection = {
    label: "FAQ",
    title: "Questions?",
    accent: "We've got answers.",
    intro: "Straight answers about prices, timing and guarantees. Anything else, just ask — a real person answers.",
    helper: {
        name: "Sarah answers the phones",
        note: "Texts answered in under 5 minutes",
    },
    call: "Call us",
    text: "Text us",
    // "Show all 7 questions".
    showAll: (count) => `Show all ${count} questions`,
};

// Tips & guides: the three newest posts in posts.js. The title is written before its accent words, which show
// on their own line in italics.
export const tipsSection = {
    label: "Tips & guides",
    title: "Advice from",
    accent: "our plumbers.",
    allLink: "Read the blog",
    // "6 min read".
    readTime: (minutes) => `${minutes} min read`,
};

// Final call to action: the dark band at the foot of the page, its photo images/home/cta.jpg. The title is
// written before its accent words, which show on their own line in italics. `arrival` shows only for a business
// that takes emergency calls.
export const finalCta = {
    title: "Plumbing problem right now?",
    accent: "We can be there today.",
    lead: "Call, text or book online. A licensed plumber, a flat price before we start, and a 1-year warranty on the work.",
    call: `Call ${publicSite.contact.phone}`,
    quote: "Get a free quote",
    text: "Text us",
    rating: `${publicSite.rating.value} from ${publicSite.rating.count.toLocaleString("en-US")} ${publicSite.rating.source} reviews`,
    arrival: publicSite.emergency ? "Average arrival 60 minutes" : "",
};
