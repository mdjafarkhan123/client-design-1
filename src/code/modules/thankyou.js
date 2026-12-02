/**
 * thankyou.js
 * The thank-you page: reads the fields the form sent from the address (?name=…&phone=…) and adds them to the plain
 * page the build made: the first name in the heading, the phone in the lead, and a row in "What you sent us" for
 * each field that came (the card stays hidden when none did). Values are only ever written as text.
 * Loaded by interaction.js straight away on the thank-you page, since the heading is on the first screen.
 */

const digits = (value) => value.replace(/\D/g, "");

// "5551234567", "+1 555.123.4567" → "(555) 123-4567"; anything else is shown as typed.
function formatPhone(value) {
    const number = digits(value).replace(/^1(?=\d{10}$)/, "");
    return number.length === 10 ? `(${number.slice(0, 3)}) ${number.slice(3, 6)}-${number.slice(6)}` : value.trim();
}

export function init() {
    const section = document.querySelector(".thanks");
    if (!section) return;
    const params = new URLSearchParams(location.search);
    const get = (name) => (params.get(name) || "").trim().slice(0, 200);

    const firstName = get("name").split(/\s+/)[0];
    const title = section.querySelector(".thanks__title");
    if (firstName && title) {
        const accent = document.createElement("span");
        accent.className = "marked-text thanks__name";
        accent.textContent = `${firstName}!`;
        title.replaceChildren(`${title.dataset.title} `, accent);
    }

    const phone = get("phone") && formatPhone(get("phone"));
    const lead = section.querySelector(".thanks__lead");
    const reply = get("reply");
    // The contact form sends how to reply (Call, Text, Email); quote forms send nothing and get the quote lead.
    const template = (lead && lead.dataset[`lead${reply}`]) || lead?.dataset.lead;
    if (lead && template && (phone || !template.includes("{phone}"))) {
        lead.textContent = template.replace("{phone}", phone);
    }

    let shown = 0;
    section.querySelectorAll(".thanks__row").forEach((row) => {
        const name = row.dataset.field;
        let value = name === "phone" ? phone : get(name);
        if (!value) return;
        if (row.dataset.values) value = JSON.parse(row.dataset.values)[value] || value;
        row.querySelector(".thanks__value").textContent = value;
        row.hidden = false;
        shown += 1;
    });
    if (shown) section.querySelector(".thanks__sent").hidden = false;
}
