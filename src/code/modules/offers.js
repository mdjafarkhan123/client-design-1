/**
 * offers.js
 * "Claim offer" (homepage Offers section): puts the offer into the quote form, shows it there and scrolls to the
 * form, so the office sees which deal a lead claimed. A link from another page (/?offer=<id>#quote) is applied
 * when the page opens. Also hides a coupon whose last day has passed when the build is older than that date.
 * Loaded by interaction.js. Safe when the form or the offers are absent: the links then just open /#quote.
 */

export function init() {
    hideExpired();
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

// Each coupon's `data-ends` is its last day (YYYY-MM-DD); compared as text with today's local date.
function hideExpired() {
    const now = new Date();
    const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
    document.querySelectorAll(".offers__coupon[data-ends]").forEach((coupon) => {
        if (coupon.dataset.ends < today) coupon.hidden = true;
    });
}
