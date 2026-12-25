import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { themeContrast } from './themeContrast'
const THEME = readFileSync(join(import.meta.dirname, 'theme.css'), 'utf8')
const ROLES = ['main', 'accent', 'success', 'warning', 'error'] as const
const TONES = {
  light: 'white',
  lighter: 'white',
  lightest: 'white',
  dark: 'black',
  darker: 'black',
  darkest: 'black',
}
const FRACTIONS = {
  '--palette-mix-light': '36.36%',
  '--palette-mix-lighter': '63.64%',
  '--palette-mix-lightest': '90.91%',
  '--palette-mix-dark': '36.36%',
  '--palette-mix-darker': '63.64%',
  '--palette-mix-darkest': '90.91%',
}
type Declarations = Record<string, string>
type Fixture = { base: string; declarations?: Declarations; light?: Declarations; elsewhere?: string }
const blockOf = (declarations: Declarations) =>
  Object.entries(declarations)
    .map(([name, value]) => `${name}: ${value};`)
    .join('\n')
const rolesOf = (base: string) =>
  Object.fromEntries(
    ROLES.flatMap((role) => [
      [`--palette-${role}`, base],
      ...Object.entries(TONES).map(([tone, end]) => [
        `--palette-${role}-${tone}`,
        `color-mix(in srgb, var(--palette-${role}), ${end} var(--palette-${role}-mix-${tone}, var(--palette-mix-${tone})))`,
      ]),
    ]),
  )
