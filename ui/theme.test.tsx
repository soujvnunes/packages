import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { themeContrast } from './themeContrast'
const THEME = readFileSync(join(import.meta.dirname, 'theme.css'), 'utf8')
const ROLES = ['main', 'accent', 'success', 'warning', 'error'] as const
const CONTRAST = themeContrast(THEME)
const TEXT_FLOOR = 4.5
const TONES = ['light', 'lighter', 'lightest', 'dark', 'darker', 'darkest']
const ALPHAS = [80, 60, 40, 20, 10]
const COLOURS = [
  '--color-*',
  ...[...ROLES, 'neutral'].flatMap((name) => [
    `--color-${name}`,
    ...ALPHAS.map((alpha) => `--color-${name}-${alpha}`),
  ]),
  '--color-surface',
  '--color-backdrop',
]
const RADII = Array.from({ length: 12 }, (_, index) => (index + 1) * 4)
const TYPE_GROUPS = [12, 16, 20, 28, 32, 44, 52, 72]
const VARIANTS = ['footnote', 'label', 'legend', 'body', 'title', 'heading', 'headline', 'display']
const RETIRED = ['--text-caption', '--text-subtitle']
const BRAND_NAMES = ['gold', 'teal', 'green', 'amber', 'red', 'grey']
const DECLARATION = /(--[\w*-]+)\s*:/g
const declaredIn = (css: string) =>
  new Set([...css.matchAll(DECLARATION)].flatMap(([, name]) => (name ? [name] : [])))
const DECLARED = declaredIn(THEME)
const blockAfter = (opening: string, css = THEME) => {
  const start = css.indexOf(opening)
  if (start < 0) throw new Error(`The theme has no block that opens with ${opening}.`)
  let depth = 0
  for (let index = css.indexOf('{', start); index < css.length; index += 1) {
    if (css[index] === '{') depth += 1
    if (css[index] === '}') depth -= 1
    if (depth === 0) return css.slice(start, index + 1)
  }
  throw new Error(`The block that opens with ${opening} never closes.`)
}
const EXPECTED = [
  '--spacing',
  '--breakpoint-*',
  '--breakpoint-lg',
  '--container-*',
  '--radius-*',
  ...RADII.map((radius) => `--radius-${radius}`),
  '--palette-black',
  '--palette-white',
  ...TONES.map((tone) => `--palette-mix-${tone}`),
  ...ROLES.flatMap((role) => [
    `--palette-${role}`,
    ...TONES.map((tone) => `--palette-${role}-${tone}`),
  ]),
  ...COLOURS,
  ...TYPE_GROUPS.flatMap((group) => [`--type-${group}-size`, `--type-${group}-line`]),
  '--structure-height-base',
  '--structure-radius-base',
  '--text-*',
  ...VARIANTS.flatMap((variant) => [
    `--text-${variant}`,
    `--text-${variant}--line-height`,
    `--text-${variant}--font-weight`,
  ]),
  '--text-label--letter-spacing',
]
const COMPONENT_COLOUR = /-(?:text|background|border)-color/
const STRUCTURE_SIZES = ['sm', 'md', 'lg']
const STRUCTURE_OVERRIDES = {
  height: 'height',
  px: 'px',
  'slot-px': 'slot-px',
  p: 'p',
  gap: 'gap',
  'icon-size': 'icon-size',
  'own-radius': 'radius',
  'own-standard-radius': 'standard-radius',
}
const STANDARD_RADII = { sm: 12, md: 16, lg: 24 }
const ICON_RECEIVED = '--ui-parent-icon-size'
const SIZE_RECEIVED = [
  '--ui-size-radius',
  '--ui-size-standard-radius',
  '--ui-size-height',
  '--ui-size-p',
  ICON_RECEIVED,
]
const RADIUS_RECEIVED = ['--ui-parent-radius', '--ui-parent-height']
const STRUCTURE_PUBLISHERS = {
  structure: RADIUS_RECEIVED,
  standard: RADIUS_RECEIVED,
  slots: [...RADIUS_RECEIVED, ICON_RECEIVED],
  dialog: RADIUS_RECEIVED,
}
const ROUND_SUPPORT = '@supports (width: round(down, 1px, 1px))'
const NOT_SHIPPED = new Set(['node_modules', 'dist', 'storybook-static', '.storybook'])
const stylesheetsUnder = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      if (NOT_SHIPPED.has(entry.name)) return []
      return stylesheetsUnder(join(directory, entry.name)).map((file) => join(entry.name, file))
    }
    return entry.name.endsWith('.css') ? [entry.name] : []
  })
