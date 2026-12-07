/**
 * site.js
 * Site-wide copy: page metadata defaults, menus, header, footer and shared labels.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 * Add new site-wide groups here as named exports (quote form, sticky bar, announcement...).
 */

import { publicSite } from "../../../src/data/client.js";
import { areas } from "./areas.js";
import { services } from "./services.js";

const { contact, emergency, rating } = publicSite;
const shownServices = services.filter((service) => emergency || !service.emergency);

/* ============================ Page metadata ============================ */
export const seo = {
    // Layout's fallback when a page passes no title or description; every real page passes its own.
    home: {
        title: `${publicSite.name} | ${publicSite.city}, ${publicSite.region}`,
        description: `${publicSite.name} serves homes and businesses across ${publicSite.areaName}. Licensed, insured and local. Call or text for a free quote.`,
    },
    organizationDescription: `${publicSite.name} is a local service business in ${publicSite.areaName}.`,
    priceRange: "$$",
    currency: "USD",
    // Describes the default sharing image (trades/<trade>/images/share/share.jpg) on social cards.
    shareImageAlt: `${publicSite.name}, ${publicSite.city}`,
};

/* ============================ Shared labels ============================ */
export const navigation = {
    skipLink: "Skip to content",
    // Read after the brand name on the logo link: "Acme Home Services — Home".
    homeLabel: "Home",
    openLabel: "Open menu",
    closeLabel: "Close menu",
    menuLabel: "Menu",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    // Top items link to real pages. A page is marked current in the menu, and so is its parent for pages
    // under it (/services/x/ marks Services). An item with `children` gets a dropdown; `subLabel` names its
    // open/close button for screen readers. `section` is the path of an item's pages when its link is elsewhere:
    // there is no /areas/ page, so Areas links to the homepage's Service areas and is current on /areas/<town>/.
    items: [
        {
            label: "Services",
            href: "/services/",
            subLabel: "Show services",
            children: shownServices.map(({ name, slug }) => ({ label: name, href: `/services/${slug}/` })),
        },
        {
            label: "Areas",
            href: "/#service-areas",
            section: "/areas/",
            subLabel: "Show towns we serve",
            children: areas.map(({ name, slug }) => ({ label: name, href: `/areas/${slug}/` })),
        },
        { label: "About", href: "/about/" },
        { label: "Reviews", href: "/reviews/" },
        { label: "Blog", href: "/blog/" },
        { label: "Contact", href: "/contact/" },
    ],
};

export const breadcrumbs = {
    label: "Breadcrumb",
    home: "Home",
};

export const header = {
    phoneCaption: emergency ? "24/7 · Call or text" : publicSite.hours.short,
    callLabel: `Call ${contact.phone}`,
    cta: "Free quote",
};

// One line above the header, on every page. Leave `text` "" to hide the bar. `live` shows the red dot, kept for
// emergencies. `shortText` is the phone version.
export const announcement = {
    text: emergency ? "24/7 emergency plumbing — a licensed plumber at your door in about 60 minutes." : "",
    shortText: "24/7 emergency · at your door in ~60 min",
    link: `Call ${contact.phone}`,
    live: emergency,
};

// Phones only: the bar fixed to the bottom of the screen.
export const stickyBar = {
    label: "Contact us",
    call: "Call",
    text: "Text",
    quote: "Free quote",
};

/* ============================ Quote form ============================ */
// The texting permission box on every form with a phone field. The CRM stores these words as what the customer
// agreed to, so they must stay exactly as they are, and `publicSite.name` must be the business's name in the CRM.
export const textingConsent = {
    // `true`: the form sends only once the box is ticked (Jafar, 2026-12-07). Texting registration reviewers refuse
    // a required box, so set `false` for a business they turn down.
    required: true,
    // Links after the words.
    links: [
        { label: "Privacy Policy", href: "/privacy/" },
        { label: "Terms", href: "/terms/" },
    ],
    label: "Text me about my request.",
    text: `I agree to receive text messages from ${publicSite.name} about my request, quotes and appointments. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase.`,
};

