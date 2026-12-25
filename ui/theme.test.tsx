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
const TEXT_ALPHAS = [80, 60, 40]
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
    `--palette-${role}-on`,
    `--color-${role}`,
    ...ALPHAS.map((alpha) => `--color-${role}-${alpha}`),
    `--color-${role}-text`,
    ...TEXT_ALPHAS.map((alpha) => `--color-${role}-text-${alpha}`),
  ]),
  ...TYPE_GROUPS.flatMap((group) => [`--type-${group}-size`, `--type-${group}-line`]),
  '--button-base',
  '--color-*',
  '--color-surface',
  '--color-background',
  '--color-neutral',
  ...ALPHAS.map((alpha) => `--color-neutral-${alpha}`),
  '--color-backdrop',
  '--text-*',
  ...VARIANTS.flatMap((variant) => [
    `--text-${variant}`,
    `--text-${variant}--line-height`,
    `--text-${variant}--font-weight`,
  ]),
  '--text-label--letter-spacing',
]
const CONTAINERS = ['bar', 'button-group', 'card', 'dialog', 'sheet', 'sidebar']
const PAINTED = ['text', 'background', 'border']
const COMPONENT_COLOURS = [
  ...ROLES.flatMap((role) => [`--button-${role}-color`, `--badge-${role}-color`]),
  '--button-text-color',
  '--badge-text-color',
  '--input-text-color',
  '--input-border-color',
  '--input-border-color--hover',
  '--icon-color',
  '--field-text-color',
  '--sidebar-menu-button-background-color--current',
  ...CONTAINERS.flatMap((container) => PAINTED.map((property) => `--${container}-${property}-color`)),
]
const BUTTON_SIZES = ['sm', 'md', 'lg']
const PUBLISHERS = ['button-group', 'card', 'dialog']
const UTILITIES = [
  ...BUTTON_SIZES.map((size) => `button-size-${size}`),
  ...PUBLISHERS.map((container) => `${container}-parent`),
]
const BUTTON_OVERRIDES = {
  height: 'height',
  px: 'px',
  'icon-size': 'icon-size',
  'pill-radius': 'radius',
  gap: 'gap',
  'item-px': 'item-px',
  'card-p': 'card-p',
  'card-inner-radius': 'card-inner-radius',
  'card-radius': 'card-radius',
}
const STRUCTURE_SIZES = ['small', 'medium', 'large']
const STRUCTURE_OVERRIDES = {
  height: 'height',
  px: 'px',
  'slot-px': 'slot-px',
  p: 'p',
  gap: 'gap',
  'icon-size': 'icon-size',
  'own-radius': 'radius',
}
const STRUCTURE_PUBLISHERS = ['structure', 'standard', 'slots', 'dialog']
const SIZE_RECEIVED = ['--ui-size-radius', '--ui-size-height', '--ui-size-p']
const RECEIVED = ['--ui-parent-radius', '--ui-parent-height']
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
const REST_STEPS = { 'text-color': 'text', 'background-color': '10', 'border-color': '20' }
const TONE_STEPS = { ...REST_STEPS, 'background-color--hover': '20' }
const MAPPED = new Map(
  [...THEME.matchAll(/^\s*(--[\w-]+): var\((--color-[\w-]+)\);$/gm)].flatMap(([, name, alias]) =>
    name && alias ? [[name, alias] as const] : [],
  ),
)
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
      ...ROLES.flatMap((role) => [
        `--color-${role}-text`,
        ...TEXT_ALPHAS.map((alpha) => `--color-${role}-text-${alpha}`),
      ]),
      '--color-surface',
      '--color-background',
      '--color-neutral',
      ...ALPHAS.map((alpha) => `--color-neutral-${alpha}`),
    ]
    expect([...light].sort()).toEqual(expected.sort())
    expect(THEME).not.toContain('prefers-color-scheme: dark')
  })
  it('declares the light variant, which the Palette writes the light value of a class under', () => {
    expect(THEME).toMatch(/^@custom-variant light \(@media \(prefers-color-scheme: light\)\);$/m)
  })
  it.each(ROLES)('re-declares neutral and its steps from the on colour on a %s tone', (role) => {
    const block = blockAfter(`[data-tone='${role}']`)
    expect(block).toContain(`--color-neutral: var(--palette-${role}-on);`)
    for (const alpha of ALPHAS) {
      expect(block).toContain(
        `--color-neutral-${alpha}: color-mix(in oklab, var(--palette-${role}-on) ${alpha}%, transparent);`,
      )
    }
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
    'reads the %s text at 4.5 to 1 or more on the page and on a surface in both schemes, and its on colour on its base',
    (role) => {
      const { dark, light, on } = CONTRAST[role]
      const ratios = {
        darkPage: dark.page,
        darkSurface: dark.surface,
        lightPage: light.page,
        lightSurface: light.surface,
        on,
      }
      const failing = Object.entries(ratios).filter(([, ratio]) => ratio < TEXT_FLOOR)
      expect(failing).toEqual([])
    },
  )
  it.each(COMPONENT_COLOURS)(
    'maps %s from a colour alias, since the default theme is the mapping the skeletons read',
    (name) => {
      expect(MAPPED.has(name)).toBe(true)
    },
  )
  it.each(ROLES)(
    'maps the %s tone of a button to its text alias, its 10 fill hovering to 20, and a 20 border',
    (role) => {
      for (const [property, step] of Object.entries(TONE_STEPS)) {
        expect(MAPPED.get(`--button-${role}-${property}`)).toBe(`--color-${role}-${step}`)
      }
    },
  )
  it.each(ROLES)('maps the %s tone of a badge as the button maps it at rest, with no hover', (role) => {
    for (const [property, step] of Object.entries(REST_STEPS)) {
      expect(MAPPED.get(`--badge-${role}-${property}`)).toBe(`--color-${role}-${step}`)
    }
    expect(DECLARED.has(`--badge-${role}-background-color--hover`)).toBe(false)
  })
  it.each(PAINTED)(
    'maps the %s colour of the sidebar to the alias the sheet reads, so a rail and its phone form paint alike',
    (property) => {
      expect(MAPPED.get(`--sidebar-${property}-color`)).toBe(MAPPED.get(`--sheet-${property}-color`))
    },
  )
  it('paints the current page of a sidebar menu at the 10 step of neutral', () => {
    expect(MAPPED.get('--sidebar-menu-button-background-color--current')).toBe('--color-neutral-10')
  })
  it.each(UTILITIES)('defines the %s utility, which the skeletons apply by name', (name) => {
    expect(THEME).toContain(`@utility ${name} {`)
  })
  it.each(BUTTON_SIZES)(
    'declares in button-size-%s the height and each derived value, static first and derived where round() is supported',
    (size) => {
      const utility = blockAfter(`@utility button-size-${size} {`)
      const derived = blockAfter(ROUND_SUPPORT, utility)
      const staticPart = utility.slice(0, utility.indexOf(ROUND_SUPPORT))
      for (const [value, override] of Object.entries(BUTTON_OVERRIDES)) {
        const declaration = `--button-${value}: var(--button-${size}-${override},`
        expect(flat(staticPart)).toContain(declaration)
        expect(flat(derived)).toContain(declaration)
      }
      expect(declaredIn(staticPart).has('--button-radius')).toBe(true)
    },
  )
  it.each(BUTTON_SIZES)(
    'publishes from button-size-%s its own pill and height to its children, never a value the child declares',
    (size) => {
      const utility = blockAfter(`@utility button-size-${size} {`)
      for (const css of [utility, blockAfter(ROUND_SUPPORT, utility)]) {
        const publishing = blockAfter('& > * {', css)
        expect([...declaredIn(publishing)].sort()).toEqual([...RECEIVED].sort())
        expect(publishing).not.toMatch(/var\(--button-(height|radius|pill-radius)\b/)
      }
    },
  )
  it.each(PUBLISHERS)(
    'publishes from %s-parent a radius and a height to its children alone',
    (container) => {
      const publishing = blockAfter(`@utility ${container}-parent {`)
      expect(publishing).toContain('& > * {')
      expect([...declaredIn(publishing)].sort()).toEqual([...RECEIVED].sort())
    },
  )
  it('gives the height and the radius of a Structure a base each, the two values a product sets', () => {
    expect(THEME).toContain('--structure-height-base: 2.5rem;')
    expect(THEME).toContain('--structure-radius-base: 1.25rem;')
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
    },
  )
  it.each(STRUCTURE_SIZES)(
    'publishes from structure-size-%s its own radius, height and padding to its children, never a value the child declares',
    (size) => {
      const utility = blockAfter(`@utility structure-size-${size} {`)
      for (const css of [utility, blockAfter(ROUND_SUPPORT, utility)]) {
        const publishing = blockAfter('& > * {', css)
        expect([...declaredIn(publishing)].sort()).toEqual([...SIZE_RECEIVED].sort())
        expect(publishing).not.toMatch(/var\(--structure-(?:height|radius|own-radius|p|gap)\s*[,)]/)
      }
    },
  )
  it.each(STRUCTURE_PUBLISHERS)(
    'publishes from %s-parent a radius and a height to its children alone',
    (container) => {
      const publishing = blockAfter(`@utility ${container}-parent {`)
      expect(publishing).toContain('& > * {')
      expect([...declaredIn(publishing)].sort()).toEqual([...RECEIVED].sort())
    },
  )
  it('takes the padding of a standard Structure off the radius it publishes, since it has no height', () => {
    const publishing = flat(blockAfter('@utility standard-parent {'))
    expect(publishing).toContain(
      '--ui-parent-radius: calc(var(--ui-size-radius) - var(--ui-size-p)); --ui-parent-height: initial;',
    )
  })
  it.each([...RECEIVED, ...SIZE_RECEIVED])(
    'registers %s as a value of any syntax that does not inherit, so a grandchild reads its own pill',
    (name) => {
      const registration = blockAfter(`@property ${name} {`)
      expect(registration).toContain("syntax: '*';")
      expect(registration).toContain('inherits: false;')
    },
  )
  it('is the one stylesheet the package holds, since every skeleton is Tailwind classes alone', () => {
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
