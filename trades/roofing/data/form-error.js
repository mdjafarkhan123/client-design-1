/**
 * form-error.js
 * Copy for the form error page (src/pages/form-error.astro): the CRM sends a visitor here when it could not save
 * their form. Kept out of Google.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];

export const formErrorPage = {
    seo: {
        title: `Your request was not sent | ${brand}`,
        description: `Your request to ${publicSite.name} did not go through. Call us and we'll take it from here.`,
    },
    chip: "Request not sent",
    title: "Sorry, your request didn't go through",
    text: "Something went wrong on our side. Please call us and we'll take it from here, or go back and try again.",
    call: `Call ${publicSite.contact.phone}`,
    home: "Go to the homepage",
};
