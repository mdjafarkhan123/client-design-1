/**
 * faq.js
 * Homepage FAQ on phones: shows the first questions and a "Show all" button for the rest. The questions open and
 * close by themselves (<details>); without this script every question shows and the button stays hidden.
 * From 768px the CSS shows every question and hides the button. Loaded by interaction.js. Safe when the FAQ is
 * absent.
 */

export function init() {
    const section = document.querySelector(".faq");
    const button = section?.querySelector(".faq__more");
    if (!section || !button) return;

    section.classList.add("faq--collapsed");
    button.hidden = false;
    button.addEventListener(
        "click",
        () => {
            section.classList.remove("faq--collapsed");
            button.setAttribute("aria-expanded", "true");
            button.hidden = true;
            // Move focus to the first question that was hidden, so keyboard users carry on where they were.
            const limit = Number(button.dataset.faqLimit);
            section.querySelectorAll(".faq__question")[limit]?.focus();
        },
        { once: true },
    );
}
