/**
 * footer.js
 * Footer link groups (Services, Service areas, Company) open and close on phones, starting closed. From 768px they
 * are columns and stay open. The groups are <details> that start open, so without this script every link shows.
 * Loaded by interaction.js. Safe when the footer is absent.
 */

const wide = matchMedia("(min-width: 768px)");

export function init() {
    const groups = document.querySelectorAll(".footer__group");
    if (!groups.length) return;

    const fit = () => groups.forEach((group) => (group.open = wide.matches));
    fit();
    wide.addEventListener("change", fit);
    // Columns can't be closed.
    groups.forEach((group) =>
        group.querySelector("summary")?.addEventListener("click", (event) => {
            if (wide.matches) event.preventDefault();
        }),
    );
}