// The quote form (QuoteForm.astro): homepage hero, contact, service and town pages.
export const quoteForm = {
    availability: "3 plumbers available today",
    title: "Book a plumber in 60 seconds",
    lead: "Free estimate · Flat price before any work starts",
    service: {
        label: "What do you need?",
        placeholder: "Choose a service",
        options: [...shownServices.map(({ name }) => name), "Something else"],
    },
    when: {
        label: "When do you need us?",
        // The label in the one-row form (service and town pages).
        short: "When?",
        // A `value` is what the CRM shows as the customer's answer, so it is the words they see.
        // `emergency: true` options show only for emergency businesses; `checked` is the starting choice.
        options: [
            { value: "Emergency", label: "Emergency", emergency: true },
            { value: "Today", label: "Today", checked: true },
            { value: "This week", label: "This week" },
        ].filter((option) => emergency || !option.emergency),
    },
    name: { label: "Your name", placeholder: "Full name" },
    phone: { label: "Phone", placeholder: "Best number", invalid: "A 10-digit phone number, like 555 010 0000" },
    zip: { label: "ZIP code", placeholder: `e.g. ${publicSite.address.postalCode}` },
    submit: "Get my free estimate",
    call: `Or call ${contact.phone}`,
    privacy: "No spam, ever",
    // Shown in the form after "Claim offer", followed by the offer: "Offer: $50 off Water heater installation".
    offer: "Offer:",
    removeOffer: "Remove the offer",
    // The "Your offer" dropdown of the offers page's form: each coupon reads "$50 off · Water heater installation".
    offerField: { label: "Your offer", none: "No offer, just a quote" },
};

/* ============================ Rating ============================ */
// The rating chip (RatingBadge.astro). `label` is what screen readers hear instead of the stars.
export const ratingBadge = {
    count: `${rating.count.toLocaleString("en-US")} reviews`,
    label: `Rated ${rating.value} out of 5 from ${rating.count.toLocaleString("en-US")} ${rating.source} reviews`,
};

/* ============================ Footer ============================ */
// The link groups take the services and towns from the menus above; Service areas lists the first `areaCount`
// towns, then a link to them all. The sitemap link shows on a client's site only (demos have no sitemap).
export const footer = {
    label: "Site footer",
    navLabel: "Footer navigation",
    about: `Family-owned plumbers serving ${publicSite.areaName} since ${publicSite.foundingYear}. ${publicSite.license}${
        publicSite.licenseNumber ? `, license #${publicSite.licenseNumber}` : ""
    }.`,
    ratingsLabel: "Our ratings",
    socialLabel: "Follow us",
    // The name read for each social link in client.js.
    socialNames: { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", google: "Google" },
    servicesHeading: "Services",
    areasHeading: "Service areas",
    areaCount: 5,
    allAreas: "All areas",
    companyHeading: "Company",
    company: [
        { label: "About us", href: "/about/" },
        { label: "Reviews", href: "/reviews/" },
        { label: "Our work", href: "/our-work/" },
        { label: "Offers & financing", href: "/offers/" },
        { label: "Blog", href: "/blog/" },
        { label: "Contact", href: "/contact/" },
    ],
    contactHeading: "Contact",
    text: `Text ${contact.phone}`,
    hours: `Office ${publicSite.hours.days} ${publicSite.hours.range}${emergency ? " · Emergencies 24/7" : ""}`,
    legalLabel: "Legal",
    legal: [
        { label: "Privacy", href: "/privacy/" },
        { label: "Terms", href: "/terms/" },
        { label: "Accessibility", href: "/accessibility/" },
        ...(process.env.DEMO_URL ? [] : [{ label: "Sitemap", href: "/sitemap-index.xml" }]),
    ],
    copyright: `© ${new Date().getFullYear()} ${publicSite.name}. All rights reserved.`,
};
