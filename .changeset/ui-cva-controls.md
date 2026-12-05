---
'@soujvnunes/ui': minor
---

The `./styles.css` export is gone: a product imports `@soujvnunes/ui/theme.css` alone, after Tailwind, and the theme names the package modules to Tailwind with its own `@source` line. The package asks for React 19.3 as its peer.

The Icon sizes itself with classes: `size` takes any unit from 4 to 96 in steps of 4 (24 by default) or `control`, the icon box of the Button size around it, and a size class passed as `className` replaces it. The named sizes `xs`, `sm`, `md`, `lg` and `xl` and the `--icon-<size>-size` variables are gone, and the root no longer carries `data-size`: a product passes the unit instead (12 for `xs`, 16 for `sm`, 24 for `md`, 40 for `lg`, 64 for `xl`), or a size class as `className`. Its stroke keeps its width at every size, and `ref` is a plain prop. The theme also maps every skeleton colour variable from the colour aliases, and adds the `button-size-sm`, `button-size-md` and `button-size-lg` utilities, which derive the Button structure from `--button-base` and read the radius a parent published, and the `field-parent`, `button-group-parent`, `bar-parent` and `card-parent` utilities, which publish one.
