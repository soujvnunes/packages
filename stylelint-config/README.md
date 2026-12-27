# @soujvnunes/stylelint-config

Shared Stylelint config as a factory. It extends `stylelint-config-standard` with Tailwind v4 at-rule support (`@theme`, `@utility`, `@variant`, `@custom-variant`, and so on), string `import-notation`, modern `color-function-notation`, and relaxed selector/keyframes/custom-property patterns.

## Install

```bash
pnpm add -D @soujvnunes/stylelint-config stylelint
```

`stylelint-config-standard` is bundled, so you don't install it separately.

## Use

```js
// stylelint.config.mjs
import { createConfig } from '@soujvnunes/stylelint-config'

// Defaults:
export default createConfig()

// Ignore the Tailwind theme file (its generated custom properties trip the standard rules):
export default createConfig({ ignoreFiles: ['app/tailwind.config.css'] })
```

`rules` you pass merge onto the base; any other [Stylelint option](https://stylelint.io/user-guide/configure) (e.g. `ignoreFiles`) replaces. Peer: `stylelint >=16`, which needs Node 20.19 or newer.

The base also lets a nested rule and an `@supports` block sit inside `@utility`, where the standard config would report a missing scoping root and a declaration out of place.

## Keep looks out of the stylesheet

`refuseLooks`, in the second argument, turns on `soujvnunes/no-stylesheet-look`. A look belongs in a utility class on the element, so under a selector that holds an attribute or a class, inside an `@scope` whose prelude holds one, and anywhere inside `@utility`, the rule allows custom properties only, and it refuses `@apply` everywhere. `:root`, element selectors, `@theme`, `@custom-variant`, `@source` and `@property` pass, and so do `@media` and `@supports` around them.

```js
// stylelint.config.mjs
import { createConfig } from '@soujvnunes/stylelint-config'

export default createConfig({}, { refuseLooks: true })
```

A utility that has to set a property from a custom property no Tailwind class can read, `text-transform` for instance, is named in the options of the rule. Its own declarations then pass, and a class or an attribute nested in it is still refused:

```js
// stylelint.config.mjs
export default createConfig(
  { rules: { 'soujvnunes/no-stylesheet-look': [true, { ignoreUtilities: ['parent-type'] }] } },
  { refuseLooks: true },
)
```

This passes, since it sets theme values:

```css
[data-tone='main'] {
  --color-main: var(--palette-main);
}
```

This is refused with `Unexpected "color: red" under an attribute or class selector or inside @utility. Write a look as a utility class on the element.`:

```css
[data-tone='main'] {
  color: red;
}
```
