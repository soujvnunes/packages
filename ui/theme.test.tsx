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
  ...ROLES.flatMap((role) => [`--color-${role}`, ...ALPHAS.map((alpha) => `--color-${role}-${alpha}`)]),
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
  '--structure-radius-by-size',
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
const STATIC_RADII = {
  sm: { radius: 12, 'standard-radius': 11 },
  md: { radius: 20, 'standard-radius': 16 },
  lg: { radius: 32, 'standard-radius': 21 },
}
const RADIUS_SHARES = { radius: 'px', 'standard-radius': 'p' }
const SCALED_SIZES = ['structure-nested', 'structure-size-sm', 'structure-size-lg']
const BASES = ['px', 'p', 'px-held', 'p-held', 'radius', 'standard-radius'].map(
  (value) => `--structure-base-${value}`,
)
const ICON_RECEIVED = '--ui-parent-icon-size'
const STEP_RECEIVED = '--ui-step'
const CASE_RECEIVED = '--ui-step-case'
const TYPE_PROPERTIES = {
  size: 'font-size',
  line: 'line-height',
  weight: 'font-weight',
  spacing: 'letter-spacing',
  case: 'text-transform',
}
const OWN_TYPE = Object.keys(TYPE_PROPERTIES).map((value) => `--ui-type-${value}`)
const TYPE_RECEIVED = Object.keys(TYPE_PROPERTIES).map((value) => `--ui-parent-type-${value}`)
const variantType = (variant: string, spacing: string, textCase: string) => ({
  size: `var(--text-${variant})`,
  line: `var(--text-${variant}--line-height)`,
  weight: `var(--text-${variant}--font-weight)`,
  spacing,
  case: textCase,
})
const TYPES = {
  sm: variantType('footnote', 'normal', 'none'),
  md: variantType('label', 'var(--text-label--letter-spacing)', 'uppercase'),
  lg: variantType('legend', 'normal', 'none'),
}
const SIZE_RECEIVED = [
  '--ui-size-radius',
  '--ui-size-standard-radius',
  '--ui-size-height',
  '--ui-size-px',
  '--ui-size-p',
  ICON_RECEIVED,
]
const CHILDREN = '& > * {'
const GRANDCHILDREN = '& > * > * {'
const GREAT_GRANDCHILDREN = '& > * > * > * {'
const GRANDCHILD_RECEIVED = [
  '--ui-next-step',
  '--ui-next-step-case',
  '--ui-parent-step',
  '--ui-parent-step-case',
]
const LAST_RECEIVED = '--ui-next-parent-step'
const LAST_CASE_RECEIVED = '--ui-next-parent-step-case'
const NO_STEP = { step: 'initial', case: 'initial' }
const MD_STEP = { step: '1', case: 'uppercase' }
const SM_STEP = { step: '2', case: 'none' }
const STEPS = {
  sm: { child: NO_STEP, next: NO_STEP, parent: NO_STEP },
  md: { child: SM_STEP, next: NO_STEP, parent: SM_STEP },
  lg: { child: MD_STEP, next: SM_STEP, parent: MD_STEP },
}
const NESTED_SIZES = {
  md: { share: 'var(--structure-is-md)', parentShare: '(2 - var(--ui-parent-step))' },
  sm: { share: 'var(--structure-is-sm)', parentShare: '(var(--ui-parent-step) - 1)' },
}
const PUBLISHED_OVERRIDES = {
  '--ui-size-radius': 'radius',
  '--ui-size-standard-radius': 'standard-radius',
  '--ui-size-height': 'height',
  '--ui-size-px': 'px',
  '--ui-size-p': 'p',
  [ICON_RECEIVED]: 'icon-size',
}
const OWN_VALUE =
  /var\(--structure-(?:height|nesting|(?:own-)?(?:standard-)?radius|p|gap|icon-size)\s*[,)]/
