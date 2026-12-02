/**
 * offers.js
 * "Claim offer" (homepage Offers section, offers page tickets): puts the offer into the quote form, shows it there
 * and scrolls to the form, so the office sees which deal a lead claimed. A link from another page
 * (?offer=<id>#quote) is applied when the page opens. On the offers page the form's "Your offer" dropdown takes the
 * offer (and the coupon's service, when it has one); elsewhere a line above the fields shows it. Also hides a
 * coupon whose last day has passed when the build is older than that date.
 * Loaded by interaction.js, near the Offers section, the offers page's tickets or its form. Safe when the form or
 * the offers are absent: the links then just open the form's page.
 */

let started = false;

export function init() {
    if (started) return;
    started = true;
    hideExpired();
    document.querySelectorAll(".quote-form__offer-select").forEach(enhance);
    document.querySelectorAll("[data-offer]").forEach((link) =>
        link.addEventListener("click", (event) => {
            const form = document.querySelector(".quote-form");
            if (!form) return;
            event.preventDefault();
            apply(form, link.dataset.offer, link.dataset.offerName);
            history.replaceState(null, "", `?offer=${encodeURIComponent(link.dataset.offer)}#${form.id}`);
            form.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
            form.querySelector("select, input:not([type=hidden])")?.focus({ preventScroll: true });
        }),
    );
}

// The offer named in the address (?offer=<id>), from a link on another page.
export function applyFromUrl() {
    const id = new URLSearchParams(location.search).get("offer");
    const form = document.querySelector(".quote-form");
    if (!id || !form) return;
    const link = document.querySelector(`[data-offer="${CSS.escape(id)}"]`);
    apply(form, id, link?.dataset.offerName ?? id);
}

function apply(form, id, name) {
    const select = form.querySelector(".quote-form__offer-select");
    if (select) {
        const option = [...select.options].find((item) => item.value === id && !item.disabled);
        if (!option) return;
        select.value = id;
        const service = form.querySelector("select[name='service']");
        if (service && option.dataset.service) service.value = option.dataset.service;
        select.dispatchEvent(new Event("change"));
        return;
    }

    const input = form.querySelector(".quote-form__offer-input");
    const chip = form.querySelector(".quote-form__offer");
    if (!input || !chip) return;

    input.value = id;
    chip.querySelector(".quote-form__offer-name").textContent = name;
    chip.hidden = false;
    chip.querySelector(".quote-form__offer-remove")?.addEventListener(
        "click",
        () => {
            input.value = "";
            chip.hidden = true;
            history.replaceState(null, "", location.pathname + location.hash);
        },
        { once: true },
    );
}

// "Your offer": the box under the invisible dropdown shows the chosen offer, its amount over its title on phones.
function enhance(select) {
    const field = select.closest(".quote-form__offer-field");
    const amount = field?.querySelector(".quote-form__offer-amount");
    const title = field?.querySelector(".quote-form__offer-title");
    if (!amount || !title) return;
    const show = () => {
        const option = select.selectedOptions[0];
        amount.textContent = option?.dataset.amount ?? option?.textContent ?? "";
        title.textContent = option?.dataset.title ?? "";
        field.classList.toggle("is-chosen", Boolean(select.value));
    };
    select.addEventListener("change", show);
    show();
    field.classList.add("is-enhanced");
}

// Each coupon's `data-ends` is its last day (YYYY-MM-DD); compared as text with today's local date. A past offer
// also leaves the offers page's dropdown.
function hideExpired() {
    const now = new Date();
    const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
    document.querySelectorAll(".offers__coupon[data-ends], .coupons__ticket[data-ends]").forEach((coupon) => {
        if (coupon.dataset.ends < today) coupon.hidden = true;
    });
    document.querySelectorAll(".quote-form__offer-select option[data-ends]").forEach((option) => {
        if (option.dataset.ends >= today) return;
        if (option.selected) option.parentElement.value = "";
        option.remove();
    });
}
