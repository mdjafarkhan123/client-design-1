/**
 * service-page.js
 * Copy shared by every service page (/services/<slug>/). Each service's own copy is its `page` in services.js.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

export const servicePage = {
    // The hero's buttons (phones show Call; the form replaces both from 992px).
    call: `Call ${publicSite.contact.phone}`,
    quote: "Get a free quote",
    // The title and description when a service has no `page.seo`.
    seoTitle: (service) => `${service.name} | ${publicSite.name}`,
    seoDescription: (service) => `${service.text} Flat price before we start, 1-year labor warranty.`,
    // Breadcrumbs: Home › Services › <service>.
    crumb: "Services",
    // The tag on the featured price card.
    featuredTag: "Most chosen",
    // Reviews: the link under the service's own count.
    reviewsAllLink: "Read all reviews",
};
