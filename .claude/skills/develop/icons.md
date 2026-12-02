# SVG icons

Read when you add or use an icon. Listed in [SKILL.md](SKILL.md).

- Store icon symbols in the two existing sprites:
    - `public/abovethefold.svg`: icons used above the fold.
    - `public/sprite.svg`: all remaining icons.
- Render icons through `src/components/Svg.astro`, conventionally imported as `Icon`. Match `name` to the symbol
  ID and select the sprite with `src="abovethefold"` or `src="sprite"`.
- Extend these sprites for new icons. Do not add third-party icon libraries or separate icon SVG files.
- Hide decorative icons from assistive technology; give icon-only controls an accessible label.
