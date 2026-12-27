# @soujvnunes/ui

Four React parts that compose into each other and into a product's own elements with `asChild`: the Typography sets the type, the Palette paints, the Structure shapes and the Icon draws an `svg`. One theme file holds the tokens they read. A product sets its own base colours and writes its own controls from the parts: a button, an input or a card is a composition, not a component of the package.

## Install

```bash
pnpm add @soujvnunes/ui react
```

`react` is a peer dependency, at 19.3 or later. Every part comes from the entry:

```tsx
import { Palette, Structure, Typography } from '@soujvnunes/ui'

export const PlaceBid = () => (
  <Palette asChild responsive color="main" variant="filled">
    <Structure shape="wide" size="md">
      <Typography asChild>
        <span>Place a bid</span>
      </Typography>
    </Structure>
  </Palette>
)
```

## Theme

The package ships one stylesheet, `theme.css`. A product imports it right after Tailwind, in its CSS entry, and no other stylesheet is needed:

```css
@import 'tailwindcss';
@import '@soujvnunes/ui/theme.css';
```

The product then sets one base colour per role, the height base and the radius base of the Structure, and CSS derives the rest:

```css
:root {
  --palette-main: #d4af37;
  --palette-accent: #14b8a6;
  --palette-success: #22c55e;
  --palette-warning: #f59e0b;
  --palette-error: #ef4444;
  --structure-height-base: 2.5rem;
  --structure-radius-base: 1.25rem;
}
```

Each base colour gives three light and three dark tones, mixed in sRGB with white and black at `--palette-mix-<tone>`, and the Palette paints them. The colour classes of the theme are the five roles, each with its alpha steps 80, 60, 40, 20 and 10 (`bg-main`, `border-main-60`), and `backdrop`, which a product's own overlay dims the page with. The steps paint fills, borders and shadows, and text is the text of a Palette. No class names the ground, the running text or a panel, since the Palette paints the three from a role: a `layered` one around the page gives the ground and the text everything inside inherits, and an `elevated` one gives a panel. Dark is the default, and a Palette paints its light tones under `prefers-color-scheme: light`. The theme also sets the one-pixel spacing base, the one breakpoint at 64rem, the radius steps from 4 to 48 and the eight type variants, three of which grow at the breakpoint.

An `md` Structure is `--structure-height-base` high, and the `sm` and `lg` ones are 0.6 and 1.6 times that, rounded down to a multiple of 4. The rest follows the height of the size: the inline padding of the `wide` shape and the icon box are half of it, the gap is a fifth of it and never under 4, each rounded down to a multiple of 4, the padding beside a filled slot is a quarter of it, and the padding of the `standard` shape is the gap plus 4.

The radius of an `md` one is `--structure-radius-base` in the `square` and `wide` shapes, and three quarters of it, rounded up to a multiple of 4, in the `standard` one. `sm` and `lg` keep the share of the padding that `md` has, to the nearest pixel: their radius is the one of `md` times their own padding over the padding of `md`. The padding is the inline one of the `wide` shape for `square` and `wide`, and the padding of the `standard` shape for `standard`. At the default bases that is 12, 20 and 32, and 11, 16 and 21. At a radius base of `1rem` it is 10, 16 and 26, and 8, 12 and 16. `--structure-radius-by-size` is 1, and a product that sets it to 0 gives every size the radius of `md`. A product that wants circles and pills whatever its height base sets `--structure-radius-base` to `calc(infinity * 1px)`.

Each derived value has a variable of its own, `--structure-<size>-<value>`, where the value is `height`, `px`, `slot-px`, `p`, `gap`, `icon-size`, `radius` or `standard-radius`. A `radius` or a padding a product sets for `md` moves the radii of `sm` and `lg` with it, since they are a share of it. With an `md` padding of `0px` there is no share to keep, so `sm` and `lg` take the radius of `md`. A product changes a base and leaves the rest to follow, or sets one of them in a plain `:root` block, never in `@theme`:

```css
:root {
  --structure-lg-radius: 1.5rem;
}
```

No part has a colour variable of its own: a product changes a colour through the palette.

### Contrast

