import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import {
  PALETTE_COLORS,
  PALETTE_VARIANTS,
  Palette,
  type PaletteStateful,
  type PaletteVariant,
} from './Palette'
import { PALETTE_STATES } from './paletteStates'
import { PALETTE_PAIRS } from './themeContrast'
const TABLE = {
  layered: { dark: ['darkest', 'lightest'], light: ['lightest', 'darkest'] },
  elevated: { dark: ['darker', 'lightest'], light: ['white', 'darkest'] },
  filled: { dark: ['dark', 'lightest'], light: ['light', 'darkest'] },
  tinted: { dark: ['darker', 'lighter'], light: ['lighter', 'darker'] },
  flattened: { dark: [null, 'light'], light: [null, 'dark'] },
  outlined: { dark: [null, 'light'], light: [null, 'dark'] },
} as const
type Color = (typeof PALETTE_COLORS)[number]
type Variant = keyof typeof TABLE
const CELLS = PALETTE_COLORS.flatMap((color) =>
  PALETTE_VARIANTS.map((variant) => [color, variant] as const),
)
const DATA_VALUES = [
  'true',
  'active',
  'on',
  'open',
  'checked',
  'false',
  'inactive',
  'off',
  'closed',
  'unchecked',
] as const
type AriaVariants = Partial<Record<'true' | 'false', PaletteVariant>>
const ARIA_STATEFUL = {
  selected: (variants) => ({ aria: { selected: variants } }),
  pressed: (variants) => ({ aria: { pressed: variants } }),
  current: (variants) => ({ aria: { current: variants } }),
  checked: (variants) => ({ aria: { checked: variants } }),
  expanded: (variants) => ({ aria: { expanded: variants } }),
} satisfies Record<string, (variants: AriaVariants) => PaletteStateful>
const TRUE_PREFIXES = new Map([['current', 'aria-[current]:not-aria-[current=false]:']])
const trueOf = (attribute: string) => TRUE_PREFIXES.get(attribute) ?? `aria-${attribute}:`
const carriedOf = (attribute: string) => `[aria-${attribute}]:not([aria-${attribute}=false])`
const falseOf = (attribute: string) => `not-[${carriedOf(attribute)}]:`
type StateRow = readonly [string, string, (variant: PaletteVariant) => PaletteStateful]
const STATES = [
  ...DATA_VALUES.map((value): StateRow => [
    `data-${value}`,
    `data-[state=${value}]:`,
    (variant) => ({ data: { state: { [value]: variant } } }),
  ]),
  ...Object.entries(ARIA_STATEFUL).flatMap(([attribute, statefulOf]): StateRow[] => [
    [`aria-${attribute}-true`, trueOf(attribute), (variant) => statefulOf({ true: variant })],
    [`aria-${attribute}-false`, falseOf(attribute), (variant) => statefulOf({ false: variant })],
  ]),
]
const toneOf = (color: Color, tone: string) =>
  tone === 'white' ? '(--palette-white)' : `(--palette-${color}-${tone})`
const FORCED = 'forced-colors:not-focus-visible:not-has-focus-visible:'
const lineOf = (color: Color, state: string) =>
  ['inset-ring', `inset-ring-${color}`, `${FORCED}outline-1`, `${FORCED}-outline-offset-1`].map(
    (name) => `${state}${name}`,
  )
const paintOf = (color: Color, variant: Variant, state = '') => [
  ...Object.entries(TABLE[variant]).flatMap(([scheme, [background, text]]) => {
    const prefix = `${scheme === 'light' ? 'light:' : ''}${state}`
    return [
      ...(background ? [`${prefix}bg-${toneOf(color, background)}`] : []),
      `${prefix}text-${toneOf(color, text)}`,
    ]
  }),
  ...(variant === 'outlined' ? lineOf(color, state) : []),
]
const classesOf = (element: Element | null) =>
  (element?.getAttribute('class')?.split(' ') ?? []).filter(Boolean).sort()
