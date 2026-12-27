---
'@soujvnunes/ui': minor
---

Add the `Typography`, a server component with eight variants of the type scale: `footnote`, `label`, `legend`, `body`, `title`, `heading`, `headline` and `display`. With no `variant` it takes the type of the `Structure` around it, and sets nothing outside one. Each variant maps to its `text-<variant>` class, which carries the size, the line height and the weight from the theme, and the `label` also sets its text in capitals. It paints no colour, takes no size at the `lg` switch (the three variants that change there change in the theme) and defaults to a `p`, while `asChild` puts its class and its `data-slot="typography"` on the child instead. `ref` is a plain prop.
