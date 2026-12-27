---
'@soujvnunes/ui': minor
---

A `Palette` takes `stateful`, which names one attribute and the variant it paints for each value of it, such as `{ data: { state: { on: 'filled', off: 'flattened' } } }` or `{ aria: { checked: { true: 'filled', false: 'flattened' } } }`.

- `data-state` takes `true`, `active`, `on`, `open` and `checked`, and their opposites `false`, `inactive`, `off`, `closed` and `unchecked`.
- `aria-selected`, `aria-pressed`, `aria-current`, `aria-checked` and `aria-expanded` take `true` and `false`. The key `false` also matches an element that does not carry the attribute, and the key `true` of `aria-current` matches every value but `false`, such as `page`.
- A value the object does not name paints nothing, and the types refuse `variant` beside `stateful`.

An `outlined` Palette measures what the other variants measure: its line is an inset ring of 1 in place of a border, and an outline inside the edge in forced colours.
