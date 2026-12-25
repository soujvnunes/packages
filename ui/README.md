# @soujvnunes/ui

Unstyled React component skeletons: markup, props, accessibility and Tailwind classes that read CSS custom properties, with no colour of their own. A product themes them by mapping those properties to its own tokens, or takes the default theme the package ships.

## Install

```bash
pnpm add @soujvnunes/ui react
```

`react` is a peer dependency, at 19.3 or later. Every skeleton comes from the entry:

```tsx
import { Button, Card, CardDescription, CardTitle, Icon, Typography } from '@soujvnunes/ui'
```

## Theme

The package ships one stylesheet, `theme.css`. A product imports it right after Tailwind, in its CSS entry, and no other stylesheet is needed:

```css
@import 'tailwindcss';
@import '@soujvnunes/ui/theme.css';
```

The product then sets one base colour per role and the Button's base height, and CSS derives the rest:

```css
:root {
  --palette-main: #d4af37;
  --palette-accent: #14b8a6;
  --palette-success: #22c55e;
  --palette-warning: #f59e0b;
  --palette-error: #ef4444;
  --button-base: 2.5rem;
}
```

Each base gives three light and three dark tones, mixed in sRGB with white and black at `--palette-mix-<tone>`, and the colour aliases (`--color-<role>`, `--color-<role>-text`, `--color-surface`, `--color-background`, `--color-neutral`, `--color-backdrop`) read those tones. Dark is the default, and the light values apply under `prefers-color-scheme: light`. The theme also sets the one-pixel spacing base, the one breakpoint at 64rem, the radius steps from 4 to 48 and the eight type variants, three of which grow at the breakpoint. A `md` Button is `--button-base` high, and its `sm` and `lg` sizes are 0.6 and 1.6 times that, rounded down to a multiple of 4.

The rest, border and hover colours of a component, and the sizes of a Button, read one component variable each, named `--<component>-[<tone or size>-]<property>[--<state>]`, such as `--button-main-background-color--hover`. The theme maps each of them in a plain `:root` block, and a product overrides one the same way, never in `@theme`:

```css
:root {
  --button-main-background-color--hover: var(--color-main-40);
}
```

A component variable no theme maps leaves its declaration invalid, so the property falls back to its initial or inherited value: no fill for a background, and the text colour for a border, the ring around a Card and a ButtonGroup included. The disabled text, the disabled Input border, the pressed fill of a Button with no tone and the message of a refused Field read the colour aliases directly (`--color-neutral-60`, `--color-<role>-text-60`, `--color-neutral-40`, `--color-neutral-10`, `--color-error-text`), the Bar's structure derives from `--button-base` as the `lg` Button's does, and Field, ButtonGroup and Card use the theme's spacing and radius steps (the Field draws no frame: it spaces its label, its row and its message, and its row spaces the control and its items), so a product changes those through the palette and the theme, not through a component variable.

### Contrast

A role's text has to read at 4.5 to 1 on the page and on a surface in both schemes, and the text on a fill of its base (`--palette-<role>-on`) on that base. CSS cannot pick a tone, so the pick is a declaration: a role whose text fails moves the tone further out with its own fraction (`--palette-<role>-mix-dark: 45.45%`). `themeContrast` measures every ratio from the text of a stylesheet, so a product runs it in a test on the package theme followed by its own entry:

```ts
import { readFile } from 'node:fs/promises'
import { themeContrast } from '@soujvnunes/ui'

const theme = await readFile(new URL(import.meta.resolve('@soujvnunes/ui/theme.css')), 'utf8')
const entry = await readFile('app/globals.css', 'utf8')
const ratios = themeContrast(theme + entry)
```

`ratios.main.light.surface` is the main text on a surface in the light scheme, and `ratios.main.on` is the main `-on` colour on its base. It reads hex colours, `black`, `white` and an achromatic `oklch()`, and throws with the declaration's name on any other colour form.

## Components

Every root carries `data-slot="<name>"`, and `className` merges after the component's own classes, so a utility class passed there wins. `ref` is a plain prop. `cn` is the merger the skeletons share, and the entry exports it.

