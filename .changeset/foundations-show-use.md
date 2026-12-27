---
'@soujvnunes/ui': minor
---

The colours of the theme are the five roles with their alpha steps, and the backdrop. `--color-neutral` with its five steps and `--color-surface` are gone, so classes such as `text-neutral`, `border-neutral-60` and `bg-surface` compile to nothing. A `Palette` paints what they named, from the role a product gives it:

- The ground and the running text are one `layered` Palette around the page, as in `<Palette asChild color="main" variant="layered"><body>...</body></Palette>`, and everything inside inherits the text.
- A panel is an `elevated` Palette in the role that suits it.
- A coloured line of text is a `flattened` Palette, and a line or a faint fill of your own takes a step of a role, such as `border-main-60` or `bg-main-10`.
