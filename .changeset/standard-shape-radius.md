---
'@soujvnunes/ui': patch
---

The `standard` shape of the `Structure` draws a radius of its own, 11, 16 and 21 at `sm`, `md` and `lg`. At `md` it is three quarters of the radius base, rounded up to a multiple of 4, and `sm` and `lg` keep the share of the padding of the shape that `md` has. A product sets it with `--structure-<size>-standard-radius`. A child of a `standard` Structure takes 3 inside an `sm` one, 4 inside an `md` one and 5 inside an `lg` one.
