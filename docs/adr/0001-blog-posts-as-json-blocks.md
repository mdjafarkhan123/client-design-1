# Blog posts are JSON files of blocks

**Status:** accepted 2026-12-02 (Jafar chose JSON blocks over Markdown)

## Context

Blog posts are the site's only long text with designed boxes inside it: a short-answer box, photo pairs with
captions, a comparison table, side-by-side checklists and a tip box (`design.pen` "Blog post — … v1"). UCRM's
CMS will edit the posts later and wants structured content, not HTML (`docs/plans/contractor-site/cms-needs.md`
§ 1–2). The other choice was Markdown with marked boxes (`:::tip`), easier to type but one more conversion for
the CMS.

## Decision

Each post is one file, `trades/<trade>/posts/<slug>.json`: its details (title, category, author, dates, photo,
summary) and `blocks`, a list of typed blocks the post page draws in the site's design. The block types and
their fields are listed in `trades/plumbing/data/posts.js`. Text inside a block is plain, with two marks only:
`**bold**` and `[words](/link/)` (`src/data/richtext.js`).

The writer never adds the contents list, read time, call box, author box or related guides: the page makes them.

## Consequences

- A new block type needs code in `src/pages/blog/[slug].astro` and styles; unknown types fail the build.
- The CMS can store and edit the same JSON; the site reads it unchanged.
- Hand-writing a post means writing JSON; `posts.js` documents the shape with an example.