const flat = (css: string) => css.replaceAll(/\(\s+/g, '(').replaceAll(/\s+/g, ' ')
describe('the default theme', () => {
  it.each(EXPECTED)('declares %s, since the variable names are the contract a product sets', (name) => {
    expect(DECLARED.has(name)).toBe(true)
  })
  it('declares no retired type alias and no brand name under the palette', () => {
    const retired = [...DECLARED].filter(
      (name) =>
        RETIRED.includes(name) || BRAND_NAMES.some((brand) => name.startsWith(`--palette-${brand}`)),
    )
    expect(retired).toEqual([])
  })
  it('keeps one breakpoint, no container size and the radius ladder from 4 to 48 alone', () => {
    const named = (prefix: string) => [...DECLARED].filter((name) => name.startsWith(prefix))
    expect(named('--breakpoint-')).toEqual(['--breakpoint-*', '--breakpoint-lg'])
    expect(named('--container-')).toEqual(['--container-*'])
    expect(named('--radius-')).toEqual(['--radius-*', ...RADII.map((radius) => `--radius-${radius}`)])
  })
  it('sets the light values under the light scheme, so dark stays the default', () => {
    const light = declaredIn(blockAfter('@media (prefers-color-scheme: light) {'))
    const expected = [
      '--color-surface',
      '--color-neutral',
      ...ALPHAS.map((alpha) => `--color-neutral-${alpha}`),
    ]
    expect([...light].sort()).toEqual(expected.sort())
    expect(THEME).not.toContain('prefers-color-scheme: dark')
  })
  it('declares the light variant, which the Palette writes the light value of a class under', () => {
    expect(THEME).toMatch(/^@custom-variant light \(@media \(prefers-color-scheme: light\)\);$/m)
  })
  it('names the five roles, neutral, surface and the backdrop as colours, and no other', () => {
    const colours = [...DECLARED].filter((name) => name.startsWith('--color-'))
    expect(colours.sort()).toEqual([...COLOURS].sort())
  })
  it('gives a role its base, its six tones and its own fractions, and no colour for the text on it', () => {
    const tones = ROLES.flatMap((role) => [
      `--palette-${role}`,
      ...TONES.map((tone) => `--palette-${role}-${tone}`),
    ])
    const named = [...DECLARED].filter(
      (name) => ROLES.some((role) => name.startsWith(`--palette-${role}`)) && !name.includes('-mix-'),
    )
    expect(named.sort()).toEqual(tones.sort())
  })
  it('declares nothing under an attribute selector, since the Palette carries every paint', () => {
    expect(THEME).not.toMatch(/\[[\w-]+/)
  })
  it('grows the heading, the headline and the display at the switch, and no other variant', () => {
    const switched = declaredIn(blockAfter('@variant lg'))
    expect([...switched].sort()).toEqual(
      ['heading', 'headline', 'display']
        .flatMap((variant) => [`--text-${variant}`, `--text-${variant}--line-height`])
        .sort(),
    )
  })
  it.each(ROLES)(
    'reads the %s text of every variant that paints a background at 4.5 to 1 or more in both schemes',
    (role) => {
      const pairs = Object.entries(CONTRAST[role]).flatMap(([scheme, variants]) =>
        Object.entries(variants).map(([variant, ratio]) => [`${variant}, ${scheme}`, ratio] as const),
      )
      expect(pairs).toHaveLength(8)
      expect(pairs.filter(([, ratio]) => ratio < TEXT_FLOOR)).toEqual([])
    },
  )
  it('declares no colour variable of a component, since the Palette names the paint', () => {
    expect([...DECLARED].filter((name) => COMPONENT_COLOUR.test(name))).toEqual([])
  })
  it('gives the height and the radius of a Structure a base each, the two values a product sets', () => {
    expect(THEME).toContain('--structure-height-base: 2.5rem;')
    expect(THEME).toContain('--structure-radius-base: 1.25rem;')
  })
  it('names a utility for the Structure and the dialog alone, since a composition is the work of a product', () => {
    const utilities = [...THEME.matchAll(/^@utility ([\w-]+) \{$/gm)].map(([, name]) => name)
    expect(utilities).toEqual([
      ...STRUCTURE_SIZES.map((size) => `structure-size-${size}`),
      ...Object.keys(STRUCTURE_PUBLISHERS).map((container) => `${container}-parent`),
    ])
  })
  it.each(STRUCTURE_SIZES)(
    'declares in structure-size-%s the height and each derived value, static first and derived where round() is supported',
    (size) => {
      const utility = blockAfter(`@utility structure-size-${size} {`)
      const derived = blockAfter(ROUND_SUPPORT, utility)
      const staticPart = utility.slice(0, utility.indexOf(ROUND_SUPPORT))
      for (const [value, override] of Object.entries(STRUCTURE_OVERRIDES)) {
        const declaration = `--structure-${value}: var(--structure-${size}-${override},`
        expect(flat(staticPart)).toContain(declaration)
        expect(flat(derived)).toContain(declaration)
      }
      expect(declaredIn(staticPart).has('--structure-radius')).toBe(true)
      expect(declaredIn(staticPart).has('--structure-standard-radius')).toBe(true)
    },
  )
  it.each(Object.entries(STANDARD_RADII))(
    'takes three quarters of the %s radius for the standard shape, rounded up to a multiple of 4, and %d where round() is missing',
    (size, radius) => {
      const utility = blockAfter(`@utility structure-size-${size} {`)
      const derived = blockAfter(ROUND_SUPPORT, utility)
      const staticPart = utility.slice(0, utility.indexOf(ROUND_SUPPORT))
      const override = `var(--structure-${size}-standard-radius,`
      for (const [name, from] of Object.entries({
        '--structure-own-standard-radius': '--structure-own-radius',
        '--ui-size-standard-radius': '--ui-size-radius',
      })) {
        expect(flat(staticPart)).toContain(`${name}: ${override} calc(var(--spacing) * ${radius}));`)
        expect(flat(derived)).toContain(
          `${name}: ${override} round(up, var(${from}) * 3 / 4, var(--spacing) * 4) );`,
        )
      }
    },
  )
  it.each(STRUCTURE_SIZES)(
    'draws from structure-size-%s the radius its parent hands it on every shape, and the own radius of the shape with no parent',
    (size) => {
      const utility = flat(blockAfter(`@utility structure-size-${size} {`))
      for (const [radius, own] of Object.entries({
        '--structure-radius': '--structure-own-radius',
        '--structure-standard-radius': '--structure-own-standard-radius',
      })) {
        expect(utility).toContain(
          `${radius}: max(0px, var(--ui-parent-radius, var(${own})) - var(--structure-nesting) );`,
        )
      }
    },
  )
  it.each(STRUCTURE_SIZES)(
    'publishes from structure-size-%s its two radii, height, padding and icon box to its children, never a value the child declares',
    (size) => {
      const utility = blockAfter(`@utility structure-size-${size} {`)
      for (const css of [utility, blockAfter(ROUND_SUPPORT, utility)]) {
        const publishing = blockAfter('& > * {', css)
        expect([...declaredIn(publishing)].sort()).toEqual([...SIZE_RECEIVED].sort())
        expect(flat(publishing)).toContain(`${ICON_RECEIVED}: var(--structure-${size}-icon-size,`)
        expect(publishing).not.toMatch(
          /var\(--structure-(?:height|nesting|(?:own-)?(?:standard-)?radius|p|gap|icon-size)\s*[,)]/,
        )
      }
    },
  )
  it.each(Object.entries(STRUCTURE_PUBLISHERS))(
    'publishes from %s-parent to its children alone, and only the slots row passes an icon box on',
    (container, received) => {
      const publishing = blockAfter(`@utility ${container}-parent {`)
      expect(publishing).toContain('& > * {')
      expect([...declaredIn(publishing)].sort()).toEqual([...received].sort())
    },
  )
  it('takes the padding of a standard Structure off the standard radius it publishes, since it has no height', () => {
    const publishing = flat(blockAfter('@utility standard-parent {'))
    expect(publishing).toContain(
      '--ui-parent-radius: calc(var(--ui-size-standard-radius) - var(--ui-size-p)); --ui-parent-height: initial;',
    )
  })
  it.each([...RADIUS_RECEIVED, ...SIZE_RECEIVED])(
    'registers %s as a value of any syntax that does not inherit, so a grandchild never reads it',
    (name) => {
      const registration = blockAfter(`@property ${name} {`)
      expect(registration).toContain("syntax: '*';")
      expect(registration).toContain('inherits: false;')
    },
  )
  it('is the one stylesheet the package holds, since every part is Tailwind classes alone', () => {
    expect(stylesheetsUnder(import.meta.dirname)).toEqual(['theme.css'])
  })
  it('names the built modules beside it as a source, so a product compiles the classes they use', () => {
    expect(THEME).toMatch(/^@source '\.\/\*\.js';$/m)
  })
  it('holds no import, no class and no component rule, so a product imports it after Tailwind', () => {
    expect(THEME).not.toContain('@import')
    expect(THEME).not.toMatch(/^\s*\.[\w-]+[^{]*\{/m)
    expect(THEME).not.toContain('data-slot')
  })
})