The text of a Palette has to read at 4.5 to 1 on its background, for every role in both schemes. CSS cannot pick a tone, so the pick is a declaration: a role whose pair fails moves the tone further out with its own fraction (`--palette-<role>-mix-dark: 45.45%`). `themeContrast` measures every pair from the text of a stylesheet, so a product runs it in a test on the package theme followed by its own entry:

```ts
import { readFile } from 'node:fs/promises'
import { themeContrast } from '@soujvnunes/ui'

const theme = await readFile(new URL(import.meta.resolve('@soujvnunes/ui/theme.css')), 'utf8')
const entry = await readFile('app/globals.css', 'utf8')
const ratios = themeContrast(theme + entry)
```

`ratios.main.light.tinted` is the text of a `tinted` main Palette on its background in the light scheme. Each role and scheme holds the four variants that paint a background, `layered`, `elevated`, `filled` and `tinted`. The text of a `flattened` or an `outlined` Palette sits on whatever is behind it, so a product checks that ground itself. It reads hex colours, `black`, `white` and an achromatic `oklch()`, and throws with the declaration's name on any other colour form.

## Components

Every root carries `data-slot="<name>"`, and `className` merges after the component's own classes, so a utility class passed there wins. `ref` is a plain prop. `cn` is the merger the components share, and the entry exports it.

### Icon

An `svg` drawn from an `iconNode`, a list of `[element, attributes]` pairs. `size` is `xs`, `sm`, `md`, `lg` or `xl` (`ICON_SIZES`), and each one is the line height of the Typography variants below, so it grows at the breakpoint where they do. An icon with no `size` that is a direct child or a slot of a Structure takes the icon box of that Structure, and anywhere else it is as tall as one line of the text it sits in. An icon with an `aria-label` or `aria-labelledby` is an image, and any other icon is hidden from assistive technology. With `asChild`, the single child is the `svg` and takes the class and the attributes.

```tsx
import { Icon, type IconNode } from '@soujvnunes/ui'

const CHECK: IconNode = [['path', { d: 'M20 6 9 17l-5-5', key: 'check' }]]

export const Done = () => <Icon iconNode={CHECK} size="xs" aria-label="Done" />
```

| `size` | Line height           | Variants                  |
| ------ | --------------------- | ------------------------- |
| `xs`   | 16                    | `footnote`, `label`       |
| `sm`   | 20                    | `legend`, `body`, `title` |
| `md`   | 24, and 36 from 64rem | `heading`                 |
| `lg`   | 40, and 56 from 64rem | `headline`                |
| `xl`   | 64, and 88 from 64rem | `display`                 |

### Typography

A `p` that sets the type styles of its `variant`: `footnote`, `label`, `legend`, `body`, `title`, `heading`, `headline` or `display` (`TYPOGRAPHY_VARIANTS`). With no `variant` it takes the type of the Structure it sits in, `footnote` in an `sm` one, `label` in an `md` one and `legend` in an `lg` one, as a direct child, as an item of a slot or on the same element through `asChild`. Outside a Structure it sets nothing, so the text keeps the type it had. The theme utility `structure-type` sets the size, the line height, the weight, the letter spacing and the case from what the Structure publishes, since no Tailwind class reads the case of a text from a variable. It paints no colour, and `label` sets its text in capitals. With `asChild` the child takes the class.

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

| `variant` | Background | Text | Border |
| --- | --- | --- | --- |
| `layered` | lightest, darkest | darkest, lightest | none |
| `elevated` | white, darker | darkest, lightest | none |
| `filled` | light, dark | darkest, lightest | none |
| `tinted` | lighter, darker | darker, lighter | none |
| `flattened` | none | dark, light | none |
| `outlined` | none | dark, light | the base in both, a line of 1 inside the edge that adds nothing to the size of the element |

In forced colours, where the browser draws no shadow, the line of `outlined` is an outline inside the edge, and it gives way to the focus ring while the element or something inside it holds the keyboard focus.

No prop has a default, and an absent, `null` or `undefined` one sets no class, so a Palette paints once it has a `color` and either a `variant` or a `stateful` object, which names a variant per state. With `asChild` the child takes the paint, so the page itself is a Palette:

