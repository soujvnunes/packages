# @soujvnunes/ui

Unstyled React component skeletons: markup, props, accessibility and one stylesheet per component, with no colour of their own. A product themes them by mapping each component's CSS custom properties to its own tokens.

## Install

```bash
pnpm add @soujvnunes/ui react
```

```tsx
import { Icon } from '@soujvnunes/ui'
```

Each component also has a path of its own, `@soujvnunes/ui/Icon`. Both paths resolve to the same module, so pick one per codebase.

## Theme

The package ships its default theme as `theme.css`. A product imports it right after Tailwind, in its CSS entry:

```css
@import 'tailwindcss';
@import '@soujvnunes/ui/theme.css';
```

It then sets one base colour per role and the Button's base height, and CSS derives the rest:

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

The variable names are the contract. Each base gives three light and three dark tones, mixed in sRGB with white and black at `--palette-mix-<tone>`, and the colour aliases (`--color-<role>`, `--color-<role>-text`, `--color-surface`, `--color-background`, `--color-neutral`, `--color-backdrop`) read those tones. Dark is the default, and the light values apply under `prefers-color-scheme: light`. The theme also sets the one-pixel spacing base, the one breakpoint at 64rem, the radius steps from 4 to 48 and the eight type variants, three of which grow at the breakpoint.

A role's text has to read at 4.5 to 1 on the page and on a surface in both schemes, and the text on a fill of its base (`--palette-<role>-on`) on that base. CSS cannot pick a tone, so the pick is a declaration: a role whose text fails moves the tone further out with its own fraction (`--palette-<role>-mix-dark: 45.45%`), and its `-on` is the first that passes among its darker, lighter, darkest and lightest tones, black and white. `themeContrast` measures every ratio from the text of a stylesheet, so a product runs it in a test on the package theme followed by its own entry:

```ts
import { readFile } from 'node:fs/promises'
import { themeContrast } from '@soujvnunes/ui'

const theme = await readFile(new URL(import.meta.resolve('@soujvnunes/ui/theme.css')), 'utf8')
const entry = await readFile('app/globals.css', 'utf8')
const ratios = themeContrast(theme + entry)
```

`ratios.main.light.surface` is the main text on a surface in the light scheme, and `ratios.main.on` is the main `-on` colour on its base. It reads hex colours, `black`, `white` and an achromatic `oklch()`, and throws with the declaration's name on any other colour form.

## Stylesheet

Import the stylesheet once, in the CSS entry that holds the theme, after the theme:

```css
@import 'tailwindcss';
@import '@soujvnunes/ui/theme.css';
@import '@soujvnunes/ui/styles.css';
```

Every declaration sits in `@layer components`, so a utility class passed as `className` wins over it by layer order. Without the import, a component still renders its markup and attributes, unstyled.

## Variable grammar

A component's root carries `data-slot="<name>"` and one `data-<axis>` attribute per variant, and the stylesheet selects on those attributes. Every value it sets reads one variable:

```text
--<component>-[<variant value>-]<property>[--<state>]
```

| Variable | Reads as |
| --- | --- |
| `--icon-md-size` | the `md` size of an icon, its width and height |
| `--button-large-height` | the `large` size of a button, its height |
| `--button-main-border-color--hover` | the `main` variant of a button, its border colour while hovered |

- **Structural values default to the ladder.** Size, padding, gap and radius read `calc(var(--spacing) * <number>)` and `var(--radius-<number>)`, so a theme that declares a one-pixel `--spacing` and the radius steps maps nothing to get them.
- **Paint values have no default.** A colour no theme maps is transparent.
- **The mapping goes in a plain `:root` block, never in `@theme`:**

```css
:root {
  --icon-md-size: calc(var(--spacing) * 24);
}
```

Every component takes `asChild` and then renders its child with the same attributes, so a product extends one by wrapping its own element, such as its own `svg` inside an `Icon`.

## Storybook

```bash
pnpm dev                # from the repo root
pnpm storybook          # from ui/
pnpm build-storybook    # the static build, in ui/storybook-static
```

It serves on port 6006, or on the port `PORT` names, and opens no browser tab: open `http://localhost:<port>` by hand, with that port. It answers component docs to agents at `http://localhost:<port>/mcp`. It renders the package theme, `theme.css`, through `.storybook/theme.css`, which imports Tailwind and the theme and declares nothing of its own. The theme and the docs pages follow the system colour scheme while a page is open, dark by default.

The Storybook of `sandbox` is published at [sandbox--6af4b1d8205ec2517800544d.chromatic.com](https://sandbox--6af4b1d8205ec2517800544d.chromatic.com), and it serves the component docs to agents at `/mcp` there too. The Chromatic workflow publishes a build when the release pull request from `sandbox` into `main` is marked ready and on each push to it while it is ready, with `chromatic.config.json` as its CLI config.
