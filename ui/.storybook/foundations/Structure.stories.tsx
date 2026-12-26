import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Icon, type IconNode } from '../../Icon'
import { Palette } from '../../Palette'
import { STRUCTURE_SHAPES, STRUCTURE_SIZES, Structure } from '../../Structure'
import type { StructureShape, StructureSize } from '../../Structure'
import { Typography } from '../../Typography'
import { DrawnStructure } from './DrawnStructure'
import { FoundationsPanel } from './FoundationsPanel'
const CLOSE: IconNode = [['path', { d: 'M18 6 6 18M6 6l12 12', key: 'close' }]]
const SHAPES = {
  square: {
    use: 'A button that holds one icon.',
    radii: { sm: 12, md: 20, lg: 32 },
    className: undefined,
  },
  wide: {
    use: 'A chip, a button, an input or a bar: one row, as wide as what it holds.',
    radii: { sm: 12, md: 20, lg: 32 },
    className: undefined,
  },
  standard: {
    use: 'A card or a message: a column, as high as what it holds.',
    radii: { sm: 12, md: 16, lg: 24 },
    className: 'size-64 justify-center',
  },
} as const satisfies Record<
  StructureShape,
  { use: string; radii: Record<StructureSize, number>; className: string | undefined }
>
const NESTINGS = {
  'sm-in-md': { label: 'sm in md', shape: 'wide', outer: 'md', inner: 'sm', place: 'child' },
  'md-in-lg': { label: 'md in lg', shape: 'wide', outer: 'lg', inner: 'md', place: 'child' },
  'sm-in-standard': {
    label: 'sm in a standard md',
    shape: 'standard',
    outer: 'md',
    inner: 'sm',
    place: 'child',
  },
  'sm-in-standard-slot': {
    label: 'sm in a slot of a standard md',
    shape: 'standard',
    outer: 'md',
    inner: 'sm',
    place: 'slot',
  },
  'md-in-standard': {
    label: 'md in a standard lg',
    shape: 'standard',
    outer: 'lg',
    inner: 'md',
    place: 'child',
  },
  'md-two-levels-down': {
    label: 'md under a plain element in lg',
    shape: 'wide',
    outer: 'lg',
    inner: 'md',
    place: 'grandchild',
  },
} as const satisfies Record<
  string,
  {
    label: string
    shape: StructureShape
    outer: StructureSize
    inner: StructureSize
    place: 'child' | 'slot' | 'grandchild'
  }
>
type Nesting = keyof typeof NESTINGS
const NESTING_IDS = Object.keys(NESTINGS) as readonly Nesting[]
const NESTED_RADII = {
  default: {
    'sm-in-md': { parent: 20, child: 12 },
    'md-in-lg': { parent: 32, child: 20 },
    'sm-in-standard': { parent: 16, child: 4 },
    'sm-in-standard-slot': { parent: 16, child: 4 },
    'md-in-standard': { parent: 24, child: 8 },
    'md-two-levels-down': { parent: 32, child: 20 },
  },
  base48: {
    'sm-in-md': { parent: 24, child: 14 },
    'md-in-lg': { parent: 40, child: 26 },
    'sm-in-standard': { parent: 20, child: 8 },
    'sm-in-standard-slot': { parent: 20, child: 8 },
    'md-in-standard': { parent: 32, child: 16 },
    'md-two-levels-down': { parent: 40, child: 24 },
  },
} as const satisfies Record<string, Record<Nesting, Record<'parent' | 'child', number>>>
type Base = keyof typeof NESTED_RADII
type StructureVariables = React.CSSProperties &
  Partial<
    Record<'--structure-height-base' | '--structure-radius-base' | '--structure-md-height', string>
  >