```tsx
import { Palette } from '@soujvnunes/ui'

export const Page = ({ children }: { children: React.ReactNode }) => (
  <Palette asChild color="main" variant="layered">
    <body>{children}</body>
  </Palette>
)
```

`responsive` turns on the pointer and focus states. Each one lays an alpha step of the role over the variant's own paint: 10 on hover and 20 while pressed. A focused element takes an outline at 60, and a disabled one, `disabled` or `aria-disabled`, dims to 40 and takes no pointer. The hover step applies on hover-capable pointers alone, since Tailwind wraps its `hover:` variant in `@media (hover: hover)`.

`stateful` names one attribute and the variant the element paints for each value of it, as in `{ data: { state: { on: 'filled', off: 'flattened' } } }` or `{ aria: { checked: { true: 'filled', false: 'flattened' } } }`. It stands in place of `variant`, and the types refuse the two together. While the element carries a value, it paints what the variant of that value paints as a prop, and the steps of `responsive` lie over it. A value the object does not name paints nothing. The list is closed:

| Attribute | Keys |
| --- | --- |
| `data-state` | `true`, `active`, `on`, `open` and `checked`, and their opposites `false`, `inactive`, `off`, `closed` and `unchecked` |
| `aria-selected`, `aria-pressed`, `aria-current`, `aria-checked`, `aria-expanded` | `true` and `false` |

The key `false` of an aria attribute matches `false` and an element that does not carry the attribute, so `mixed` paints nothing. The key `true` of `aria-current` matches every value but `false`, such as `page`. The Palette never sets the attribute: the caller does, or the library around it.

```tsx
import { Palette } from '@soujvnunes/ui'

export const Watch = ({ watching }: { watching: boolean }) => (
  <Palette
    asChild
    responsive
    color="accent"
    stateful={{ aria: { pressed: { true: 'filled', false: 'outlined' } } }}>
    <button type="button" aria-pressed={watching}>
      Watch
    </button>
  </Palette>
)
```

A class of your own on the same element replaces the dark value of the paint, and the light value sits under the theme's `light:` variant (`prefers-color-scheme: light`), so an override writes both: `className="bg-main-20 light:bg-main-20"`. The paint of a state sits under its attribute, so a class that replaces it is written under the same one: `className="data-[state=on]:bg-main-20 light:data-[state=on]:bg-main-20"` for the `on` of `data-state`. The key `false` of an aria attribute paints under `not-[[aria-checked]:not([aria-checked=false])]:`, with the name of its own attribute.

### Structure

A `button` that shapes. Its props are the native ones and:

| Prop | Values | What it sets |
| --- | --- | --- |
| `shape` | `square`, `wide`, `standard` (`STRUCTURE_SHAPES`) | a width equal to the height, an inline padding of half the height, or a padding on both axes with a height that hugs the content |
| `size` | `sm`, `md`, `lg` (`STRUCTURE_SIZES`) | 24, 40 or 64, and the padding, the gap, the icon box and the radius that follow, or one step below its parent when absent inside a sized one |
| `align` | `left`, `center`, `right` (`STRUCTURE_ALIGNS`) | the place of the content between the slots, `left` when absent |
| `leftSlot`, `rightSlot` | any node | an item at each side of the content |
| `asChild` | `true` | the class, the attributes and the slots go to the child |

At the default base the `square` and `wide` shapes draw a radius of 12, 20 and 32 at `sm`, `md` and `lg`, and the `standard` shape 11, 16 and 21.

