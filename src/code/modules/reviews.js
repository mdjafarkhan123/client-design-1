/**
 * reviews.js
 * Homepage Reviews row (index.astro): the cards scroll sideways on their own; this adds the arrow buttons
 * (768px and up) and the position dots (phones), and hides the scrollbar once they work.
 * Loaded by interaction.js when the section nears the screen. Safe when the section is absent.
 */

export function init() {
    document.querySelectorAll(".reviews").forEach(setUpReviews);
}

function setUpReviews(section) {
    const slider = section.querySelector(".reviews__slider");
    const nav = section.querySelector(".reviews__nav");
    const cards = [...section.querySelectorAll(".reviews__card")];
    if (!slider || !nav || !cards.length) return;

    const prev = nav.querySelector(".reviews__arrow--prev");
    const next = nav.querySelector(".reviews__arrow--next");
    const dots = [...nav.querySelectorAll(".reviews__dot")];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // One card and the gap after it.
    const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth);

    const update = () => {
        const end = slider.scrollWidth - slider.clientWidth;
        const atEnd = slider.scrollLeft >= end - 1;
        const index = atEnd ? cards.length - 1 : Math.min(Math.round(slider.scrollLeft / step()), cards.length - 1);

        nav.hidden = end <= 1;
        if (prev) prev.disabled = slider.scrollLeft <= 1;
        if (next) next.disabled = atEnd;
        dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
    };

    const move = (direction) =>
        slider.scrollBy({ left: direction * step(), behavior: reduceMotion.matches ? "auto" : "smooth" });

    prev?.addEventListener("click", () => move(-1));
    next?.addEventListener("click", () => move(1));

    let frame = 0;
    const onChange = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(update);
    };
    slider.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange, { passive: true });

    slider.classList.add("is-ready");
    update();
}
