---
'@soujvnunes/ui': minor
---

A `Typography` with no `variant` takes the type of the `Structure` it sits in: `footnote` in an `sm` one, `label` with its capitals in an `md` one and `legend` in an `lg` one, and the type of the size a `Structure` with no `size` took from its parent. It does so as a direct child, as an item of a slot and on the same element through `asChild`. A `variant` it is given wins, and outside a `Structure` it sets nothing. The `Structure` still sets no type, so a text with no `Typography` keeps what it had.
