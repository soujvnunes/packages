---
'@soujvnunes/ui': minor
---

The radius of a `Structure` keeps one proportion to its padding at every size. `md` draws `--structure-radius-base`, and `sm` and `lg` draw it times their own padding over the padding of `md`, to the nearest pixel. The default theme draws 12, 20 and 32 in the `square` and `wide` shapes, and a radius base of `1rem` draws 10, 16 and 26.

- `--structure-radius-by-size` is 1. Set it to 0 and every size takes the radius of `md`.
- Set `--structure-radius-base` to `calc(infinity * 1px)` for circles and pills at every size, whatever the height base.
- A radius set for one size, such as `--structure-lg-radius`, wins over the proportion, and the one of `md` moves `sm` and `lg` with it.
