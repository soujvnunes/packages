---
'@soujvnunes/ui': minor
---

Add the `Palette` and the `Structure`, which stand beside the `Typography` as the three parts a product composes with `asChild`. No prop of the three has a default: an absent, `null` or `undefined` one sets no class, except the `size` of a `Structure` inside a sized one, which it takes from its parent.

- `Palette` paints. `color` is `main`, `accent`, `success`, `warning` or `error`, and `variant` is `layered`, `elevated`, `filled`, `outlined`, `tinted` or `flattened`, each with its tones for the dark and the light scheme. `responsive` turns on the hover, pressed, focus and disabled states, and `stateful` names the one attribute pair, such as `{ aria: { selected: true } }`, under which the element takes the `filled` paint.
- `Structure` shapes. `shape` is `square`, `wide` or `standard`, `size` is `sm`, `md` or `lg` (24, 40 and 64), and `align` places the content between `leftSlot` and `rightSlot`. A nested one takes its radius from the one around it.

A chip, an input and a bar are compositions of the three, and the Storybook shows each one.

The theme changes with them, so a product on 0.2.0 updates its entry and its markup:

- `--button-base` is now `--structure-height-base`, and the radius has a base of its own, `--structure-radius-base`.
- The `--palette-<role>-on` colours, the `data-tone` scopes that re-declared `neutral`, the `--color-<role>-text` aliases with their steps and `--color-background` are gone. A `Palette` names the role and the variant in their place.
- The theme declares a `light:` variant for `prefers-color-scheme: light`.
- `themeContrast` returns, for each role and scheme, the ratio of the `layered`, `elevated`, `filled` and `tinted` variants, in place of `page`, `surface` and `on`.
