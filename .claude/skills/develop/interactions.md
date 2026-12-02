# JavaScript and interactions

Read when you add or change anything that runs in the browser. Listed in [SKILL.md](SKILL.md).

- Keep browser interaction logic, including GSAP code, in modules under `src/code/modules`, following the existing
  `<modulename>.js` convention.
- Import and initialize modules through `src/code/interaction.js`. Preserve its immediate, deferred, and
  section-based loading patterns; choose the appropriate path for each interaction.
- Keep page-specific modules safe to load when their target elements are absent.
- Use JavaScript, GSAP, Splide, or other tools when needed for the requested behavior. Prefer existing dependencies
  and patterns.
