/**
 * work.js
 * Homepage Our work (index.astro): the before/after slider follows its range input, and a job video opens in
 * the page's player instead of on its own. Without this module the slider rests at the middle and the video
 * link opens the file. Loaded by interaction.js when the section nears the screen. Safe when it is absent.
 */

export function init() {
    document.querySelectorAll(".work__compare").forEach(setUpCompare);
    document.querySelectorAll(".work__videos").forEach(setUpPlayer);
}

// Also used by projects.js (the work page's cards, featured job and viewer).
export function setUpCompare(compare) {
    const range = compare.querySelector(".work__range");
    if (!range) return;

    const show = () => compare.style.setProperty("--position", `${range.value}%`);
    range.addEventListener("input", show);
    range.hidden = false;
    show();
}

function setUpPlayer(videos) {
    const dialog = videos.querySelector(".work__player");
    const player = dialog?.querySelector("video");
    if (!dialog || !player || typeof dialog.showModal !== "function") return;

    const close = () => dialog.close();
    dialog.querySelector(".work__close")?.addEventListener("click", close);
    // A click on the backdrop (the dialog itself, outside the video) closes it.
    dialog.addEventListener("click", (event) => event.target === dialog && close());
    dialog.addEventListener("close", () => {
        player.pause();
        player.removeAttribute("src");
        player.load();
    });

    videos.querySelectorAll("[data-video]").forEach((link) =>
        link.addEventListener("click", (event) => {
            event.preventDefault();
            player.src = link.href;
            dialog.showModal();
            player.play().catch(() => {});
        }),
    );
}
