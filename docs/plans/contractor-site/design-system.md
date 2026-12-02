# Contractor site — design system

Part of [the plan](plan.md); read its core first. Agreed with Jafar on 2026-11-30.

The design uses the tokens in `src/styles/critical.css`, nothing in between (Jafar, 2026-11-30). `design.pen` holds the
same names as variables, with a desktop (1440) and a mobile (390) value for each fluid token, and a reference frame
"Design system — tokens". Rules:

- Section padding top and bottom `--space-fluid-2xl` (120 / 72); side padding `--gutter` (100 / 16).
- Section heading to content `--space-fluid-lg` (48 / 32); two-column gaps `--space-fluid-xl` (72 / 36).
- H1 `--fs-fluid-lg` (64 / 38) with `--fs-accent-lg` (72 / 42) for the italic word; H2 `--fs-fluid-ml` (56 / 34) with
  `--fs-accent-ml`. The H1 is larger than every H2 at every width (Jafar, 2026-11-30).
- Inside components, only the fixed `--space-*`, `--fs-*` and `--round-*` steps.
- New tokens: `--fs-2xsm` (1.3rem) and `--fs-3xsm` (1.2rem). Changed values: `--round-xl` stays 30px; the colour
  tokens take the teal palette from `design.pen`.
- `--color-background` is `#EFF6F2`, a light green-white (Jafar, 2026-11-30).
- `--color-accent` is `#C2410C` (white text 5.2:1) and marks emergencies only: the emergency card, the live dot, the
  Emergency option in the form. Nothing else uses it (Jafar, 2026-11-30).
- Ratings and reviews show the platform's logo, not its name: the Google "G" on each review card (cards show no date), the review count, the overall Google rating in the green band (not a service's own rating) and the final call to action. On dark backgrounds the logo sits in a small white circle (Jafar, 2026-12-01).
