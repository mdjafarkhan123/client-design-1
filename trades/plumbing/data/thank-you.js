/**
 * thank-you.js
 * The thank-you page (/thank-you/), where every form lands until the client's lead webhook is connected. The
 * page shows the plain version first; with the form's fields in the address, thankyou.js adds the first name,
 * the phone in the lead and the "What you sent us" card. The office phone, hours and `emergency` are business
 * facts in client.js.
 * Every promise here (a text back within 15 minutes, 7am–9pm; a plumber answers day and night) is a placeholder
 * until the client confirms it.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { quoteForm } from "./site.js";
import { contactPage } from "./contact-page.js";
import { coupons } from "./offers.js";

const { contact, emergency } = publicSite;

// "When?" is sent as a code ("this-week"); the card reads it back in words. A non-emergency trade's form has no
// Emergency choice, but an old link may still send it.
const whenLabels = Object.fromEntries(quoteForm.when.options.map((option) => [option.value, option.label]));

export const thankYouPage = {
    seo: {
        title: `Thank you | We got your request | ${publicSite.name}`,
        description: `Your request reached ${publicSite.name}. We'll text you back soon to book a time; for an emergency, call ${contact.phone}.`,
    },

    // The heading: "Thank you," then the first name in the accent font; with no name, `plain` alone.
    title: "Thank you,",
    plain: "Thank you!",
    // The lead. `{phone}` becomes the number the visitor gave; without one, `leadPlain`.
    lead: "Your request is in. We'll text you at {phone} within 15 minutes to book a time.",
    leadPlain: "Your request is in. We'll text you within 15 minutes to book a time.",
    // The contact page's message form, when the visitor asked for a call or an email back.
    leadReply: {
        Call: "Your message is in. We'll call you at {phone} the same working day.",
        Text: "Your message is in. We'll text you at {phone} the same working day.",
        Email: "Your message is in. We'll email you back the same working day.",
    },

    next: {
        title: "What happens next",
        steps: [
            { title: "Request sent", text: "Just now" },
            { title: "We text you to book a time", text: "Within 15 minutes, 7am–9pm" },
            { title: "A flat price, then the fix", text: "Nothing starts until you say yes" },
        ],
    },

    // "What you sent us": a row for each field the form sent, in this order. A field that did not come is left
    // out; with none, the card hides. `values` turns a sent code into words.
    sent: {
        title: "What you sent us",
        fields: [
            { name: "topic", label: "About" },
            { name: "service", label: "Service" },
            { name: "offer", label: "Offer", values: Object.fromEntries(coupons.map((c) => [c.id, `${c.amount} ${c.title}`])) },
            { name: "when", label: "When", values: { emergency: "Emergency", ...whenLabels } },
            { name: "zip", label: "ZIP code" },
            { name: "phone", label: "Phone" },
            { name: "email", label: "Email" },
            { name: "reply", label: "Reply by", values: Object.fromEntries(contactPage.form.reply.options.map((o) => [o.value, o.label])) },
        ],
        fix: `Something wrong? Call ${contact.phone} and we'll fix it.`,
    },

    // The dark strip with the page's only button: the emergency line for 24/7 trades (orange siren), else a plain
    // call row. `icon` is a symbol in public/sprite.svg.
    call: emergency
        ? {
              emergency: true,
              icon: "siren",
              title: "Water still running, or no heat?",
              text: "Don't wait for our text. Call now and talk to a plumber, day or night.",
              button: `Call ${contact.phone}`,
          }
        : {
              icon: "phone-ringing",
              title: "Rather talk now?",
              text: `Call the office, ${publicSite.hours.text}.`,
              button: `Call ${contact.phone}`,
          },

    back: "Back to the homepage",
};
