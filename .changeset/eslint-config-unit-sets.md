---
'@soujvnunes/eslint-config': minor
---

The design class rules now hold every number to one of three unit sets. Spacing utilities take 0 and 4 to 96 in steps of 4, sizing utilities also take the layout units (84, 116, 136, 188, 220, 304, 356, 488, 576, 792, 932, 1280), `max-w-488` and `max-w-1280` pass while a named cap such as `max-w-xl` is still refused, and a width from a column count (`col-span-8`, `grid-cols-12`) or a fraction (`w-1/2`) is refused. A repository on the earlier scale (0, 4, 8, 12, 16, 24, 40, 64, 104 and 168, with every `max-w-*` refused) meets new refusals when it upgrades, and adopts the sets in the same change.
