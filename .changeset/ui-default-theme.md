---
'@soujvnunes/ui': minor
---

The package ships its default theme as `@soujvnunes/ui/theme.css`. A product imports it after Tailwind, sets one base colour per role (`--palette-main`, `--palette-accent`, `--palette-success`, `--palette-warning`, `--palette-error`) and the Button's base height (`--button-base`), and CSS derives the tones, the colour aliases for both colour schemes, the spacing base, the breakpoint, the radius steps and the type variants. `themeContrast` measures, from the text of a theme stylesheet, each role's text on the page and on a surface in both schemes and its `-on` colour on its base, so a product checks its own bases against 4.5 to 1. The package now declares its CSS files as its only side effects.
