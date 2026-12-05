import { describe, expect, it } from 'vitest'
import { themeContrast } from './themeContrast'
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
type Fixture = { base: string; on?: string; declarations?: Declarations; light?: Declarations }
const blockOf = (declarations: Declarations) =>
  Object.entries(declarations)
    .map(([name, value]) => `${name}: ${value};`)
    .join('\n')
const rolesOf = (base: string, on: string) =>
  Object.fromEntries(
    ROLES.flatMap((role) => [
      [`--palette-${role}`, base],
      ...Object.entries(TONES).map(([tone, end]) => [
        `--palette-${role}-${tone}`,
        `color-mix(in srgb, var(--palette-${role}), ${end} var(--palette-${role}-mix-${tone}, var(--palette-mix-${tone})))`,
      ]),
      [`--palette-${role}-on`, on.replace('<role>', role)],
      [`--color-${role}-text`, `var(--palette-${role}-light)`],
    ]),
  )
const lightTextOf = () =>
  Object.fromEntries(ROLES.map((role) => [`--color-${role}-text`, `var(--palette-${role}-dark)`]))
const stylesheetOf = ({
  base,
  on = 'var(--palette-<role>-darker)',
  declarations = {},
  light = {},
}: Fixture) => `
  /* a fixture theme */
  @theme {
    ${blockOf(FRACTIONS)}
    ${blockOf(rolesOf(base, on))}
    --color-surface: var(--palette-main-darker);
    --color-background: var(--palette-main-darkest);
    ${blockOf(declarations)}
  }
  @layer base {
    @media (prefers-color-scheme: light) {
      :root {
        ${blockOf(lightTextOf())}
        --color-surface: var(--palette-main-lighter);
        --color-background: var(--palette-main-lightest);
        ${blockOf(light)}
      }
    }
    [data-tone='main'] {
      --color-main-text: #ffffff;
    }
  }
`
describe('themeContrast', () => {
  it('reads the dark tone at 4 elevenths of gold as 4.54 on the lightest tone and 3.74 on the lighter one', () => {
    const { main } = themeContrast(stylesheetOf({ base: '#D4AF37' }))
    expect(main.light.page).toBeCloseTo(4.54, 2)
    expect(main.light.surface).toBeCloseTo(3.74, 2)
  })
  it('moves the gold dark tone to 5 elevenths through the role fraction, so both light grounds pass', () => {
    const { main } = themeContrast(
      stylesheetOf({ base: '#D4AF37', declarations: { '--palette-main-mix-dark': '45.45%' } }),
    )
    expect(main.light.page).toBeGreaterThanOrEqual(4.5)
    expect(main.light.surface).toBeGreaterThanOrEqual(4.5)
  })
  it('reads the darker tone of teal on its base as just under 4.5, so darker is no pick there', () => {
    const { accent } = themeContrast(stylesheetOf({ base: '#14b8a6' }))
    expect(accent.on).toBeCloseTo(4.497, 3)
    expect(accent.on).toBeLessThan(4.5)
  })
  it('measures black on white as 21 whether the stylesheet writes a keyword or a three-digit hex', () => {
    expect(themeContrast(stylesheetOf({ base: 'black', on: 'white' })).error.on).toBeCloseTo(21, 6)
    expect(themeContrast(stylesheetOf({ base: '#fff', on: '#000' })).error.on).toBeCloseTo(21, 6)
  })
  it.each(['oklch(1 0 0)', 'oklch(100% 0 0)', 'oklch(1 0 0deg)', 'oklch(100% 0 none)'])(
    'reads the achromatic %s as white',
    (white) => {
      expect(themeContrast(stylesheetOf({ base: 'black', on: white })).success.on).toBeCloseTo(21, 6)
    },
  )
  it('reads the lightness of an achromatic oklch() the same as a number and as a percentage', () => {
    const asNumber = themeContrast(stylesheetOf({ base: 'white', on: 'oklch(0.15 0 0)' })).main.on
    const asPercentage = themeContrast(stylesheetOf({ base: 'white', on: 'oklch(15% 0 0deg)' })).main.on
    expect(asNumber).toBeCloseTo(asPercentage, 10)
    expect(asNumber).toBeGreaterThan(17)
  })
  it('reads the light scheme from its media query and leaves the dark default as declared', () => {
    const fixture = { base: '#D4AF37' }
    const plain = themeContrast(stylesheetOf(fixture))
    const overridden = themeContrast(
      stylesheetOf({ ...fixture, light: { '--color-main-text': 'black' } }),
    )
    expect(overridden.main.dark).toEqual(plain.main.dark)
    expect(overridden.main.light.page).toBeGreaterThan(plain.main.light.page)
  })
  it('ignores a declaration under a selector other than the root, such as a tone block', () => {
    const stylesheet = stylesheetOf({ base: '#D4AF37' })
    const onTheRoot = stylesheet.replace("[data-tone='main']", ':root')
    expect(themeContrast(stylesheet).main.dark.page).not.toBeCloseTo(
      themeContrast(onTheRoot).main.dark.page,
      1,
    )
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
    expect(() =>
      themeContrast(stylesheetOf({ base: '#D4AF37', on: 'var(--palette-<role>-deepest)' })),
    ).toThrow(/--palette-main-on reads --palette-main-deepest/)
  })
  it('refuses a mix in a space other than srgb, since the blend it reports is per sRGB channel', () => {
    expect(() =>
      themeContrast(
        stylesheetOf({ base: '#D4AF37', on: 'color-mix(in oklab, var(--palette-<role>), black)' }),
      ),
    ).toThrow(/--palette-main-on mixes in oklab/)
  })
})
