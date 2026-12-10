---
'@soujvnunes/ui': minor
---

Add the `Button`, the `Input` and the `Badge`, written in Tailwind classes alone on the default theme. The `Button` takes `size` (`sm`, `md`, `lg`), `kind` (`text`, `icon`, `card`, `fullWidth`), `tone`, `startItem`, `endItem`, `asChild`, `stateful` and `interactive`. Its size applies the theme's `button-size-<size>` utility, so its height, padding, gap, icon box and radius derive from `--button-base`, and a toned `Button` paints from the `--button-<tone>-*` variables the theme maps. An empty item side holds an invisible twin of the other item, so the label stays centred. The `Input` is the `Button` around a `label` that holds the `input`, in the `md` and `lg` sizes, and answers focus and a disabled input, a disabling `fieldset` included, on its root. The `Badge` is the `sm` `Button` around a `span` that takes no pointer events and paints from the `--badge-*` variables. No component ships a stylesheet, and `ref` is a plain prop.