const rootOf = (container: HTMLElement) => {
  const root = container.firstElementChild
  if (!root) throw new Error('The palette root is missing.')
  return root
}
afterEach(cleanup)
describe('Palette', () => {
  it('sets no class with no prop, nor with every prop null or undefined', () => {
    const { container, rerender } = render(<Palette>Lot 12</Palette>)
    expect(rootOf(container).hasAttribute('class')).toBe(false)
    rerender(
      <Palette color={null} variant={null} responsive={null} stateful={null}>
        Lot 12
      </Palette>,
    )
    expect(rootOf(container).hasAttribute('class')).toBe(false)
    rerender(
      <Palette color={undefined} variant={undefined} responsive={undefined} stateful={undefined}>
        Lot 12
      </Palette>,
    )
    expect(rootOf(container).hasAttribute('class')).toBe(false)
  })
  it.each(PALETTE_COLORS)('paints nothing for the colour %s with no variant', (color) => {
    const { container } = render(<Palette color={color}>Lot 12</Palette>)
    expect(rootOf(container).hasAttribute('class')).toBe(false)
  })
  it.each(PALETTE_VARIANTS)('paints nothing for the %s variant with no colour', (variant) => {
    const { container } = render(<Palette variant={variant}>Lot 12</Palette>)
    expect(rootOf(container).hasAttribute('class')).toBe(false)
  })
  it.each(CELLS)('paints %s %s with the tones of the table in both schemes', (color, variant) => {
    const { container } = render(
      <Palette color={color} variant={variant}>
        Lot 12
      </Palette>,
    )
    expect(classesOf(rootOf(container))).toEqual(paintOf(color, variant).sort())
  })
  it.each(PALETTE_COLORS)(
    'draws the line of an outlined %s element with no border, which would add to its size',
    (color) => {
      const { container } = render(
        <Palette color={color} variant="outlined">
          Lot 12
        </Palette>,
      )
      const classes = classesOf(rootOf(container))
      expect(classes).toEqual(expect.arrayContaining(lineOf(color, '')))
      expect(classes.filter((name) => /(^|:)border/.test(name))).toEqual([])
    },
  )
  it.each(PALETTE_COLORS)(
    'lays the 10 step of %s on hover and the 20 step on press over the paint, and outlines the focus at 60',
    (color) => {
      const { container } = render(
        <Palette color={color} variant="filled" responsive>
          Lot 12
        </Palette>,
      )
      const classes = classesOf(rootOf(container))
      expect(classes).toEqual(expect.arrayContaining(paintOf(color, 'filled')))
      expect(classes).toEqual(
        expect.arrayContaining([
          `hover:from-${color}-10`,
          `hover:to-${color}-10`,
          `active:from-${color}-20`,
          `active:to-${color}-20`,
          `focus-visible:outline-${color}-60`,
          'focus-visible:outline-2',
        ]),
      )
      expect(classes.filter((name) => /^(hover|active):bg-/.test(name))).toEqual([])
    },
  )
  it('dims a disabled element to 40 and takes the pointer off it when responsive', () => {
    const { container } = render(
      <Palette color="main" variant="tinted" responsive aria-disabled>
        Lot 12
      </Palette>,
    )
    expect(classesOf(rootOf(container))).toEqual(
      expect.arrayContaining([
        'disabled:opacity-40',
        'disabled:pointer-events-none',
        'aria-disabled:opacity-40',
        'aria-disabled:pointer-events-none',
      ]),
    )
  })
  it.each([undefined, null, false])(
    'shows no pointer or focus state when responsive is %s',
    (value) => {
      const { container } = render(
        <Palette color="main" variant="tinted" responsive={value}>
          Lot 12
        </Palette>,
      )
      expect(classesOf(rootOf(container))).toEqual(paintOf('main', 'tinted').sort())
    },
  )
  it.each(STATES)(
    'paints under %s what each variant paints as a prop, in every colour and both schemes',
    (_, prefix, statefulOf) => {
      for (const [color, variant] of CELLS) {
        const { container } = render(
          <Palette color={color} stateful={statefulOf(variant)}>
            Lot 12
          </Palette>,
        )
        expect(classesOf(rootOf(container))).toEqual(paintOf(color, variant, prefix).sort())
        cleanup()
      }
    },
  )
  it('holds no state outside the closed list, since a product compiles every class of the table', () => {
    expect(Object.keys(PALETTE_STATES).sort()).toEqual(STATES.map(([state]) => state).sort())
  })
  it('paints each value the object names in its own variant, and adds no class for a value it leaves out', () => {
    const { container, rerender } = render(
      <Palette color="main" stateful={{ data: { state: { on: 'filled', off: 'outlined' } } }}>
        Lot 12
      </Palette>,
    )
    const on = paintOf('main', 'filled', 'data-[state=on]:')
    const off = paintOf('main', 'outlined', 'data-[state=off]:')
    expect(classesOf(rootOf(container))).toEqual([...on, ...off].sort())
    rerender(
      <Palette color="main" stateful={{ data: { state: { on: 'filled' } } }}>
        Lot 12
      </Palette>,
    )
    expect(classesOf(rootOf(container))).toEqual([...on].sort())
  })
  it.each([
    ['no value of data-state', { data: { state: {} } }],
    ['no value of an aria attribute', { aria: { checked: {}, pressed: undefined } }],
    ['no variant for the value it names', { data: { state: { on: undefined } } }],
  ] satisfies [string, PaletteStateful][])('paints nothing for an object with %s', (_, stateful) => {
    const { container } = render(
      <Palette color="main" stateful={stateful}>
        Lot 12
      </Palette>,
    )
    expect(rootOf(container).hasAttribute('class')).toBe(false)
  })
  it.each(Object.keys(ARIA_STATEFUL))(
    'matches aria-%s at false and an element without it under the false key, so mixed paints nothing',
    (attribute) => {
      const selector = `:not(${carriedOf(attribute)})`
      const element = document.createElement('div')
      expect(element.matches(selector)).toBe(true)
      element.setAttribute(`aria-${attribute}`, 'false')
      expect(element.matches(selector)).toBe(true)
      for (const value of ['true', 'mixed', 'page']) {
        element.setAttribute(`aria-${attribute}`, value)
        expect(element.matches(selector)).toBe(false)
      }
    },
  )
  it('adds the steps of responsive beside the classes of a state, and no hover or press ground', () => {
    const { container, rerender } = render(
      <Palette color="accent" responsive>
        Lot 12
      </Palette>,
    )
    const steps = classesOf(rootOf(container))
    rerender(
      <Palette color="accent" responsive stateful={{ aria: { checked: { true: 'filled' } } }}>
        Lot 12
      </Palette>,
    )
    const classes = classesOf(rootOf(container))
    expect(steps).toContain('hover:from-accent-10')
    expect(classes).toEqual([...steps, ...paintOf('accent', 'filled', 'aria-checked:')].sort())
    expect(classes.filter((name) => /^(hover|active):bg-/.test(name))).toEqual([])
  })
  it('refuses variant beside stateful in its types, from either side, and takes an empty one', () => {
    const named = { variant: 'filled' } as const
    const answering: { stateful: PaletteStateful } = {
      stateful: { aria: { checked: { true: 'filled' } } },
    }
    const taken = [
      <Palette key="null variant" {...answering} variant={null} />,
      <Palette key="undefined variant" {...answering} variant={undefined} />,
      <Palette key="null stateful" {...named} stateful={null} />,
      <Palette key="undefined stateful" {...named} stateful={undefined} />,
    ]
    const refused = [
      // @ts-expect-error the object names a variant per state, so no variant stands beside it
      <Palette key="variant" {...answering} variant="filled" />,
      // @ts-expect-error an element with a variant paints it in every state, so it names no state
      <Palette key="stateful" {...named} stateful={answering.stateful} />,
    ]
    expect([taken.length, refused.length]).toEqual([4, 2])
  })
  it('paints the pairs the contrast check measures, so the classes and the check cannot drift apart', () => {
    const measured = Object.entries(PALETTE_PAIRS).map(([variant, { dark, light }]) => [
      variant,
      { dark: [dark.background, dark.text], light: [light.background, light.text] },
    ])
    const painted = Object.entries(TABLE).filter(([, { dark }]) => dark[0] !== null)
    expect(measured).toEqual(painted)
  })
  it('paints only the states of a Palette that names a colour and no variant', () => {
    const { container } = render(
      <Palette color="error" stateful={{ aria: { pressed: { true: 'filled', false: 'tinted' } } }}>
        Lot 12
      </Palette>,
    )
    expect(classesOf(rootOf(container))).toEqual(
      [
        ...paintOf('error', 'filled', 'aria-pressed:'),
        ...paintOf('error', 'tinted', falseOf('pressed')),
      ].sort(),
    )
  })
  it('sets no attribute for the state it answers to, since the owner of the state does', () => {
    const { container } = render(
      <Palette color="main" responsive stateful={{ aria: { selected: { true: 'filled' } } }}>
        Lot 12
      </Palette>,
    )
    expect(rootOf(container).getAttributeNames().sort()).toEqual(['class', 'data-slot'])
  })
  it('renders a div with the palette slot, and a data-slot the caller passes wins', () => {
    const { container, rerender } = render(<Palette>Lot 12</Palette>)
    expect(rootOf(container).tagName).toBe('DIV')
    expect(rootOf(container).getAttribute('data-slot')).toBe('palette')
    rerender(<Palette data-slot="lot">Lot 12</Palette>)
    expect(rootOf(container).getAttribute('data-slot')).toBe('lot')
  })
  it('paints the child it wraps with asChild, which keeps its element and its attributes', () => {
    render(
      <Palette asChild color="main" stateful={{ aria: { selected: { true: 'filled' } } }}>
        <button type="button" role="tab" aria-selected>
          Bids
        </button>
      </Palette>,
    )
    const tab = screen.getByRole('tab', { name: 'Bids', selected: true })
    expect(classesOf(tab)).toEqual(paintOf('main', 'filled', 'aria-selected:').sort())
    expect(tab.parentElement?.querySelector('div')).toBeNull()
  })
  it('lets a class the caller or the child passes replace its own of the same group', () => {
    const { container, rerender } = render(
      <Palette color="main" variant="layered" className="bg-backdrop">
        Lot 12
      </Palette>,
    )
    expect(classesOf(rootOf(container))).toContain('bg-backdrop')
    expect(classesOf(rootOf(container))).not.toContain('bg-(--palette-main-darkest)')
    rerender(
      <Palette asChild color="main" variant="layered">
        <main className="bg-backdrop">Lot 12</main>
      </Palette>,
    )
    expect(classesOf(rootOf(container))).toContain('bg-backdrop')
    expect(classesOf(rootOf(container))).not.toContain('bg-(--palette-main-darkest)')
  })
  it('lets a class written under the attribute of a state replace the paint of that state alone', () => {
    const { container } = render(
      <Palette
        color="main"
        stateful={{ aria: { pressed: { true: 'layered', false: 'layered' } } }}
        className="bg-backdrop aria-pressed:bg-backdrop"
      />,
    )
    const classes = classesOf(rootOf(container))
    expect(classes).toContain('aria-pressed:bg-backdrop')
    expect(classes).not.toContain('aria-pressed:bg-(--palette-main-darkest)')
    expect(classes).toContain(`${falseOf('pressed')}bg-(--palette-main-darkest)`)
  })
  it('hands its ref to the root as a plain prop', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(<Palette ref={ref}>Lot 12</Palette>)
    expect(ref.current).toBe(rootOf(container))
  })
})
