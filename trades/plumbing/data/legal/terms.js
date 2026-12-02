/**
 * terms.js
 * The terms of service (/terms/). Block types: legal.js.
 * Made-up facts for the client to confirm: quotes valid for 30 days, the 1-year labor warranty, payment due when
 * the job is done, the 24-hour cancellation notice, the trip fee, the governing state (client.js `state`).
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];

export const termsPage = {
    slug: "terms",
    tab: "Terms of service",
    title: "Terms of Service",
    seo: {
        title: `Terms of Service | ${publicSite.name}`,
        description: `The terms for using the ${publicSite.name} website and for the quotes, work, payment and warranty we give you.`,
    },
    effective: "2026-11-01",
    updated: "2026-11-01",
    blocks: [
        {
            type: "p",
            text: `These Terms of Service apply when you use this website or hire ${publicSite.name} (“${brand}”, “we”, “us”) for work. By using the website or our services, you agree to these terms. The written quote or work order for your job may add terms of its own; where they differ, the quote or work order applies.`,
        },
        { type: "h2", text: "Using this website" },
        {
            type: "p",
            text: "You may use the website to learn about our services, ask for a quote and contact us. Please do not copy the website's text or photos for your own business, try to break or overload it, or send us false information.",
        },
        { type: "h2", text: "Quotes and prices" },
        {
            type: "list",
            items: [
                "Prices on the website are a guide. Your price is the written quote we give you after seeing the job.",
                "A written quote stays valid for 30 days.",
                "If we find something during the work that changes the price, we stop and ask you before we go on.",
            ],
        },
        { type: "h2", text: "Booking and cancelling" },
        {
            type: "p",
            text: "When you book a visit, we agree on a time window and call or text you before we arrive. If you need to change or cancel, let us know at least 24 hours before. A late cancellation, or nobody home when we arrive, may cost the trip fee.",
        },
        { type: "h2", text: "Payment" },
        {
            type: "p",
            text: "Payment is due when the job is done, unless your quote or a financing plan says otherwise. We take card, check and bank transfer. Financing is provided by a lender under its own terms.",
        },
        { type: "h2", text: "Our warranty" },
        {
            type: "p",
            text: "Our labor is covered for 1 year from the day the job is done. Parts and equipment carry their maker's warranty, which we help you claim. The warranty does not cover damage from misuse, freezing, outside work on the same system, or parts you supplied.",
        },
        { type: "h2", text: "Your home and access" },
        {
            type: "p",
            text: "You agree to give us safe access to the work area and to tell us about anything we should know, such as a past leak or a shut-off valve that sticks. We take care to protect your home and clean up when we finish.",
        },
        { type: "h2", text: "Limits of our responsibility" },
        {
            type: "p",
            text: "We are responsible for our own work. We are not responsible for problems that were already there and hidden before the job, or for losses we could not reasonably foresee. Nothing in these terms limits rights you have under the law.",
        },
        { type: "h2", text: "Changes to these terms" },
        {
            type: "p",
            text: "We may change these terms from time to time. When we do, we will change the “Last updated” date at the top of this page. The terms in place when you book a job apply to that job.",
        },
        { type: "h2", text: "Governing law" },
        { type: "p", text: `These terms are governed by the laws of the State of ${publicSite.state}.` },
        { type: "h2", text: "Contact us" },
        { type: "p", text: "If you have questions about these terms, contact us:" },
        { type: "contact" },
    ],
};
