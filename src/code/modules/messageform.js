/**
 * messageform.js
 * The contact page's message form: photos can be dropped on the drop zone as well as picked, each chosen file is
 * listed with a remove button, picking again adds to the files instead of replacing them, and the 5-file, 20 MB
 * limits are checked before the form sends. Without this script the file field works as the browser's own picker.
 * Loaded by interaction.js when the form nears the screen. Safe when the form is absent.
 */

const sizeLabel = (bytes) =>
    bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export function init() {
    const form = document.querySelector(".message-form");
    const input = form?.querySelector(".message-form__file");
    const drop = form?.querySelector(".message-form__drop");
    const list = form?.querySelector(".message-form__files");
    const note = form?.querySelector(".message-form__note");
    // Setting a file field's files needs DataTransfer; without it the browser's picker keeps working alone.
    if (!input || !drop || !list || !note || typeof DataTransfer === "undefined") return;

    const max = Number(input.dataset.max);
    const maxBytes = Number(input.dataset.maxBytes);
    const accepted = input.accept.split(",").map((type) => type.trim().toLowerCase());
    let files = [];
    const previews = [];

    const isAccepted = (file) => {
        const name = file.name.toLowerCase();
        return accepted.some((type) => (type.startsWith(".") ? name.endsWith(type) : file.type === type));
    };

    const render = () => {
        const transfer = new DataTransfer();
        files.forEach((file) => transfer.items.add(file));
        input.files = transfer.files;

        previews.splice(0).forEach((url) => URL.revokeObjectURL(url));
        list.replaceChildren(
            ...files.map((file, index) => {
                const item = document.createElement("li");
                item.className = "message-form__file-item";

                let thumb;
                if (file.type.startsWith("image/") && !/hei[cf]/.test(file.type)) {
                    thumb = document.createElement("img");
                    thumb.src = URL.createObjectURL(file);
                    previews.push(thumb.src);
                    thumb.alt = "";
                    thumb.width = 30;
                    thumb.height = 30;
                } else {
                    thumb = document.createElement("span");
                    thumb.setAttribute("aria-hidden", "true");
                    thumb.innerHTML = `<svg class="icon" width="16" height="16" aria-hidden="true" focusable="false"><use href="/abovethefold.svg#file-text"></use></svg>`;
                }
                thumb.classList.add("message-form__thumb");

                const name = document.createElement("span");
                name.className = "message-form__file-name";
                name.textContent = file.name;

                const size = document.createElement("span");
                size.className = "message-form__file-size";
                size.textContent = sizeLabel(file.size);

                const remove = document.createElement("button");
                remove.type = "button";
                remove.className = "message-form__remove";
                remove.setAttribute("aria-label", input.dataset.remove.replace("{name}", file.name));
                remove.innerHTML = `<svg class="icon" width="16" height="16" aria-hidden="true" focusable="false"><use href="/abovethefold.svg#x"></use></svg>`;
                remove.addEventListener("click", () => {
                    files.splice(index, 1);
                    render();
                    // Keep focus in the list, or return it to the picker when the list is empty.
                    (list.querySelectorAll(".message-form__remove")[Math.min(index, files.length - 1)] || input).focus();
                });

                item.append(thumb, name, size, remove);
                return item;
            }),
        );
        list.hidden = files.length === 0;

        const tooBig = files.reduce((total, file) => total + file.size, 0) > maxBytes;
        input.setCustomValidity(tooBig ? input.dataset.tooBig : "");
        if (tooBig) note.textContent = input.dataset.tooBig;
    };

    const add = (picked) => {
        note.textContent = "";
        const fresh = [...picked].filter(
            (file) => isAccepted(file) && !files.some((kept) => kept.name === file.name && kept.size === file.size),
        );
        files = [...files, ...fresh];
        if (files.length > max) {
            files = files.slice(0, max);
            note.textContent = input.dataset.tooMany;
        }
        render();
    };

    // Picking again adds to the list: the browser would otherwise replace the files already chosen.
    input.addEventListener("change", () => {
        const picked = [...input.files];
        if (picked.length === files.length && picked.every((file, index) => file === files[index])) return;
        add(picked);
    });

    ["dragenter", "dragover"].forEach((type) =>
        drop.addEventListener(type, (event) => {
            event.preventDefault();
            drop.classList.add("message-form__drop--over");
        }),
    );
    ["dragleave", "dragend"].forEach((type) =>
        drop.addEventListener(type, () => drop.classList.remove("message-form__drop--over")),
    );
    drop.addEventListener("drop", (event) => {
        event.preventDefault();
        drop.classList.remove("message-form__drop--over");
        if (event.dataTransfer?.files.length) add(event.dataTransfer.files);
    });
}
