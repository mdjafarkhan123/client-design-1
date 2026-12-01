/**
 * quoteform.js
 * The one-row quote form (service and town page heroes) asks "When?" with segments on phones and a dropdown from
 * 992px. Only the one on screen is sent: the other is disabled. Without scripts the segments are sent.
 */
export function init() {
    const forms = document.querySelectorAll(".quote-form--row");
    if (!forms.length) return;
    const wide = window.matchMedia("(min-width: 992px)");

    const sync = () => {
        forms.forEach((form) => {
            const pick = form.querySelector(".quote-form__when-pick select");
            const radios = form.querySelectorAll(".quote-form__when input[type='radio']");
            if (!pick) return;
            // Carry the choice across when the width changes.
            const checked = [...radios].find((radio) => radio.checked);
            if (wide.matches && checked) pick.value = checked.value;
            if (!wide.matches) radios.forEach((radio) => (radio.checked = radio.value === pick.value));
            pick.disabled = !wide.matches;
            radios.forEach((radio) => (radio.disabled = wide.matches));
        });
    };
    sync();
    wide.addEventListener("change", sync);
}