const RADIUS_RECEIVED = ['--ui-parent-radius', '--ui-parent-height']
const STRUCTURE_PUBLISHERS = {
  structure: RADIUS_RECEIVED,
  standard: RADIUS_RECEIVED,
  slots: [
    ...RADIUS_RECEIVED,
    ICON_RECEIVED,
    ...TYPE_RECEIVED,
    STEP_RECEIVED,
    CASE_RECEIVED,
    ...GRANDCHILD_RECEIVED,
    LAST_RECEIVED,
    LAST_CASE_RECEIVED,
  ],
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
const NESTED = blockAfter('@utility structure-nested {')
const declarationOf = (name: string, css: string) => {
  const start = css.indexOf(`${name}:`)
  if (start < 0) throw new Error(`The block declares no ${name}.`)
  return flat(css.slice(start, css.indexOf(';', start)))
}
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
  it('declares no value under a scheme, since a role colour is the same in both and the Palette picks the tone', () => {
    expect(THEME).not.toMatch(/@media[^{]*prefers-color-scheme[^{;]*\{/)
    expect(THEME).not.toContain('prefers-color-scheme: dark')
  })
  it('declares the light variant, which the Palette writes the light value of a class under', () => {
    expect(THEME).toMatch(/^@custom-variant light \(@media \(prefers-color-scheme: light\)\);$/m)
  })
  it('names the five roles with their steps and the backdrop as colours, and no other', () => {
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
  it('gives the height and the radius of a Structure a base each, and lets the radius follow the size', () => {
    expect(THEME).toContain('--structure-height-base: 2.5rem;')
    expect(THEME).toContain('--structure-radius-base: 1.25rem;')
    expect(THEME).toContain('--structure-radius-by-size: 1;')
  })
  it('names a utility for the Structure alone, and one for the text that takes its type, since a composition is the work of a product', () => {
    const utilities = [...THEME.matchAll(/^@utility ([\w-]+) \{$/gm)].map(([, name]) => name)
    expect(utilities).toEqual([
      'structure-nested',
      ...STRUCTURE_SIZES.map((size) => `structure-size-${size}`),
      ...Object.keys(STRUCTURE_PUBLISHERS).map((container) => `${container}-parent`),
      'structure-type',
    ])
  })
  it('sets in structure-type the type of its own Structure first, then of the one around it, and leaves the lower layers alone with neither', () => {
    const declarations = Object.entries(TYPE_PROPERTIES).map(
      ([value, property]) =>
        `${property}: var(--ui-type-${value}, var(--ui-parent-type-${value}, revert-layer));`,
    )
    expect(flat(blockAfter('@utility structure-type {'))).toBe(
      `@utility structure-type { ${declarations.join(' ')} }`,
    )
  })
  it.each(Object.entries(TYPES))(
    'holds in structure-size-%s the type of its size and publishes the same to its children, and sets no type itself',
    (size, type) => {
      const utility = blockAfter(`@utility structure-size-${size} {`)
      const publishing = blockAfter(CHILDREN, utility)
      const own = utility.slice(0, utility.indexOf(CHILDREN))
      for (const [value, held] of Object.entries(type)) {
        expect(flat(own)).toContain(`--ui-type-${value}: ${held};`)
        expect(flat(publishing)).toContain(`--ui-parent-type-${value}: ${held};`)
      }
      for (const property of Object.values(TYPE_PROPERTIES)) {
        expect(flat(utility)).not.toContain(` ${property}:`)
      }
    },
  )
  it('holds in structure-nested the type of md or sm by the step it took, and publishes it by the step the child holds', () => {
    const publishing = blockAfter(CHILDREN, NESTED)
    const own = NESTED.slice(0, NESTED.indexOf(CHILDREN))
    for (const value of ['size', 'line', 'weight'] as const) {
      for (const [size, { share, parentShare }] of Object.entries(NESTED_SIZES)) {
        const held = TYPES[size as keyof typeof NESTED_SIZES][value]
        expect(declarationOf(`--ui-type-${value}`, own)).toContain(`${held} * ${share}`)
        expect(declarationOf(`--ui-parent-type-${value}`, publishing)).toContain(
          `${held} * ${parentShare}`,
        )
      }
    }
    expect(declarationOf('--ui-type-spacing', own)).toContain(
      `${TYPES.md.spacing} * ${NESTED_SIZES.md.share}`,
    )
    expect(declarationOf('--ui-parent-type-spacing', publishing)).toContain(
      `${TYPES.md.spacing} * ${NESTED_SIZES.md.parentShare}`,
    )
    expect(own).toContain('--ui-type-case: var(--ui-step-case);')
    expect(publishing).toContain('--ui-parent-type-case: var(--ui-parent-step-case);')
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
  it.each(Object.entries(STATIC_RADII))(
    'draws the %s radii of the default theme where round() is missing, on the element and for its children',
    (size, radii) => {
      const utility = blockAfter(`@utility structure-size-${size} {`)
      const staticPart = flat(utility.slice(0, utility.indexOf(ROUND_SUPPORT)))
      for (const [value, radius] of Object.entries(radii)) {
        for (const owner of ['--structure-own', '--ui-size']) {
          expect(staticPart).toContain(
            `${owner}-${value}: var(--structure-${size}-${value}, calc(var(--spacing) * ${radius}));`,
          )
        }
      }
    },
  )
  it('takes three quarters of the md radius for the standard shape, rounded up to a multiple of 4', () => {
    const derived = blockAfter(ROUND_SUPPORT, blockAfter('@utility structure-size-md {'))
    for (const owner of ['--structure-own', '--ui-size']) {
      expect(flat(derived)).toContain(
        `${owner}-standard-radius: var(--structure-md-standard-radius, round(up, var(${owner}-radius) * 3 / 4, var(--spacing) * 4) );`,
      )
    }
  })
  it.each(SCALED_SIZES)(
    'scales the md radius in %s by its padding over the md padding, to the pixel, and by nothing once the radius stops following the size',
    (name) => {
      const derived = blockAfter(ROUND_SUPPORT, blockAfter(`@utility ${name} {`))
      for (const [value, padding] of Object.entries(RADIUS_SHARES)) {
        const from = `var(--structure-base-${value})`
        const base = `var(--structure-base-${padding})`
        for (const [declared, drawn] of [
          [`--structure-own-${value}`, `--structure-${padding}`],
          [`--ui-size-${value}`, `--ui-size-${padding}`],
        ] as const) {
          expect(declarationOf(declared, derived)).toContain(
            `calc(${from} + var(--structure-radius-by-size) * var(--structure-base-${padding}-held) * (round(${from} * tan(atan2(var(${drawn}), max(${base}, var(--spacing)))), var(--spacing) ) - ${from} ) )`,
          )
        }
      }
    },
  )
  it('declares the md values a size scales from the same way in every size that reads them, so an element and its parent agree', () => {
    const [first, ...others] = SCALED_SIZES.map((name) => {
      const derived = blockAfter(ROUND_SUPPORT, blockAfter(`@utility ${name} {`))
      return BASES.map((base) => declarationOf(base, derived))
    })
    for (const other of others) expect(other).toEqual(first)
  })
  it('holds 0 for a md padding of 0 and 1 for any other, since a padding of 0 leaves no share to scale by', () => {
    for (const padding of Object.values(RADIUS_SHARES)) {
      expect(flat(NESTED)).toContain(
        `--structure-base-${padding}-held: round(tan(atan2(min(var(--structure-base-${padding}), var(--spacing)), var(--spacing))), 1 );`,
      )
    }
  })
  it('keeps an infinite radius base finite before it is scaled, since infinity times 0 draws a square corner', () => {
    expect(flat(NESTED)).toContain(
      '--structure-base-radius: min(var(--structure-md-radius, var(--structure-radius-base)), 9999px);',
    )
  })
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
    'publishes from structure-size-%s its two radii, height, padding, icon box and type to its children, never a value the child declares',
    (size) => {
      const utility = blockAfter(`@utility structure-size-${size} {`)
      for (const [css, received] of [
        [utility, [...SIZE_RECEIVED, ...TYPE_RECEIVED, STEP_RECEIVED, CASE_RECEIVED]],
        [blockAfter(ROUND_SUPPORT, utility), SIZE_RECEIVED],
      ] as const) {
        const publishing = blockAfter(CHILDREN, css)
        expect([...declaredIn(publishing)].sort()).toEqual([...received].sort())
        expect(flat(publishing)).toContain(`${ICON_RECEIVED}: var(--structure-${size}-icon-size,`)
        expect(publishing).not.toMatch(OWN_VALUE)
      }
    },
  )
  it.each(Object.entries(STEPS))(
    'publishes from structure-size-%s the step a child with no size takes, and to the children of that child the step they take and the one their parent took, each with the case of its text',
    (size, { child, next, parent }) => {
      const utility = blockAfter(`@utility structure-size-${size} {`)
      expect(flat(blockAfter(CHILDREN, utility))).toContain(
        `${STEP_RECEIVED}: ${child.step}; ${CASE_RECEIVED}: ${child.case};`,
      )
      expect(flat(blockAfter(GRANDCHILDREN, utility))).toBe(
        `${GRANDCHILDREN} --ui-next-step: ${next.step}; --ui-next-step-case: ${next.case}; --ui-parent-step: ${parent.step}; --ui-parent-step-case: ${parent.case}; }`,
      )
    },
  )
  it('publishes the step taken two levels down from the lg size alone, the one size with two steps below it', () => {
    const publishers = STRUCTURE_SIZES.filter((size) =>
      blockAfter(`@utility structure-size-${size} {`).includes(LAST_RECEIVED),
    )
    expect(publishers).toEqual(['lg'])
    expect(flat(blockAfter(GREAT_GRANDCHILDREN, blockAfter('@utility structure-size-lg {')))).toBe(
      `${GREAT_GRANDCHILDREN} ${LAST_RECEIVED}: 2; ${LAST_CASE_RECEIVED}: none; }`,
    )
  })
  it('declares in structure-nested every value a size declares, each one that of md or sm by the step it holds, with the override of that size read first', () => {
    const derived = blockAfter(ROUND_SUPPORT, NESTED)
    const staticPart = NESTED.slice(0, NESTED.indexOf(ROUND_SUPPORT))
    const ownOf = (css: string) =>
      [...declaredIn(css)].filter((name) => name.startsWith('--structure-') && !name.includes('-is-'))
    expect(ownOf(NESTED).sort()).toEqual(ownOf(blockAfter('@utility structure-size-sm {')).sort())
    expect(staticPart).toContain('--structure-is-md: calc(2 - var(--ui-step));')
    expect(staticPart).toContain('--structure-is-sm: calc(var(--ui-step) - 1);')
    for (const [value, override] of Object.entries(STRUCTURE_OVERRIDES)) {
      for (const css of [staticPart, derived]) {
        const declaration = declarationOf(`--structure-${value}`, css)
        for (const [size, { share }] of Object.entries(NESTED_SIZES)) {
          expect(declaration).toContain(`var(--structure-${size}-${override},`)
          expect(declaration).toContain(`* ${share}`)
        }
      }
    }
  })
  it('publishes from structure-nested the values of the size it took, read from the step the child holds, never a value the child declares', () => {
    for (const css of [NESTED, blockAfter(ROUND_SUPPORT, NESTED)]) {
      const publishing = blockAfter(CHILDREN, css)
      expect(publishing).not.toMatch(OWN_VALUE)
      for (const [name, override] of Object.entries(PUBLISHED_OVERRIDES)) {
        const declaration = declarationOf(name, publishing)
        for (const [size, { parentShare }] of Object.entries(NESTED_SIZES)) {
          expect(declaration).toContain(`var(--structure-${size}-${override},`)
          expect(declaration).toContain(`* ${parentShare}`)
        }
      }
    }
  })
  it('hands the next step down from structure-nested, so a chain with no size keeps stepping', () => {
    expect(flat(blockAfter(CHILDREN, NESTED))).toContain(
      `${STEP_RECEIVED}: var(--ui-next-step); ${CASE_RECEIVED}: var(--ui-next-step-case);`,
    )
    expect(flat(blockAfter(GRANDCHILDREN, NESTED))).toBe(
      `${GRANDCHILDREN} --ui-parent-step: var(${LAST_RECEIVED}); --ui-parent-step-case: var(${LAST_CASE_RECEIVED}); }`,
    )
  })
  it('passes each step one level further through the slots row, so a slot takes the step a child does', () => {
    const slots = blockAfter('@utility slots-parent {')
    const inherited = (names: string[]) => names.map((name) => `${name}: inherit;`).join(' ')
    expect(blockAfter(CHILDREN, slots)).toContain(`${STEP_RECEIVED}: inherit;`)
    expect(flat(blockAfter(GRANDCHILDREN, slots))).toBe(
      `${GRANDCHILDREN} ${inherited(GRANDCHILD_RECEIVED)} }`,
    )
    expect(flat(blockAfter(GREAT_GRANDCHILDREN, slots))).toBe(
      `${GREAT_GRANDCHILDREN} ${inherited([LAST_RECEIVED, LAST_CASE_RECEIVED])} }`,
    )
  })
  it.each(Object.entries(STRUCTURE_PUBLISHERS))(
    'publishes from %s-parent its exact values, and only the slots row passes an icon box, a type and the steps on',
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
  it.each([...SIZE_RECEIVED, ...OWN_TYPE, ...STRUCTURE_PUBLISHERS.slots])(
    'registers %s as a value of any syntax that does not inherit, so an element further down never reads it, and with no initial value, so nothing derives from one nobody published',
    (name) => {
      const registration = blockAfter(`@property ${name} {`)
      expect(registration).toContain("syntax: '*';")
      expect(registration).toContain('inherits: false;')
      expect(registration).not.toContain('initial-value')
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
