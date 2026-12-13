/**
 * posts.js (plumbing trade)
 * Blog posts. Each post is one file, posts/<slug>.json (docs/adr/0001-blog-posts-as-json-blocks.md); its photo is
 * images/blog/<slug>.jpg. The homepage "Tips & guides" shows the three newest; /blog/ lists them all and each has
 * its page at /blog/<slug>/. Every post is a placeholder until the client approves its text.
 *
 * A post file:
 *   title     the h1 and card title; `accent` is its last words, shown in the accent font in the page hero
 *   crumb     a short name for the breadcrumbs ("Tank or tankless")
 *   lead      one line under the h1; `excerpt` the longer summary on the blog list and in search results
 *   category  one of the categories in blog.js; `author` an author id in blog.js
 *   date, updated  YYYY-MM-DD; `alt` describes the photo
 *   ask       optional { title, text } for the desktop box under the contents ("Not sure which fits?")
 *   blocks    the text, in order. Types:
 *     { type: "intro", text }                   the larger first paragraph
 *     { type: "answer", text }                  the short-answer box (in the contents as "The short answer")
 *     { type: "h2", text, short }               a heading; `short` is its name in the contents list
 *     { type: "p", text }                       a paragraph
 *     { type: "list", items: [text] }           a bulleted list
 *     { type: "photos", items: [{ photo, alt, caption }] }   two photos side by side; `photo` as photo() names it
 *     { type: "table", columns: [a, b], rows: [{ label, values: [a, b] }], note }   a comparison table
 *     { type: "checklists", lists: [{ title, items: [text] }] }   two lists of ticks side by side
 *     { type: "tip", text }                     the plumber's tip box
 *   Text may hold **bold** and [words](/link/), nothing else.
 *
 * The page adds the contents list, read time, the call box (before the third heading), the author box and the
 * related guides itself.
 */

const files = import.meta.glob("../posts/*.json", { eager: true, import: "default" });

// Words a minute for "6 min read".
const wordsPerMinute = 200;

const textOf = (block) =>
    [block.text, block.note, ...(block.items ?? []).map((item) => item.caption ?? item), ...(block.lists ?? []).flatMap((list) => [list.title, ...list.items]), ...(block.rows ?? []).flatMap((row) => [row.label, ...row.values])]
        .filter((value) => typeof value === "string")
        .join(" ");

// Every post, newest first, with its slug (from the file name) and reading time.
export const posts = Object.entries(files)
    .map(([file, post]) => {
        const words = post.blocks.map(textOf).join(" ").split(/\s+/).filter(Boolean).length;
        return { ...post, slug: file.split("/").pop().replace(/\.json$/, ""), minutes: Math.max(1, Math.round(words / wordsPerMinute)) };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