### Icon

An `svg` drawn from an `iconNode`, a list of `[element, attributes]` pairs. `size` is a multiple of 4 from 4 to 96, `24` by default, or `control`, which follows the icon box of the Structure around it. An icon with an `aria-label` or `aria-labelledby` is an image, and any other icon is hidden from assistive technology. With `asChild`, the single child is the `svg` and takes the class and the attributes.

```tsx
import { Icon, type IconNode } from '@soujvnunes/ui'

const CHECK: IconNode = [['path', { d: 'M20 6 9 17l-5-5', key: 'check' }]]

export const Done = () => <Icon iconNode={CHECK} size={16} aria-label="Done" />
```

### Button

A `button`. Its props are the native ones and:

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` (`BUTTON_SIZES`) | `md` |
| `kind` | `text`, `icon`, `card`, `fullWidth` (`BUTTON_KINDS`) | `text` |
| `tone` | `main`, `accent`, `success`, `warning`, `error` (`BUTTON_TONES`) | none, which paints no fill |
| `startItem`, `endItem` | any node, drawn before and after the label | none |
| `asChild` | render the child with the Button's class and attributes | `false` |
| `stateful` | paint the pressed look | `false` |
| `interactive` | a pointer, a focus ring and the hover look | `true` |

`text` is as wide as its label, `icon` is a square of the Button's height, `card` stacks its children from the start, and `fullWidth` fills its container. An item can be an `Icon` or any element, and on `text` and `fullWidth` an empty item side holds an invisible copy of the other item, so the label stays centred. A `fullWidth` Button pushes its items to the edges.

A Button with `interactive={false}` takes no pointer events and leaves the tab order (`tabindex="-1"`, also on a link or a button it wraps with `asChild`), and it drops the hover, focus and pressed looks. A Badge is that static form on a `span` with no `tabindex`, so it is not focusable at all.

`stateful` paints the pressed fill on an interactive Button while the element is `aria-pressed`, `aria-selected` or `data-state="active"`: the hover fill of its tone, or `--color-neutral-10` on a Button with no tone. On a Button with `interactive={false}` it paints nothing. The Button never sets those attributes: the caller does, or the library the Button wraps. With `asChild` the attributes of the child stay on it, so a `data-state` from a tab trigger or a toggle reaches the same element the class lands on, and the child's own `data-slot` replaces the Button's.

`type` is `button` on the native `button`, so a Button inside a form does not submit it until it sets `type="submit"`. With `asChild` the Button adds no default `type`: the `type` prop, when given, goes to the child, and a `type` the child sets itself wins.

The hover look of a Button and the hover border of an Input apply on hover-capable pointers alone, since Tailwind wraps its `hover:` variant in `@media (hover: hover)`, so a touch screen never shows them. The pressed look of `stateful` follows the attributes above and is not tied to hover.

```tsx
import { Badge, Button } from '@soujvnunes/ui'

export const PlaceBid = () => (
  <Button tone="main" size="lg" endItem={<Badge tone="main">14</Badge>}>
    Place a bid
  </Button>
)
```

### Input

A `label` around an `input`, built from the Button, so it takes the same `size` (`md` and `lg`, `INPUT_SIZES`), `kind` (`text` and `fullWidth`, `INPUT_KINDS`), `tone`, `startItem` and `endItem`. Every other prop goes to the `input`, except `stateful`, which the Input passes to the Button around its `label` and which paints nothing there, because a pressed attribute lands on the `input`. `className` is an object, `{ root, input }`. The root answers focus, hover and a disabled input, a disabling `fieldset` included, and inside a Field it takes its hover border while the pointer is anywhere over the Field. The `fullWidth` kind fills its container's width, and the `text` kind is as wide as its input, which takes the width of the browser's default text field.

```tsx
import { Input } from '@soujvnunes/ui'

