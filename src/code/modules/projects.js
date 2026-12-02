/**
 * projects.js
 * Our work page (our-work.astro). Projects: the kind switch (All, Videos, Photos) and the service filter (chips,
 * a dropdown on phones), the first 9 cards (6 on phones) and "Show more projects" for the next ones, and the viewer:
 * any card opens it, and it steps through the projects the filters show. The before/after sliders in the cards and
 * the Featured job follow their range input (setUpCompare from work.js).
 * Without this module every card shows, the filters stay hidden and a card opens its video or photo file.
 * Loaded by interaction.js when the section nears the screen. Safe when it is absent.
 */

import { setUpCompare } from "./work.js";

const wide = window.matchMedia("(min-width: 768px)");

export function init() {
    document.querySelectorAll(".featured .work__compare, .projects .work__compare").forEach(setUpCompare);

    const section = document.querySelector(".projects");
    if (!section) return;

    const cards = [...section.querySelectorAll(".projects__card")];
    const kindButtons = [...section.querySelectorAll(".projects__kind")];
    const chips = [...section.querySelectorAll(".projects__chip")];
    const select = section.querySelector(".projects__select-input");
    const showButton = section.querySelector(".projects__show");
    const shownNote = section.querySelector(".projects__shown");
    const none = section.querySelector(".projects__none");
    const step = () => Number(wide.matches ? section.dataset.limitWide : section.dataset.limitPhone);
    const state = { kind: "all", service: "", shown: step() };

    const matches = (card) =>
        (state.kind === "all" || card.dataset.kind === state.kind) && (!state.service || card.dataset.service === state.service);
    const inView = () => cards.filter(matches);

    function render() {
        const list = inView();
        cards.forEach((card) => (card.hidden = true));
        list.forEach((card, index) => (card.hidden = index >= state.shown));
        if (showButton) showButton.hidden = list.length <= state.shown;
        if (shownNote) {
            shownNote.hidden = list.length === 0;
            shownNote.textContent = shownNote.dataset.template
                .replace("{shown}", String(Math.min(state.shown, list.length)))
                .replace("{total}", String(list.length));
        }
        if (none) none.hidden = list.length > 0;
    }

    function filter(change) {
        Object.assign(state, change, { shown: step() });
        kindButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.kind === state.kind)));
        chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.service === state.service)));
        if (select) select.value = state.service;
        render();
    }

    section.querySelector(".projects__kinds")?.removeAttribute("hidden");
    section.querySelector(".projects__services")?.removeAttribute("hidden");
    kindButtons.forEach((button) => button.addEventListener("click", () => filter({ kind: button.dataset.kind })));
    chips.forEach((chip) => chip.addEventListener("click", () => filter({ service: chip.dataset.service })));
    select?.addEventListener("change", () => filter({ service: select.value }));
    showButton?.addEventListener("click", () => {
        const first = state.shown;
        state.shown += step();
        render();
        // Carry keyboard users on from the first card that was hidden.
        inView()[first]?.focus();
    });
    render();

    // The viewer's label for what it steps through: the chosen service, else the chosen kind, else all projects.
    const scope = () => {
        const pressed = state.service ? chips.find((chip) => chip.dataset.service === state.service) : undefined;
        const kind = state.kind !== "all" ? kindButtons.find((button) => button.dataset.kind === state.kind) : undefined;
        return pressed?.dataset.name || kind?.dataset.name || "";
    };
    setUpViewer(section, cards, () => cards.filter(matches), scope);
}

