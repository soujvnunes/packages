---
'@soujvnunes/ui': minor
---

The `./styles.css` export is gone: a product imports `@soujvnunes/ui/theme.css` alone, after Tailwind, and the theme names the package modules to Tailwind with its own `@source` line. The package asks for React 19.3 as its peer.

The Icon sizes itself with classes, and a size class passed as `className` replaces them. Each `size` is the line height of the type variants that share it: `xs` 16, `sm` 20, `md` 24, `lg` 40 and `xl` 64, the last three growing to 36, 56 and 88 at the breakpoint, where `xs` was 12 and `sm` 16. An Icon with no `size` was 24 and now takes the icon box of the Structure it sits in, or one line of the text around it. The `--icon-<size>-size` variables are gone, and the root no longer carries `data-size`. Its stroke keeps its width at every size, and `ref` is a plain prop.
