/**
 * not-found.js
 * Copy for the not-found page (src/pages/404.astro), shown for any wrong address with a 404 status and kept
 * out of Google.
 * `popular` lists services by their slug in services.js, which gives each one's name and page; here is only the
 * icon (a symbol id in public/sprite.svg) and the short line. The emergency service shows only when client.js
 * has `emergency: true`, and so does the emergency line under the buttons.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];

export const notFoundPage = {
    seo: {
        title: `Page not found | ${brand}`,
        description: `This page has moved or no longer exists. Go back to the ${publicSite.name} homepage, or call us for a free quote.`,
    },
    chip: "Error 404 · Page not found",
    numerals: "404",
    title: "Sorry, we can't find that page",
    text: "The link may be old, or the address may have a typo. The page you want is probably in the list, or call us and we'll help.",
    home: "Go to the homepage",
    call: `Call ${publicSite.contact.phone}`,
    emergency: "Water leaking right now? We answer 24/7, day or night.",
    popular: {
        title: "Popular pages",
        services: [
            { slug: "emergency-plumbing", icon: "siren", text: "Burst pipes, floods and no water, 24/7" },
            { slug: "water-heaters", icon: "flame", text: "Repair or replace, tank and tankless" },
            { slug: "drain-cleaning", icon: "waves", text: "Slow or blocked sinks, tubs and toilets" },
            { slug: "leak-detection", icon: "droplets", text: "Find hidden leaks before they spread" },
        ],
        links: [
            { label: "All services", href: "/services/" },
            { label: "Reviews", href: "/reviews/" },
            { label: "Contact us", href: "/contact/" },
        ],
    },
};