export const Plate = () => <Input aria-label="Plate" kind="fullWidth" placeholder="ABC1D23" />
```

### Badge

A `span` in the `sm` Button, with `tone`, `startItem`, `endItem` and the native `span` props. It paints from the `--badge-*` variables.

```tsx
import { Badge } from '@soujvnunes/ui'

export const Status = () => <Badge tone="success">Open</Badge>
```

### Bar

A `div` that is the `lg` Button of the `fullWidth` kind with `interactive={false}`, as the Badge is the `sm` one, so its height (at least 64), inline padding (32) and gap (12) derive from `--button-base`. It is a row that starts at the inline start and wraps, draws square corners and a bottom border, and reads its text as written, with no uppercase. The root takes no pointer events and its direct children take them back, so a Button in it answers a click, hover and focus. Its direct children read the radius and the height of the `lg` Button, as the children of any `lg` Button do. Every `div` prop goes to the root, so a toolbar takes `role="toolbar"` and its `aria-label` on the Bar itself.

```tsx
import { Bar, Button } from '@soujvnunes/ui'

export const Actions = () => (
  <Bar role="toolbar" aria-label="Lot actions">
    <Button tone="main">Place a bid</Button>
    <Button>Watch</Button>
  </Bar>
)
```

### Field

A label, a row and a message around a control. The Field draws no frame (no fill, border, radius or padding of its own), so each control in its row keeps the radius of its own height. Its root is the `group/field` group: while the pointer is over any part of it, the label and the message included, an Input inside takes its hover border, on hover-capable pointers and while the input is enabled. `label` is required, `hint` is the help text, and `error` replaces the hint, is drawn in the error text colour and sets `data-invalid` on the root and `aria-invalid` in the control props. `startItem` and `endItem` sit on either side of the control. `children` is a function that receives the props that tie the control to the label and the message, `id`, `aria-describedby` and `aria-invalid`, to spread on it. The message sits in a polite live region.

```tsx
import { Field, Input } from '@soujvnunes/ui'

export const MaxBid = ({ error }: { error?: string }) => (
  <Field label="Max bid" hint="At least R$ 51.000" error={error}>
    {(control) => <Input {...control} name="bid" kind="fullWidth" inputMode="numeric" />}
  </Field>
)
```

### ButtonGroup

A `div` with `role="group"` that joins the Buttons inside it into one capsule. `orientation` is `horizontal` or `vertical` (`BUTTON_GROUP_ORIENTATIONS`), `horizontal` by default. With `asChild` the child takes the class and no role.

```tsx
import { Button, ButtonGroup } from '@soujvnunes/ui'

export const Range = () => (
  <ButtonGroup>
    <Button>Day</Button>
    <Button>Week</Button>
  </ButtonGroup>
)
```

### Card

An `article` named by its `CardTitle` and described by its `CardDescription`, which it wires with `aria-labelledby` and `aria-describedby`. A Card without one of them logs an error in development. `CardTitle` renders an `h2` and `CardDescription` a `p`. Each takes a function as `children` to render another element, and the function receives the props to spread on it.

```tsx
import { Button, Card, CardDescription, CardTitle } from '@soujvnunes/ui'

export const Lot = () => (
  <Card>
    <CardTitle className="text-title">Lot 12, Fusca 1973</CardTitle>
    <CardDescription className="text-body">Open until 20h, with 14 bids so far.</CardDescription>
    <Button tone="main">Place a bid</Button>
  </Card>
)

export const UpcomingLot = () => (
  <Card>
    {(props) => (
      <section {...props}>
        <CardTitle>{(title) => <h3 {...title}>Lot 13, Opala 1979</h3>}</CardTitle>
        <CardDescription>Opens tomorrow at 9h.</CardDescription>
      </section>
    )}
  </Card>
)
```

### Typography

A `p` that sets the type styles of its `variant`: `footnote`, `label`, `legend`, `body`, `title`, `heading`, `headline` or `display` (`TYPOGRAPHY_VARIANTS`). With no `variant` it sets no class, so the text keeps the type of the element around it. It paints no colour, and `label` sets its text in capitals. With `asChild` the child takes the class.

```tsx
import { Typography } from '@soujvnunes/ui'

