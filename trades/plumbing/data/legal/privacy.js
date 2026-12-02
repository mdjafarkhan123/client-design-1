/**
 * privacy.js
 * The privacy policy (/privacy/). Block types: legal.js.
 * Made-up facts for the client to confirm: records kept up to 7 years, unbooked requests deleted after 2 years,
 * a reply within 30 days, texts about the job only, cookie use, the under-13 line.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];

export const privacyPage = {
    slug: "privacy",
    tab: "Privacy policy",
    title: "Privacy Policy",
    seo: {
        title: `Privacy Policy | ${publicSite.name}`,
        description: `How ${publicSite.name} collects, uses and protects your information when you visit the website, call, text or hire us.`,
    },
    effective: "2026-11-01",
    updated: "2026-11-01",
    blocks: [
        {
            type: "p",
            text: `This Privacy Policy explains how ${publicSite.name} (“${brand}”, “we”, “us”) collects, uses and shares information about you when you visit this website, call or text us, send us a form, or hire us for work. By using the website or our services, you agree to this policy.`,
        },
        { type: "h2", text: "Information we collect" },
        { type: "p", text: "We collect the information you give us and some information about how you use the website:" },
        {
            type: "list",
            items: [
                "Contact details: your name, phone number, email address and service address.",
                "Job details: the service you ask for, your notes, and any photos or videos you send.",
                "Payment details: handled by our payment provider. We do not store card numbers.",
                "Website data: pages you visit, your device and browser type, and your approximate location from your IP address.",
            ],
        },
        { type: "h2", text: "How we use your information" },
        { type: "p", text: "We use your information to:" },
        {
            type: "list",
            items: [
                "answer your request and give you a quote;",
                "schedule, carry out and invoice the work, and honor our warranty;",
                "send service reminders, which you can stop at any time;",
                "improve the website and our service, and meet our legal duties.",
            ],
        },
        { type: "h2", text: "How we share your information" },
        {
            type: "p",
            text: "We share information only with companies that help us run the business, such as our scheduling, payment, hosting and analytics providers, and only so they can do that work for us. We may also share it when the law requires it. We do not sell or rent your personal information.",
        },
        { type: "h2", text: "Calls and text messages" },
        {
            type: "p",
            text: "If you give us your phone number, we may call or text you about your request or job. We do not send marketing texts unless you ask for them. Reply STOP to any text to stop receiving them. Message and data rates may apply.",
        },
        { type: "h2", text: "Cookies and analytics" },
        {
            type: "p",
            text: "The website uses cookies that it needs to work, and analytics cookies that count visits and show which pages are useful. We do not use cookies to follow you across other websites. You can block or delete cookies in your browser settings; the website will still work.",
        },
        { type: "h2", text: "How long we keep information" },
        {
            type: "p",
            text: "We keep job records for as long as your warranty lasts and as long as tax and business law requires, usually up to 7 years. Requests that did not become a job are deleted after 2 years.",
        },
        { type: "h2", text: "Your rights and choices" },
        {
            type: "p",
            text: "You may ask us to tell you what information we hold about you, to correct it, or to delete it. Contact us using the details below. We will reply within 30 days and may need to confirm your identity first. Depending on where you live, you may have other rights under state law.",
        },
        { type: "h2", text: "Children's privacy" },
        {
            type: "p",
            text: "This website is not meant for children under 13, and we do not knowingly collect their information. If you believe a child has given us information, contact us and we will delete it.",
        },
        { type: "h2", text: "Changes to this policy" },
        {
            type: "p",
            text: "We may change this policy from time to time. When we do, we will change the “Last updated” date at the top of this page. If a change affects how we use information we already hold, we will tell you before it takes effect.",
        },
        { type: "h2", text: "Contact us" },
        { type: "p", text: "If you have questions about this policy or want to use your rights, contact us:" },
        { type: "contact" },
    ],
};
