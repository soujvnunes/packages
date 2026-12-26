---
'@soujvnunes/ui': patch
---

The `standard` shape of the `Structure` draws a radius of its own, 12, 16 and 24 at `sm`, `md` and `lg`: three quarters of the radius of its size, rounded up to a multiple of 4. A product sets it with `--structure-<size>-standard-radius`. The `square` and `wide` shapes keep 12, 20 and 32, and a child of a `standard` Structure takes 4 inside an `md` one and 8 inside an `lg` one.