export const Title = () => (
  <Typography variant="heading" asChild>
    <h1>Classic cars closing this week</h1>
  </Typography>
)
```

### Palette

A `div` that paints. `color` names a role, `main`, `accent`, `success`, `warning` or `error` (`PALETTE_COLORS`), and `variant` says where the role paints (`PALETTE_VARIANTS`). Each cell below is a tone of the role, in the light scheme first and in the dark scheme second:

| `variant`   | Background        | Text              | Border           |
| ----------- | ----------------- | ----------------- | ---------------- |
| `layered`   | lightest, darkest | darkest, lightest | none             |
| `elevated`  | white, darker     | darkest, lightest | none             |
| `filled`    | light, dark       | darkest, lightest | none             |
| `tinted`    | lighter, darker   | darker, lighter   | none             |
| `flattened` | none              | dark, light       | none             |
| `outlined`  | none              | dark, light       | the base in both |

No prop has a default, and an absent, `null` or `undefined` one sets no class, so a Palette paints once it has both a `color` and a `variant`. With `asChild` the child takes the paint, so the page itself is a Palette:

```tsx
import { Palette } from '@soujvnunes/ui'

export const Page = ({ children }: { children: React.ReactNode }) => (
  <Palette asChild color="main" variant="layered">
    <body>{children}</body>
  </Palette>
)
```

`responsive` turns on the pointer and focus states. Each one lays an alpha step of the role over the variant's own paint: 10 on hover and 20 while pressed. A focused element takes an outline at 60, and a disabled one, `disabled` or `aria-disabled`, dims to 40 and takes no pointer. The hover step applies on hover-capable pointers alone, since Tailwind wraps its `hover:` variant in `@media (hover: hover)`.

`stateful` names one attribute pair the element answers to, `{ data: { state: true } }` for `data-state="true"` or `{ aria: { selected: true } }` for `aria-selected="true"`. The list is closed: `data-state` with `true`, `active`, `on`, `open` or `checked`, and `aria-selected`, `aria-pressed`, `aria-current`, `aria-checked` and `aria-expanded`. While the element carries the pair, it takes the `filled` paint of its colour in place of the variant's, and the steps of `responsive` still lie over it. `aria-current` answers to every value but `false`, such as `page`. The Palette never sets the attribute: the caller does, or the library around it.

```tsx
import { Palette } from '@soujvnunes/ui'

export const Watch = ({ watching }: { watching: boolean }) => (
  <Palette asChild color="accent" variant="outlined" responsive stateful={{ aria: { pressed: true } }}>
    <button type="button" aria-pressed={watching}>
      Watch
    </button>
  </Palette>
)
```

A class of your own on the same element replaces the dark value of the paint, and the light value sits under the theme's `light:` variant (`prefers-color-scheme: light`), so an override writes both: `className="bg-surface light:bg-surface"`.

### Structure

A `button` that shapes. Its props are the native ones and:

| Prop | Values | What it sets |
| --- | --- | --- |
| `shape` | `square`, `wide`, `standard` (`STRUCTURE_SHAPES`) | a width equal to the height, an inline padding of half the height, or a padding on both axes with a height that hugs the content |
| `size` | `small`, `medium`, `large` (`STRUCTURE_SIZES`) | 24, 40 or 64, and the padding, the gap, the icon box and the radius that follow |
| `align` | `left`, `center`, `right` (`STRUCTURE_ALIGNS`) | the place of the content between the slots, `left` when absent |
| `leftSlot`, `rightSlot` | any node | an item at each side of the content |
| `asChild` | `true` | the class, the attributes and the slots go to the child |

No prop has a default: an absent, `null` or `undefined` one sets no class, and a size needs a shape to draw. A `square` centres its one item until an `align` moves it. A Structure sets no width, so a product adds `w-full` where it wants one, and it paints no colour, sets no type and draws no focus: the Palette and the Typography do.

A slot sits inside the padding, at the edge of its side. In the `wide` shape an empty slot keeps an invisible copy of the other one, so the content stays where `align` puts it. In the `standard` shape the two slots share a row above the content. An `Icon` at the `control` size takes the icon box of the Structure around it, 12, 20 or 32.

The parts compose in any order, and the slots always land in the innermost element. An input is the `medium` Structure around a `label`:

```tsx
import { Icon, Palette, Structure, type IconNode } from '@soujvnunes/ui'

