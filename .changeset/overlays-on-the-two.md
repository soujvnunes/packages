---
'@soujvnunes/ui': minor
---

The `Dialog`, the `Sheet` and the `Sidebar` take their paint from the `Palette` and their controls from the `Structure`, and set no colour of their own but the backdrop:

- `DialogContent`, `SheetContent` and `Sidebar` are an `elevated` Palette of `main`, with no border.
- The element passed as `close` is painted `elevated` and `responsive`, so it keeps the ground of the content over what scrolls under it and shows hover, press and focus with no class of its own. It carries `data-slot="dialog-close"`, unless the element names another.
- `SidebarMenuButton` and `SidebarTrigger` are a `flattened`, `responsive` Palette of `main` around their Structure. A menu button that carries `aria-current` takes the `filled` paint.
- `DialogDescription` and `SidebarGroupLabel` take the text of a `flattened` Palette of `main`.