const BASE_48: StructureVariables = {
  '--structure-height-base': '3rem',
  '--structure-radius-base': '1.5rem',
}
const MD_44: StructureVariables = { '--structure-md-height': '2.75rem' }
const BASES = {
  default: { label: 'Nested corners at the default bases', style: undefined },
  base48: { label: 'Nested corners at a height base of 48 and a radius base of 24', style: BASE_48 },
} satisfies Record<Base, { label: string; style: React.CSSProperties | undefined }>
const CHAINS = {
  default: { label: 'Default', style: undefined, heights: { lg: 64, md: 40, sm: 24 } },
  base48: { label: 'Base of 48', style: BASE_48, heights: { lg: 76, md: 48, sm: 28 } },
  md44: { label: 'md of 44', style: MD_44, heights: { lg: 64, md: 44, sm: 24 } },
} as const
const CHAIN_IDS = Object.keys(CHAINS) as readonly (keyof typeof CHAINS)[]
const radiusOf = (element: Element) => getComputedStyle(element).borderTopLeftRadius
const heightOf = (element: Element) => getComputedStyle(element).height
const pixels = (value: number) => `${value}px`
const meta = { title: 'Foundations/Structure' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
const Quiet = ({ children }: { children: React.ReactNode }) => (
  <Palette asChild color="main" variant="flattened">
    <Typography asChild variant="footnote">
      <span>{children}</span>
    </Typography>
  </Palette>
)
const Nested = ({ id }: { id: Nesting }) => {
  const { shape, outer, inner, place } = NESTINGS[id]
  const child = (
    <DrawnStructure shape="wide" size={inner} variant="filled" data-testid={`${id}-child`}>
      <span className="text-footnote">{inner}</span>
    </DrawnStructure>
  )
  const content = { child, slot: null, grandchild: <span>{child}</span> }
  return (
    <DrawnStructure
      shape={shape}
      size={outer}
      variant="layered"
      leftSlot={place === 'slot' ? child : undefined}
      className="shrink-0"
      data-testid={`${id}-parent`}>
      {content[place]}
    </DrawnStructure>
  )
}
const NestedRadii = ({ base }: { base: Base }) => (
  <FoundationsPanel label={BASES[base].label} style={BASES[base].style}>
    <ul className="grid grid-cols-1 gap-16 lg:grid-cols-3">
      {NESTING_IDS.map((id) => (
        <li key={id} className="flex items-center gap-12">
          <Nested id={id} />
          <p className="flex flex-col text-footnote">
            {NESTINGS[id].label}
            <Quiet>
              {NESTED_RADII[base][id].parent}, then {NESTED_RADII[base][id].child}
            </Quiet>
          </p>
        </li>
      ))}
    </ul>
  </FoundationsPanel>
)
const readNested = async (canvasElement: HTMLElement, base: Base) => {
  const canvas = within(canvasElement)
  for (const id of NESTING_IDS) {
    const { parent, child } = NESTED_RADII[base][id]
    await expect(radiusOf(canvas.getByTestId(`${id}-parent`))).toBe(pixels(parent))
    await expect(radiusOf(canvas.getByTestId(`${id}-child`))).toBe(pixels(child))
  }
}
const Chain = ({ id }: { id: keyof typeof CHAINS }) => (
  <figure className="flex w-84 flex-col items-center gap-8 text-center" style={CHAINS[id].style}>
    <DrawnStructure shape="square" size="lg" variant="layered" data-testid={`${id}-lg`}>
      <DrawnStructure shape="square" variant="tinted" data-testid={`${id}-md`}>
        <DrawnStructure shape="square" variant="filled" data-testid={`${id}-sm`} />
      </DrawnStructure>
    </DrawnStructure>
    <figcaption className="flex flex-col text-footnote">
      {CHAINS[id].label}
      <Quiet>{Object.values(CHAINS[id].heights).join(', ')}</Quiet>
    </figcaption>
  </figure>
)
export const Shapes: Story = {
  tags: ['!dev'],
  render: () => (
    <FoundationsPanel gap={24} label="The three shapes at the three sizes">
      {STRUCTURE_SHAPES.map((shape) => (
        <figure key={shape} className="flex flex-col gap-12">
          <figcaption className="flex flex-col gap-4">
            <span className="text-legend">{shape}</span>
            <span>{SHAPES[shape].use}</span>
            <Quiet>Corners at sm, md and lg: {Object.values(SHAPES[shape].radii).join(', ')}</Quiet>
          </figcaption>
          <span className="flex flex-wrap items-center gap-8">
            {STRUCTURE_SIZES.map((size) => (
              <DrawnStructure
                key={size}
                shape={shape}
                size={size}
                variant="filled"
                className={SHAPES[shape].className}
                data-testid={`${shape}-${size}`}>
                <span className="text-footnote">{size}</span>
              </DrawnStructure>
            ))}
          </span>
        </figure>
      ))}
    </FoundationsPanel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const shape of STRUCTURE_SHAPES) {
      for (const size of STRUCTURE_SIZES) {
        await expect(radiusOf(canvas.getByTestId(`${shape}-${size}`))).toBe(
          pixels(SHAPES[shape].radii[size]),
        )
      }
    }
  },
}
export const NestedSizes: Story = {
  tags: ['!dev'],
  render: () => (
    <FoundationsPanel label="The size a Structure takes from its parent">
      <div className="flex flex-wrap gap-24">
        {CHAIN_IDS.map((id) => (
          <Chain key={id} id={id} />
        ))}
      </div>
    </FoundationsPanel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const id of CHAIN_IDS) {
      for (const [size, height] of Object.entries(CHAINS[id].heights)) {
        await expect(heightOf(canvas.getByTestId(`${id}-${size}`))).toBe(pixels(height))
      }
    }
  },
}
export const NestedRadius: Story = {
  tags: ['!dev'],
  render: () => <NestedRadii base="default" />,
  play: ({ canvasElement }) => readNested(canvasElement, 'default'),
}
export const NestedRadiusAtBase48: Story = {
  tags: ['!dev'],
  render: () => <NestedRadii base="base48" />,
  play: ({ canvasElement }) => readNested(canvasElement, 'base48'),
}
export const DialogHeader: Story = {
  tags: ['!dev'],
  render: () => (
    <Palette asChild color="main" variant="elevated" className="w-full max-w-488 rounded-32">
      <section aria-label="A dialog with its header">
        <Structure
          asChild
          shape="wide"
          size="lg"
          rightSlot={
            <Palette asChild responsive color="main" variant="flattened">
              <Structure shape="square" aria-label="Close">
                <Icon iconNode={CLOSE} />
              </Structure>
            </Palette>
          }>
          <header className="flex w-full">
            <Typography asChild variant="title">
              <h4>Place a bid</h4>
            </Typography>
          </header>
        </Structure>
        <Typography variant="body" className="px-32 pb-32">
          The content of the dialog starts under its header.
        </Typography>
      </section>
    </Palette>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const close = canvas.getByRole('button', { name: 'Close' })
    const [header, icon] = [close.closest('header'), close.querySelector('svg')]
    if (!header || !icon) throw new Error('The dialog header has no icon in its right slot.')
    await expect(heightOf(header)).toBe('64px')
    await expect(heightOf(close)).toBe('40px')
    await expect(radiusOf(close)).toBe('20px')
    await expect(heightOf(icon)).toBe('20px')
  },
}
