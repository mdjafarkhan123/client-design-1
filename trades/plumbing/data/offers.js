/**
 * offers.js
 * Coupons and financing: the homepage Offers section and the offers page. 0–3 coupons; leave the list empty and
 * `financing` null and the section is hidden. A coupon with `ends` (YYYY-MM-DD, its last day) hides itself after
 * that day; without it the coupon shows "Always on". `id` names the offer the quote form sends with a lead.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

export const coupons = [
    {
        id: "water-heater-50",
        amount: "$50 off",
        title: "Water heater installation",
        text: "Tank or tankless, any brand we install.",
        ends: "2027-12-31",
    },
    {
        id: "drain-cleaning-25",
        amount: "$25 off",
        title: "Any drain cleaning",
        text: "Kitchen, bath or main line, camera check included.",
        ends: "2027-12-31",
    },
    {
        id: "seniors-veterans-10",
        amount: "10% off",
        title: "Seniors & veterans",
        text: "On any repair, every day of the year.",
    },
];

// Monthly payments through the client's lender. `url` is the lender's application page; "" links to /offers/.
// null hides the card.
export const financing = {
    label: "Financing",
    title: "From $89/month",
    text: "0% APR for 12 months on approved credit.",
    button: "Check my rate",
    url: "",
};

// One line under the cards.
export const offersFinePrint = "One offer per visit. Not valid with other offers.";
