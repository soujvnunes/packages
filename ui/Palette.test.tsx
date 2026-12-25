import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { PALETTE_COLORS, PALETTE_VARIANTS, Palette, type PaletteStateful } from './Palette'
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
const STATEFUL_PAIRS = [
  ['data-state="true"', 'data-[state=true]:', { data: { state: true } }],
  ['data-state="active"', 'data-[state=active]:', { data: { state: 'active' } }],
  ['data-state="on"', 'data-[state=on]:', { data: { state: 'on' } }],
  ['data-state="open"', 'data-[state=open]:', { data: { state: 'open' } }],
  ['data-state="checked"', 'data-[state=checked]:', { data: { state: 'checked' } }],
  ['aria-selected', 'aria-selected:', { aria: { selected: true } }],
  ['aria-pressed', 'aria-pressed:', { aria: { pressed: true } }],
  ['aria-current', 'aria-[current]:not-aria-[current=false]:', { aria: { current: true } }],
  ['aria-checked', 'aria-checked:', { aria: { checked: true } }],
  ['aria-expanded', 'aria-expanded:', { aria: { expanded: true } }],
] as const satisfies readonly (readonly [string, string, PaletteStateful])[]
const toneOf = (color: Color, tone: string) =>
  tone === 'white' ? '(--palette-white)' : `(--palette-${color}-${tone})`
const paintOf = (color: Color, variant: Variant, state = '') =>
  Object.entries(TABLE[variant]).flatMap(([scheme, [background, text]]) => {
    const prefix = `${scheme === 'light' ? 'light:' : ''}${state}`
    return [
      ...(background ? [`${prefix}bg-${toneOf(color, background)}`] : []),
      `${prefix}text-${toneOf(color, text)}`,
    ]
  })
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
    const border = variant === 'outlined' ? ['border', `border-${color}`] : []
    expect(classesOf(rootOf(container))).toEqual([...paintOf(color, variant), ...border].sort())
  })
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
  it.each(STATEFUL_PAIRS)(
    'paints the filled tones of each colour while the element carries %s',
    (_, prefix, stateful) => {
      for (const color of PALETTE_COLORS) {
        const { container } = render(
          <Palette color={color} variant="layered" stateful={stateful}>
            Lot 12
          </Palette>,
        )
        expect(classesOf(rootOf(container))).toEqual(
          [...paintOf(color, 'layered'), ...paintOf(color, 'filled', prefix)].sort(),
        )
        cleanup()
      }
    },
  )
  it.each(STATEFUL_PAIRS)(
    'clears the border of an outlined element while it carries %s, since filled draws none',
    (_, prefix, stateful) => {
      const { container } = render(
        <Palette color="accent" variant="outlined" stateful={stateful}>
          Lot 12
        </Palette>,
      )
      expect(classesOf(rootOf(container))).toContain(`${prefix}border-transparent`)
    },
  )
  it('paints the pairs the contrast check measures, so the classes and the check cannot drift apart', () => {
    const measured = Object.entries(PALETTE_PAIRS).map(([variant, { dark, light }]) => [
      variant,
      { dark: [dark.background, dark.text], light: [light.background, light.text] },
    ])
    const painted = Object.entries(TABLE).filter(([, { dark }]) => dark[0] !== null)
    expect(measured).toEqual(painted)
  })
  it('paints only the state of a Palette that names a colour and no variant', () => {
    const { container } = render(
      <Palette color="error" stateful={{ aria: { pressed: true } }}>
        Lot 12
      </Palette>,
    )
    expect(classesOf(rootOf(container))).toEqual(paintOf('error', 'filled', 'aria-pressed:').sort())
  })
  it('sets no attribute for the state it answers to, since the owner of the state does', () => {
    const { container } = render(
      <Palette color="main" variant="filled" responsive stateful={{ aria: { selected: true } }}>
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
      <Palette asChild color="main" variant="tinted" stateful={{ aria: { selected: true } }}>
        <button type="button" role="tab" aria-selected>
          Bids
        </button>
      </Palette>,
    )
    const tab = screen.getByRole('tab', { name: 'Bids', selected: true })
    expect(classesOf(tab)).toEqual(
      [...paintOf('main', 'tinted'), ...paintOf('main', 'filled', 'aria-selected:')].sort(),
    )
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
  it('hands its ref to the root as a plain prop', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(<Palette ref={ref}>Lot 12</Palette>)
    expect(ref.current).toBe(rootOf(container))
  })
})
