/**
 * sections.js
 * Default copy of the sections several pages share (src/components: WhyUs, Reviews, CallToAction).
 * A page shows them with this copy; keep all editable text in the trade's data files.
 */

import { publicSite } from "../../../src/data/client.js";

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