No prop has a default: an absent, `null` or `undefined` one sets no class, and a size needs a shape to draw. The one exception is a Structure with a `shape` and no `size`, which takes its size from the Structure around it, as [A nested Structure](#a-nested-structure) says. A `square` centres its one item until an `align` moves it. A Structure sets no width, so a product adds `w-full` where it wants one, and it paints no colour, sets no type and draws no focus: the Palette and the Typography do. A Typography with no `variant` inside it takes the type of its size, and a text with no Typography keeps what it had.

A slot sits inside the padding, at the edge of its side. In the `wide` shape an empty slot takes no room, and its side keeps the padding of a side with no slot. When the content is centred, both sides are as wide as the wider item, so the content sits in the middle of the element: an empty side keeps an invisible copy of the other item, and with both slots filled each side keeps one too, laid over its own item. The left item is then positioned, over an invisible copy of its own that holds its place. A copy is drawn in a disabled `fieldset` hidden from assistive technology, so nothing in it is pressed, focused or submitted, and it comes after the content, so a `label` still names the field it holds. A `p` cannot hold a `fieldset`, so a Structure that keeps a copy is neither a `p` nor inside one. In the `standard` shape the two slots share a row above the content. An `Icon` with no `size`, as a direct child or a slot, takes the icon box of the Structure, 12, 20 or 32, and a `size` it is given wins.

The parts compose in any order, and the slots always land in the innermost element. An input is the `md` Structure around a `label`:

```tsx
import { Icon, Palette, Structure, type IconNode } from '@soujvnunes/ui'

const SEARCH: IconNode = [
  ['path', { d: 'M20 20l-4-4M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0', key: 'lens' }],
]

export const Search = () => (
  <Structure asChild shape="wide" size="md" leftSlot={<Icon iconNode={SEARCH} />}>
    <Palette asChild responsive color="main" variant="outlined">
      <label className="w-full cursor-text has-[:disabled]:opacity-40 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-main-60">
        <input aria-label="Search the lots" className="w-full text-body outline-none" />
      </label>
    </Palette>
  </Structure>
)
```

A `label` never matches `:focus-visible` or `:disabled`, so an input reads both from the control inside it, as above. A chip is the `sm` Structure around a `span`, and a bar the `lg` one around a `div`.

#### A nested Structure

A Structure with a `shape` and no `size` takes the size one step below its parent, `md` in an `lg` one and `sm` in an `md` one, with every value of that size. It does so as a direct child or in a slot, and a `size` it is given wins. The step holds down the chain, so one with no `size` inside a Structure that took `md` takes `sm`. With no step to take, inside an `sm` one, under a plain element or with no Structure around it, it draws no height, padding, gap or radius.

```tsx
import { Palette, Structure, Typography } from '@soujvnunes/ui'

export const Offer = () => (
  <Structure asChild shape="standard" size="lg">
    <Palette asChild color="main" variant="tinted">
      <article>
        <Typography variant="title">Fusca 1973</Typography>
        <Palette asChild responsive color="main" variant="filled">
          <Structure shape="wide">
            <Typography asChild>
              <span>Place a bid</span>
            </Typography>
          </Structure>
        </Palette>
      </article>
    </Palette>
  </Structure>
)
```

The button is an `md` one here with a `label` in it, and turns `sm` with a `footnote` when the card does `md`. A size taken this way follows the two bases and the variables a product sets for `md` and `sm`. Each of those variables is a finite length with its unit, so `0px` and never `0`, and `62.5rem` and never `calc(infinity * 1px)`, which `--structure-radius-base` alone takes.

A Structure hands its radius down to its direct children, so an inner corner follows the outer one: an `md` Structure inside an `lg` one takes 20, an `sm` one inside an `md` one takes 12, and a child of a `standard` one takes its radius minus its padding, 3 inside an `sm` one, 4 inside an `md` one and 5 inside an `lg` one. Inside a `square` or a `wide` one, the inner radius is the outer one minus half the difference between the two heights, and never minus more than a quarter of the outer height.

## Storybook

```bash
pnpm dev                # from the repo root
pnpm storybook          # from ui/
pnpm build-storybook    # the static build, in ui/storybook-static
```

It serves on port 6006, or on the port `PORT` names, and opens no browser tab: open `http://localhost:<port>` by hand, with that port. It answers component docs to agents at `http://localhost:<port>/mcp`. It renders the package theme through `.storybook/theme.css`. The theme and the docs pages follow the system colour scheme while a page is open, dark by default.

The Storybook of `sandbox` is published at [sandbox--6af4b1d8205ec2517800544d.chromatic.com](https://sandbox--6af4b1d8205ec2517800544d.chromatic.com), and it serves the component docs to agents at `/mcp` there too. The Chromatic workflow publishes a build on each push to `sandbox`, so the address serves the release under test while its pull request into `main` is still a draft, with `chromatic.config.json` as its CLI config.
