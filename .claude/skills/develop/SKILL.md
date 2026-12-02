---
name: develop
description: How to build this Astro site in code - the section structure, components, trade content, SCSS and critical CSS, tokens, scripts, icons, SEO and the checks to run before you finish. Use it whenever you write, change, fix or review anything in src/, trades/ or public/ (a page, section, component, style, script, icon, text or photo), when you turn a Pencil design into code, and when you change how the site builds, even for a small fix. Not for designing in Pencil; for that, use the design skill.
---

# Develop the site

How to write the site's code. Preserve the existing structure when adding or changing features. Prefer explicit,
maintainable code.

## Before you change code

- Read the files you will change and their existing callers or imports.
- For page or layout work, read `src/layout/Layout.astro`, `src/pages/index.astro` and `src/pages/404.astro`.
- For content work, read `TRADES.md` and the trade folder's data files you will change.
- For UI work, inspect `src/components` for reusable components before writing new markup.
- Read the topic files for the kind of change you are making (table below).

## Topic files

| File                               | What it covers                                                       | Read when                                                         |
| ---------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| [content.md](content.md)           | trade folders; where text, photos and videos go; data files; links   | you add or change any text, photo, video or link, or add a trade  |
| [styles.md](styles.md)             | tokens, BEM, where SCSS and critical CSS go, screen sizes            | you write or change any CSS or SCSS                               |
| [pages.md](pages.md)               | Layout, page SEO data, the page's stylesheets                        | you add a page, or change a page's Layout props or stylesheets    |
| [interactions.md](interactions.md) | JavaScript modules, GSAP, Splide, when modules load                  | you add or change anything that runs in the browser               |
| [icons.md](icons.md)               | the two SVG sprites and the Icon component                           | you add or use an icon                                            |
| [checks.md](checks.md)             | builds, the section check, page checks, looking at pages             | always, before you say you are done                               |

## Section structure

Every section on every page is built the same way: **the `<section>` has one container, and that container holds
all of the section's content.** Headings, text, buttons, cards, forms, sliders and slider arrows all go inside it.
The container sets the page's maximum width and side padding, so everything inside it lines up with the other
sections.

```astro
<section id="services" class="services" aria-labelledby="services-heading">
    <div class="services__wrapper container">
        <!-- The h2 can sit here, or inside any div below, wherever the design needs it. -->
        <h2 id="services-heading">{services.title}</h2>
        <!-- All other content of the section -->
    </div>
</section>
```

**Only two kinds of things may sit next to the container, directly inside `<section>`.** Both are as wide as the
whole section, and the container's maximum width would cut them short:

1. **A background:** a photo, video or shade that sits behind the container. A shade can also be the section's
   `::before` or `::after`, with no extra element.
2. **A full-width strip:** something that runs edge to edge across the whole section, such as the band of key
   facts at the foot of a hero, or a strip of languages.

```astro
<section id="hero" class="hero" aria-labelledby="hero-heading">
    <Image class="hero__image" ... />          <!-- background: allowed -->
    <div class="hero__wrapper container">      <!-- the one container: all the content -->
        <h1 id="hero-heading" class="hero__title">{hero.title}</h1>
        <!-- text, buttons, form... -->
    </div>
    <div class="hero__band">...</div>          <!-- full-width strip: allowed -->
</section>
```

Everything else goes inside the container. The usual mistakes:

- **A second container in the same section**, for example slider arrows in their own `container` below a
  full-width slider. A section has exactly one container.
- **Content next to the container**, such as a heading, a button or a card placed straight inside `<section>`.
- **A "strip" that is not full width**, for example one that stops at the container's edges. That is content, so
  it goes inside the container.
- **Content taken out of the normal flow** with absolute positioning or overlapping grid cells. Build the content
  in normal flow, one thing after another; only backgrounds are placed behind it. When you stack a background in
  the section's grid, give it end lines too (`grid-area: 1 / 1 / 2 / 2`), or it stretches to the section's edge.

If the design puts content below a full-width strip, that content cannot go in the container without moving. Do
not add a second container: ask Jafar how he wants it.

**Check it.** After writing or changing a section, look at its direct children. You should see exactly one
container, and next to it only backgrounds and full-width strips. The section check in [checks.md](checks.md)
lists them for you.

Make section and heading IDs unique. Each `aria-labelledby` must reference the actual heading ID. Use an `h1` for
the page's primary heading and appropriate heading levels thereafter.

## Components

- Reuse existing components. Modify their props or behavior when necessary, preserving existing usages.
- Create a component only when it will be used in at least two places. Keep one-off sections in their page.
- **Ask the user before creating any new component**, unless they have already explicitly approved that
  component. Explain its purpose, intended reuse, and why existing components cannot cover it.
- Store components in `src/components`, following the existing `ComponentName.astro` file convention.

## When you finish

Read [checks.md](checks.md) and do every check that fits your change before you say you are done.
