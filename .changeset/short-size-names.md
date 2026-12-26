---
'@soujvnunes/ui': patch
---

An `Icon` with no `size` sizes itself: as a direct child or a slot of a `Structure` it takes the icon box of that Structure, 12, 20 or 32 at `sm`, `md` and `lg`, and anywhere else it is as tall as one line of the text it sits in. A `size` it is given wins inside a Structure too.
