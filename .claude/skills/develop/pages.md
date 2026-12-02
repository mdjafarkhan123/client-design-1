# Pages and Layout

Read when you add a page, or change a page's Layout props or stylesheets. Listed in [SKILL.md](SKILL.md).

- Preserve the organization of `src/layout/Layout.astro`: frontmatter imports and data, head metadata, inline
  critical CSS, Header/main/Footer, deferred styles, fallbacks, and the script entry point.
- Pass page-specific SEO data through the existing Layout props.
- Keep each page's `<Fragment slot="bottom-style">` at the bottom inside `<Layout>`. Follow the existing
  stylesheet URL imports, deferred links, and matching `<noscript>` fallbacks.
- Build every section as [SKILL.md](SKILL.md) § Section structure says.

After changing Layout, run both builds ([checks.md](checks.md)).
