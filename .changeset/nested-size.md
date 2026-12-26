---
'@soujvnunes/ui': minor
---

A `Structure` with a `shape` and no `size` takes the size one step below the `Structure` around it, `md` in an `lg` one and `sm` in an `md` one, with the height, padding, gap, icon box and radius of that size. It works for a direct child and for a slot, the step holds down a chain of them, and a `size` it is given wins. Inside an `sm` one, under a plain element or with no `Structure` around it, one with no `size` draws no height, padding, gap or radius, as before.