function setUpViewer(section, cards, inView, scope) {
    const dialog = section.querySelector(".viewer");
    if (!dialog || typeof dialog.showModal !== "function") return;

    const media = dialog.querySelector(".viewer__media");
    const position = dialog.querySelector(".viewer__position");
    const scopeLabel = dialog.querySelector(".viewer__scope");
    const meta = dialog.querySelector(".viewer__meta");
    const title = dialog.querySelector(".viewer__title");
    const about = dialog.querySelector(".viewer__about");
    const thumbs = dialog.querySelector(".viewer__thumbs");
    let list = [];
    let index = 0;

    const stopVideo = () => {
        const player = media.querySelector("video");
        if (!player) return;
        player.pause();
        player.removeAttribute("src");
        player.load();
    };

    // The card's own media, made large: its video, its before/after slider or its photo.
    function build(card) {
        if (card.dataset.video) {
            const player = document.createElement("video");
            player.className = "viewer__video";
            player.controls = true;
            player.playsInline = true;
            player.setAttribute("controlslist", "nofullscreen nodownload");
            player.poster = card.querySelector("img")?.currentSrc || "";
            player.src = card.dataset.video;
            player.play().catch(() => {});
            return player;
        }
        const compare = card.querySelector(".work__compare");
        const large = (img) => {
            img.sizes = "(min-width: 1200px) 1000px, 100vw";
            img.loading = "eager";
        };
        if (compare) {
            const copy = compare.cloneNode(true);
            copy.className = "work__compare viewer__compare";
            copy.style.setProperty("--position", "50%");
            copy.querySelector(".projects__open")?.remove();
            copy.querySelectorAll("img").forEach(large);
            copy.querySelector(".work__range").value = "50";
            setUpCompare(copy);
            return copy;
        }
        const photo = card.querySelector("img").cloneNode();
        photo.className = "viewer__photo";
        large(photo);
        return photo;
    }

    function show(next) {
        index = (next + list.length) % list.length;
        const card = list[index];
        stopVideo();
        media.replaceChildren(build(card));
        position.textContent = position.dataset.template
            .replace("{index}", String(index + 1))
            .replace("{total}", String(list.length));
        meta.textContent = card.dataset.meta || "";
        title.textContent = card.querySelector(".projects__name")?.textContent || "";
        about.textContent = card.dataset.text || "";
        [...thumbs.children].forEach((item, place) => {
            const button = item.firstElementChild;
            if (place === index) button.setAttribute("aria-current", "true");
            else button.removeAttribute("aria-current");
        });
        thumbs.children[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    // One small button per project in view, its photo or poster and a play mark for videos.
    function buildThumbs() {
        thumbs.replaceChildren(
            ...list.map((card, place) => {
                const item = document.createElement("li");
                const button = document.createElement("button");
                button.type = "button";
                button.className = "viewer__thumb";
                button.setAttribute("aria-label", card.querySelector(".projects__name")?.textContent || "");
                const img = card.querySelector("img").cloneNode();
                img.className = "viewer__thumb-photo";
                img.alt = "";
                img.sizes = "84px";
                button.append(img);
                const play = card.querySelector(".projects__play");
                if (play) {
                    const mark = play.cloneNode(true);
                    mark.className = "viewer__thumb-play";
                    button.append(mark);
                }
                button.addEventListener("click", () => show(place));
                item.append(button);
                return item;
            }),
        );
    }

    function open(card) {
        list = inView();
        if (!list.includes(card)) list = cards;
        scopeLabel.textContent = scope() || scopeLabel.dataset.all;
        buildThumbs();
        dialog.showModal();
        show(list.indexOf(card));
    }

    section.querySelectorAll("[data-open]").forEach((link) =>
        link.addEventListener("click", (event) => {
            event.preventDefault();
            open(link.closest(".projects__card"));
        }),
    );
    dialog.querySelector(".viewer__close")?.addEventListener("click", () => dialog.close());
    dialog.querySelector(".viewer__step--previous")?.addEventListener("click", () => show(index - 1));
    dialog.querySelector(".viewer__step--next")?.addEventListener("click", () => show(index + 1));
    dialog.addEventListener("close", () => {
        stopVideo();
        media.replaceChildren();
    });

    // Arrow keys step through the projects, except on a slider or a video, which use them.
    dialog.addEventListener("keydown", (event) => {
        if (event.target.matches?.("input, video")) return;
        if (event.key === "ArrowLeft") show(index - 1);
        if (event.key === "ArrowRight") show(index + 1);
    });

    // Phones: a swipe across the project steps to the next or previous one (not on the slider, which drags).
    let startX = null;
    dialog.addEventListener(
        "touchstart",
        (event) => {
            startX = event.target.closest(".work__range, video") ? null : event.touches[0].clientX;
        },
        { passive: true },
    );
    dialog.addEventListener("touchend", (event) => {
        if (startX === null) return;
        const distance = event.changedTouches[0].clientX - startX;
        startX = null;
        if (Math.abs(distance) > 50) show(index + (distance < 0 ? 1 : -1));
    });
}