const SEARCH: IconNode = [
  ['path', { d: 'M20 20l-4-4M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0', key: 'lens' }],
]

export const Search = () => (
  <Structure asChild shape="wide" size="medium" leftSlot={<Icon iconNode={SEARCH} size="control" />}>
    <Palette asChild responsive color="main" variant="outlined">
      <label className="w-full cursor-text has-[:disabled]:opacity-40 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-main-60">
        <input aria-label="Search the lots" className="w-full text-body outline-none" />
      </label>
    </Palette>
  </Structure>
)
```

A `label` never matches `:focus-visible` or `:disabled`, so an input reads both from the control inside it, as above. A chip is the `small` Structure around a `span`, and a bar the `large` one around a `div`.

A Structure hands its radius down to its direct children, so an inner corner follows the outer one: a `medium` Structure inside a `large` one takes 20, a `small` one inside a `medium` one takes 12, and a child of a `standard` one takes its radius minus its padding.

### Dialog and Sheet

Built on `@radix-ui/react-dialog`, a dependency of the package. The parts are `Dialog`, `DialogContent`, `SheetContent`, `DialogTitle`, `DialogDescription` and `DialogClose`. `Dialog` is the one root of both overlays. It is always open and takes no `open`, `defaultOpen` or `modal` prop, only `onOpenChange` and `children`, so a product opens an overlay by rendering it and closes it by leaving the route. `DialogContent` is a centred dialog and `SheetContent` is a side panel, and both draw their own backdrop.

```tsx
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@soujvnunes/ui'

export const Confirm = ({ onOpenChange }: { onOpenChange: (open: boolean) => void }) => (
  <Dialog onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogTitle>Place this bid?</DialogTitle>
      <DialogDescription>R$ 51.000 on lot 12, Fusca 1973.</DialogDescription>
    </DialogContent>
  </Dialog>
)
```

Escape, a press on the backdrop and the close control all call `onOpenChange` with `false`. A root with no `onOpenChange` ignores Escape and the backdrop, so every overlay is rendered through a root that has one. An app turns that call into a navigation, in a client component of its own. For the Next.js App Router, `close-leaf.tsx` closes with `router.push(closeHref)` when a `closeHref` is given, and with `router.back()` otherwise. A ref makes the close happen once, since the root stays open until the route unmounts, and the effect on `usePathname()` clears it when the path changes:

```tsx
'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Dialog } from '@soujvnunes/ui/Dialog'