const stylesheetOf = ({ base, declarations = {}, light = {}, elsewhere = '.lot' }: Fixture) => `
  /* a fixture theme */
  @theme {
    --palette-white: #fff;
    ${blockOf(FRACTIONS)}
    ${blockOf(rolesOf(base))}
    ${blockOf(declarations)}
  }
  @custom-variant light (@media (prefers-color-scheme: light));
  @layer base {
    @media (prefers-color-scheme: light) {
      :root {
        ${blockOf(light)}
      }
    }
    ${elsewhere} {
      --palette-main-lightest: #000000;
    }
  }
`
const inkOnPaper = (ink: string, paper: string): Fixture => ({
  base: '#D4AF37',
  declarations: { '--palette-error-lightest': paper, '--palette-error-darkest': ink },
})
describe('themeContrast', () => {
  it('measures each role in both schemes over the four variants that paint a background', () => {
    const ratios = themeContrast(stylesheetOf({ base: '#D4AF37' }))
    expect(Object.keys(ratios)).toEqual([...ROLES])
    for (const role of ROLES) {
      for (const scheme of ['dark', 'light'] as const) {
        expect(Object.keys(ratios[role][scheme])).toEqual(['layered', 'elevated', 'filled', 'tinted'])
      }
    }
  })
  it('reads the lightest tone of gold on its dark one as 4.54 at 4 elevenths, and 5.78 at 5', () => {
    const plain = themeContrast(stylesheetOf({ base: '#D4AF37' }))
    const moved = themeContrast(
      stylesheetOf({ base: '#D4AF37', declarations: { '--palette-main-mix-dark': '45.45%' } }),
    )
    expect(plain.main.dark.filled).toBeCloseTo(4.54, 2)
    expect(moved.main.dark.filled).toBeCloseTo(5.78, 2)
    expect(moved.accent.dark.filled).toBeCloseTo(plain.accent.dark.filled, 10)
  })
  it('reads layered and tinted as the same ratio in both schemes, since each swaps its two tones', () => {
    const { main } = themeContrast(stylesheetOf({ base: '#D4AF37' }))
    expect(main.dark.layered).toBeCloseTo(main.light.layered, 10)
    expect(main.dark.tinted).toBeCloseTo(main.light.tinted, 10)
  })
  it('measures the light elevated text on white, the one ground that is no tone of the role', () => {
    const { main } = themeContrast(
      stylesheetOf({
        base: '#D4AF37',
        declarations: { '--palette-white': 'var(--palette-main-darkest)' },
      }),
    )
    expect(main.light.elevated).toBeCloseTo(1, 10)
    expect(main.dark.elevated).toBeGreaterThan(4.5)
  })
  it('measures black on white as 21 whether the stylesheet writes a keyword or a three-digit hex', () => {
    expect(themeContrast(stylesheetOf(inkOnPaper('black', 'white'))).error.dark.layered).toBeCloseTo(
      21,
      6,
    )
    expect(themeContrast(stylesheetOf(inkOnPaper('#000', '#fff'))).error.dark.layered).toBeCloseTo(
      21,
      6,
    )
  })
  it.each(['oklch(1 0 0)', 'oklch(100% 0 0)', 'oklch(1 0 0deg)', 'oklch(100% 0 none)'])(
    'reads the achromatic %s as white',
    (white) => {
      expect(themeContrast(stylesheetOf(inkOnPaper('black', white))).error.light.layered).toBeCloseTo(
        21,
        6,
      )
    },
  )
  it('reads the lightness of an achromatic oklch() the same as a number and as a percentage', () => {
    const asNumber = themeContrast(stylesheetOf(inkOnPaper('oklch(0.15 0 0)', 'white')))
    const asPercentage = themeContrast(stylesheetOf(inkOnPaper('oklch(15% 0 0deg)', 'white')))
    expect(asNumber.error.dark.layered).toBeCloseTo(asPercentage.error.dark.layered, 10)
    expect(asNumber.error.dark.layered).toBeGreaterThan(17)
  })
  it('reads the light scheme from its media query and leaves the dark default as declared', () => {
    const plain = themeContrast(stylesheetOf({ base: '#D4AF37' }))
    const overridden = themeContrast(
      stylesheetOf({ base: '#D4AF37', light: { '--palette-main-darkest': 'black' } }),
    )
    expect(overridden.main.dark).toEqual(plain.main.dark)
    expect(overridden.main.light.layered).toBeGreaterThan(plain.main.light.layered)
  })
  it('ignores a declaration under a selector other than the root', () => {
    const scoped = themeContrast(stylesheetOf({ base: '#D4AF37' }))
    const onTheRoot = themeContrast(stylesheetOf({ base: '#D4AF37', elsewhere: ':root' }))
    expect(scoped.main.dark.layered).toBeGreaterThan(15)
    expect(onTheRoot.main.dark.layered).toBeLessThan(2)
  })
  it.each([
    '/* the brand */',
    "/* the product's brand */",
    '@source "./*.tsx"; /* the brand */',
    '.lot::before { content: "\\""; } /* the brand */',
  ])(
    'reads the bases of an entry that opens with %s after the package theme, whose source line holds the opening of a comment',
    (opening) => {
      const entry = ':root { --palette-main: #ffffff; }'
      const plain = themeContrast(`${THEME}${entry}`)
      expect(plain.main.dark.filled).toBeLessThan(4.5)
      expect(themeContrast(`${THEME}${opening}\n${entry}`)).toEqual(plain)
    },
  )
  it.each([':root, :host', ':root,:host', 'html', '@theme static', '@theme inline', '@layer theme'])(
    'reads a base a product sets under %s, rather than keeping the ratio of the default theme',
    (opening) => {
      const block = opening.startsWith('@layer')
        ? `${opening} { :root { --palette-main: #ffffff; } }`
        : `${opening} { --palette-main: #ffffff; }`
      expect(themeContrast(`${THEME}${block}`)).toEqual(
        themeContrast(`${THEME}:root { --palette-main: #ffffff; }`),
      )
    },
  )
  it.each([
    ['(prefers-color-scheme:light)', true],
    ['screen and (prefers-color-scheme: light)', true],
    ['(prefers-color-scheme: light) and (prefers-contrast: more)', false],
    ['print and (prefers-color-scheme: light)', false],
    ['not (prefers-color-scheme: light)', false],
  ])('takes the light scheme from the query %s: %s', (query, applies) => {
    const plain = themeContrast(THEME)
    const queried = themeContrast(
      `${THEME}@media ${query} { :root { --palette-main-lightest: #808080; } }`,
    )
    expect(queried.main.dark).toEqual(plain.main.dark)
    expect(queried.main.light.layered < plain.main.light.layered).toBe(applies)
  })
  it('names the declaration whose colour form it cannot read', () => {
    expect(() => themeContrast(stylesheetOf({ base: 'rgb(212 175 55)' }))).toThrow(
      /--palette-main holds rgb/,
    )
  })
  it('refuses a chromatic oklch() with the name of its declaration', () => {
    expect(() => themeContrast(stylesheetOf({ base: 'oklch(0.78 0.12 85)' }))).toThrow(
      /--palette-main holds oklch\(0\.78 0\.12 85\)/,
    )
  })
  it('refuses an oklch() with no chroma written, rather than reading the gap as zero', () => {
    expect(() => themeContrast(stylesheetOf({ base: 'oklch(0.5)' }))).toThrow(
      /--palette-main holds oklch\(0\.5\)/,
    )
  })
  it('names a reference the stylesheet never declares', () => {
    const declarations = { '--palette-main-dark': 'var(--palette-main-deepest)' }
    expect(() => themeContrast(stylesheetOf({ base: '#D4AF37', declarations }))).toThrow(
      /--palette-main-dark reads --palette-main-deepest/,
    )
  })
  it('refuses a mix in a space other than srgb, since the blend it reports is per sRGB channel', () => {
    const declarations = { '--palette-main-dark': 'color-mix(in oklab, var(--palette-main), black)' }
    expect(() => themeContrast(stylesheetOf({ base: '#D4AF37', declarations }))).toThrow(
      /--palette-main-dark mixes in oklab/,
    )
  })
})
