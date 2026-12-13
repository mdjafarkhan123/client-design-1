/**
 * offers.js
 * Coupons and financing: the homepage Offers section and the offers page. 0–3 coupons; leave the list empty and
 * `financing` null and the section is hidden. A coupon with `ends` (YYYY-MM-DD, its last day) hides itself after
 * that day; without it the coupon shows "Always on". `id` names the offer the quote form sends with a lead.
 * `terms` (the offers page's ticket, at most three) say what the deal covers; `service`, when set, is the quote
 * form's service (its name in the form's list) chosen with the offer.
 * Every amount, term, price and the lender's footnote are placeholders until the client confirms them.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

export const coupons = [
    {
        id: "water-heater-50",
        amount: "$50 off",
        title: "Water heater installation",
        text: "Tank or tankless, any brand we install.",
        terms: ["A new tank or tankless heater, fitted by us", "Old heater hauled away at no charge", "Not for repairs or parts only"],
        service: "Water heaters",
        ends: "2027-12-31",
    },
    {
        id: "drain-cleaning-25",
        amount: "$25 off",
        title: "Any drain cleaning",
        text: "Kitchen, bath or main line, camera check included.",
        terms: ["Any one drain: kitchen, bath, laundry or main line", "Camera check of the line included", "Not with a sewer line replacement"],
        service: "Drain cleaning",
        ends: "2027-12-31",
    },
    {
        id: "seniors-veterans-10",
        amount: "10% off",
        title: "Seniors & veterans",
        text: "On any repair, every day of the year.",
        terms: ["Homeowners 65 and over, and veterans", "Up to $100 off any one repair", "Mention it when you book; no card needed"],
    },
];

// Monthly payments through the client's lender. `url` is the lender's application page; "" links to /offers/
// (and, on the offers page, to its Financing section). null hides the card and the offers page's Financing
// section. The rest is the offers page's: `from` and `terms` for its band, the three steps (icons from
// public/sprite.svg), the example jobs and the lender's footnote.
export const financing = {
    label: "Financing",
    title: "From $89/month",
    text: "0% APR for 12 months on approved credit.",
    button: "Check my rate",
    url: "",
    from: "$89/mo",
    apr: "0% APR",
    term: "for 12 months",
    steps: [
        { icon: "search-check", title: "Check your rate", text: "Two minutes online. A soft check that won't affect your credit score." },
        { icon: "badge-check", title: "Pick a plan", text: "See your monthly payment before you say yes." },
        { icon: "wrench", title: "We do the job", text: "Same day and same flat price as paying in full." },
    ],
    examples: [
        { job: "Tank water heater replaced", price: "$1,068", monthly: "$89/mo" },
        { job: "Tankless water heater", price: "$3,600", monthly: "$300/mo" },
        { job: "Sewer line repair", price: "$4,800", monthly: "$400/mo" },
    ],
    footnote: "Examples at 0% APR over 12 months. Your rate and term depend on the lender's approval.",
};

// One line under the cards.
export const offersFinePrint = "One offer per visit. Not valid with other offers.";