export const CloseLeaf = ({
  closeHref,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, 'onOpenChange'> & { closeHref?: string }) => {
  const router = useRouter()
  const pathname = usePathname()
  const closed = useRef(false)

  useEffect(() => {
    closed.current = false
    return () => {
      closed.current = false
    }
  }, [pathname])

  return (
    <Dialog
      onOpenChange={(open) => {
        if (open || closed.current) return
        closed.current = true
        if (closeHref) router.push(closeHref)
        else router.back()
      }}
      {...props}
    />
  )
}
```

It imports `Dialog` by its own path, so the client file pulls in one module. A page then renders `<CloseLeaf closeHref="/lots"><DialogContent>...</DialogContent></CloseLeaf>` from a server component.

`DialogContent` and `SheetContent` take `close`, one element drawn on a row of its own above the children and kept in view while the content scrolls. It becomes the Radix close part itself, so it is a button, or a component that passes the props and the ref it receives on to one, and it carries its own label and icon, since the package holds neither:

```tsx
import { DialogContent, DialogTitle, Icon, Structure, type IconNode } from '@soujvnunes/ui'

const X: IconNode = [['path', { d: 'M18 6 6 18M6 6l12 12', key: 'x' }]]

export const Lot = () => (
  <DialogContent
    close={
      <Structure shape="square" size="medium" aria-label="Close">
        <Icon iconNode={X} size="control" />
      </Structure>
    }>
    <DialogTitle>Lot 12, Fusca 1973</DialogTitle>
  </DialogContent>
)
```

`DialogClose` is the close part itself, an unstyled `button`. With `asChild` it hands the close to a button of your own, as in `<DialogClose asChild><button type="button">Cancel</button></DialogClose>`. Every part but the `Dialog` root, which renders no element, takes a `data-slot`, and the one the caller passes wins.

A `DialogContent` is `w-full max-w-488`, so a wide dialog takes `className="max-w-792"`. A tall one scrolls inside its padding. `SheetContent` is a full-height panel up to 304 wide, on the `left` side by default, or on the `right` with `side="right"` (`SHEET_SIDES`):

```tsx
import { DialogDescription, DialogTitle, SheetContent } from '@soujvnunes/ui'

export const Filters = () => (
  <SheetContent side="right">
    <DialogTitle>Filters</DialogTitle>
    <DialogDescription>Narrow the lots by year and price.</DialogDescription>
  </SheetContent>
)
```

A dialog always renders a `DialogTitle`, hidden with `className="sr-only"` when the design shows none. A `DialogDescription` is rendered only where the design has one, and a dialog without one passes nothing.

### Sidebar

A rail of eleven parts, none of which calls a hook or needs a provider: `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarMenuLabel` and `SidebarTrigger`. `Sidebar` is an `aside` that takes its state from the product as `data-state`, `expanded` or `collapsed` (`SIDEBAR_STATES`). The rail is hidden below the `lg` switch, 304 wide from it, and 84 wide when collapsed. The product stores the state, in a cookie for instance, and renders the attribute.

`SidebarMenuButton` is the `wide` Structure across its row, and `isActive` sets `aria-current="page"`, painted with `neutral` at 10. `SidebarTrigger` is the `square` Structure. Both take the props of the Structure but its `shape`, and the `medium` size when the caller names none. Every part takes `asChild`, and a `data-slot` the caller passes wins.

A `SidebarGroupLabel` hides when the rail is collapsed. A menu button keeps its text in a `SidebarMenuLabel`, and on a collapsed rail that label stays as the button's accessible name, read by a screen reader and not drawn, so the button shows its left slot alone, centred.

```tsx
import {
  Icon,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuLabel,
  type IconNode,
  type SidebarState,
} from '@soujvnunes/ui'

const DOT: IconNode = [['circle', { cx: '12', cy: '12', r: '4', key: 'dot' }]]

export const Rail = ({ state }: { state: SidebarState }) => (
  <Sidebar aria-label="Main" data-state={state}>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Auctions</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive leftSlot={<Icon iconNode={DOT} size="control" />}>
              <SidebarMenuLabel>Open lots</SidebarMenuLabel>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
)
```

The phone form is the same inner parts inside `SheetContent`, opened as an overlay the way a Dialog is, since the rail itself is hidden below `lg`.

## Storybook

```bash
pnpm dev                # from the repo root
pnpm storybook          # from ui/
pnpm build-storybook    # the static build, in ui/storybook-static
```

It serves on port 6006, or on the port `PORT` names, and opens no browser tab: open `http://localhost:<port>` by hand, with that port. It answers component docs to agents at `http://localhost:<port>/mcp`. It renders the package theme through `.storybook/theme.css`. The theme and the docs pages follow the system colour scheme while a page is open, dark by default.

The Storybook of `sandbox` is published at [sandbox--6af4b1d8205ec2517800544d.chromatic.com](https://sandbox--6af4b1d8205ec2517800544d.chromatic.com), and it serves the component docs to agents at `/mcp` there too. The Chromatic workflow publishes a build when the release pull request from `sandbox` into `main` is marked ready and on each push to it while it is ready, with `chromatic.config.json` as its CLI config.
