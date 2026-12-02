/**
 * offers-page.js
 * Offers & financing page copy (src/pages/offers.astro). The coupons and the financing terms are in offers.js;
 * the business facts in client.js. Hero photo: images/offers/hero.jpg.
 * Every answer and promise here is a placeholder until the client confirms it.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { financing } from "./offers.js";

const { rating } = publicSite;
const count = rating.count.toLocaleString("en-US");

export const offersPage = {
    seo: {
        title: `Plumbing coupons & financing | ${publicSite.name}`,
        description: `Current plumbing coupons from ${publicSite.name} in ${publicSite.areaName}, and monthly payments for bigger jobs. Claim an offer online or when you call.`,
    },
    // The page's name in the breadcrumbs.
    crumb: "Offers & financing",

    hero: {
        title: "Current",
        accent: "offers.",
        lead: "Save on your next repair, or spread a bigger job into monthly payments. Every price is fixed before work starts.",
        imageAlt: "A plumber showing a homeowner the price on a tablet at her front door",
        call: `Call ${publicSite.contact.phone}`,
        quote: "Get a free quote",
        // The green band under the photo, at most four. `long` replaces `label` from 768px.
        facts: [
            { value: String(rating.value), star: true, google: true, label: "reviews", long: `${count} reviews` },
            { value: "$0", label: "trip fee", long: "trip fee with any offer" },
            ...(financing
                ? [
                      { value: financing.apr, label: financing.term },
                      { value: financing.from, label: "financing", long: "financing from" },
                  ]
                : []),
        ],
    },

    coupons: {
        label: "Current offers",
        title: "Deals you can",
        accent: "claim today.",
        intro: "Claim an offer below or mention it when you call. We take it off your written price before any work starts.",
        // "Coupon 01".
        number: (index) => `Coupon ${String(index + 1).padStart(2, "0")}`,
        ends: "Ends",
        always: "Always on",
        claim: "Claim offer",
        call: "Call to claim",
        // Read after the buttons: "Claim offer, $50 off water heater installation".
        hint: (coupon) => `${coupon.amount} ${coupon.title.toLowerCase()}`,
    },

    claim: {
        label: "Claim an offer",
        title: "Send it in,",
        accent: "we'll apply it for you.",
        intro: "The offer you picked is already in the form. Add your details and we'll take it off your written price.",
        steps: [
            { title: "Send the form", text: "Takes under a minute. The offer travels with it." },
            { title: "We text you back", text: "Within 15 minutes, 7am–9pm, to set a time." },
            { title: "See the saving in writing", text: "Your flat price shows the discount before any work starts." },
        ],
        // The quote form's own title and button on this page.
        form: { title: "Claim your offer in 60 seconds", submit: "Claim my offer" },
    },

    financing: {
        label: "Financing",
        title: "Bigger job?",
        accent: "Pay for it monthly.",
        intro: "A failed water heater or a sewer line can't wait for payday. Spread the cost over 12 months at 0% APR on approved credit, and we start the job as planned.",
        // Under the button; "lending partner" until the client names the lender.
        note: "Opens our lending partner's secure page.",
        newTab: "opens in a new tab",
        examples: {
            label: "What it could cost",
            from: "From",
            amount: "$89/month",
            caption: "Example monthly payments",
            job: "Example job",
            price: "Job price",
            monthly: "Per month",
            // A job's price under its name on phones: "$1,068 job".
            priceShort: (price) => `${price} job`,
        },
    },

    faq: {
        intro: "How offers and financing work, in plain words. Anything else, just ask — a real person picks up.",
    },

    // The page's FAQ. `financing: true` drops a question when offers.js has no financing.
    questions: [
        {
            question: "How do I claim an offer?",
            answer: "Press \"Claim offer\" and send the form, or mention the offer when you call. We note it on your job and take it off your written price before any work starts.",
        },
        {
            question: "Can I use two offers on one job?",
            answer: "One offer per visit, and offers can't be combined. If more than one fits your job, we apply the one that saves you the most.",
        },
        {
            question: "What if my offer ends before the job?",
            answer: "If you claimed it before its last day, it stands. The offer is on your job from the moment we have your form or your call, even if we book the work for later.",
        },
        {
            question: "Who qualifies for the seniors & veterans offer?",
            answer: "Homeowners 65 and over, and veterans of any service. Mention it when you book; we don't ask for a card or any papers.",
        },
        {
            question: "Does checking my rate affect my credit?",
            answer: "No. Checking your rate is a soft check that doesn't touch your credit score. Only if you accept a plan does the lender run a full check.",
            financing: true,
        },
        {
            question: "What can I finance?",
            answer: "Bigger jobs like a new water heater, a sewer line repair or repiping. Your plumber gives you the flat price first, and you choose to pay in full or monthly.",
            financing: true,
        },
        {
            question: "Can I pay the loan off early?",
            answer: "Yes. You can pay off the balance any time with no early payment fee.",
            financing: true,
        },
    ],
};
