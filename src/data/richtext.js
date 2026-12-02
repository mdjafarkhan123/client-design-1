/**
 * richtext.js
 * Turns a blog post's text (posts/<slug>.json) into safe HTML: everything is escaped, then **bold** becomes
 * <strong> and [words](/link/) a link. Links to other sites open as normal links with rel="noopener"; only
 * site paths, http(s), tel: and mailto: addresses are kept, anything else stays plain text.
 */

const escape = (text) =>
    text.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

const safeHref = (href) => /^(\/(?!\/)|https?:\/\/|tel:|mailto:|#)/.test(href);

export function inline(text = "") {
    return escape(text)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, words, href) => {
            if (!safeHref(href)) return words;
            const outside = /^https?:\/\//.test(href);
            return `<a href="${href}"${outside ? ' rel="noopener"' : ""}>${words}</a>`;
        });
}

// The plain words, for read times and structured data.
export const plain = (text = "") => text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
