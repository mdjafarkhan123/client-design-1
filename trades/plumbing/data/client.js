/**
 * client.js (plumbing trade)
 * Client facts: the one file to change first for a new trade or client.
 * Every page, the header and footer, the structured data and the sitemap read them through src/data/client.js,
 * which adds the derived values (years in business, call and text links) and the demo address.
 * Everything here is a placeholder (Acme Services, Springfield, (555) numbers): replace it with the client's
 * verified details before launch.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

/* ============================ Public site settings ============================ */
// Opening hours: pages write them from these parts.
const hours = {
    days: "Mon–Fri",
    daysLong: "Monday to Friday",
    open: "8am",
    close: "6pm",
    // The days the office is shut, for "Closed weekends and major holidays."
    closed: "weekends",
    // schema.org openingHours format.
    schema: "Mo-Fr 08:00-18:00",
};
// The state's full name: licence lines, legal terms, questions.
const state = "Illinois";

export const facts = {
    // "First word" renders as the wordmark, the rest as its small subtitle (Brand.astro).
    name: "Acme Plumbing & Drain",
    owner: "Alex Morgan",
    foundingYear: 2015,
    websiteUrl: "https://www.example.com",
    city: "Springfield",
    region: "IL",
    state,
    areaName: "Greater Springfield",
    // true: the business takes emergency calls day and night. It shows the announcement bar, the "24/7" header
    // caption, the Emergency service card and the Emergency choice in the quote form. false hides them all.
    emergency: true,
    // The towns served are in areas.js.
    address: {
        street: "123 Main St",
        locality: "Springfield",
        region: "IL",
        postalCode: "62701",
        country: "US",
    },
    contact: {
        email: "hello@example.com",
        phone: "(555) 010-0000",
        // Digits only, with country code, for tel: and sms: links.
        phoneHref: "+15550100000",
    },
    hours: {
        ...hours,
        // "Mon–Fri · 8am – 6pm" (footer), "Mon–Fri, 8am to 6pm" (copy), "8am–6pm" (short lines).
        label: `${hours.days} · ${hours.open} – ${hours.close}`,
        text: `${hours.days}, ${hours.open} to ${hours.close}`,
        range: `${hours.open}–${hours.close}`,
        short: `Call or text · ${hours.days}`,
    },
    // The real Google rating. Never added to structured data (Google treats a site's own rating of itself as
    // self-serving).
    rating: {
        value: 4.9,
        count: 1248,
        source: "Google",
        // The business's reviews on that site ("Read them all"). "" links to the site's /reviews/ page.
        url: "https://www.google.com/maps/place/?q=place_id:EXAMPLE",
    },
    // Scores on other review sites and listings: badges in the footer after the rating above, and rows on the
    // reviews page. `icon` is a symbol id in public/sprite.svg ("" shows a star); `mark` is the letter on its tile on the reviews page; `url` links the badge and the
    // row ("" leaves it plain text). `stars: true` draws stars after the value; `note` follows it on the reviews
    // page ("214 reviews"); `link` is that row's link text; `footer: false` keeps it out of the footer.
    otherRatings: [
        { source: "Yelp", value: "4.8", icon: "", url: "https://www.yelp.com/biz/EXAMPLE", stars: true, note: "214 reviews", link: "Read on Yelp" },
        { source: "BBB", value: "A+", icon: "badge-check", url: "https://www.bbb.org/EXAMPLE", note: "Accredited since 2017", link: "See our profile" },
        { source: "Facebook", value: "97%", icon: "logo-facebook", mark: "f", url: "https://www.facebook.com/example/reviews", note: "recommend · 186 reviews", link: "Read on Facebook", footer: false },
    ],
    // Where customers leave a review (the reviews page's "Had us out?" row). "" hides that button.
    reviewLinks: [
        { source: "Google", url: "https://search.google.com/local/writereview?placeid=EXAMPLE" },
        { source: "Yelp", url: "https://www.yelp.com/writeareview/biz/EXAMPLE" },
    ],
    // Where form leads are sent (Jafar's CRM webhook). Connected later.
    leadWebhookUrl: "",
    // The CRM's one code line (CRM › Website › Connect › Copy code), pasted whole: it counts visits and opens the
    // business's website chat on every page. "" leaves it out. Demo builds never carry it.
    trackingCode: "",
    // Leave a link "" and it is not rendered.
    social: {
        facebook: "https://www.facebook.com/example",
        instagram: "https://www.instagram.com/example",
        youtube: "https://www.youtube.com/@example",
        google: "",
    },
    license: `Licensed & insured in ${state}`,
    // The owner's state licence number, shown beside their name ("license #PL-058812"). "" hides it.
    licenseNumber: "PL-058812",
};
