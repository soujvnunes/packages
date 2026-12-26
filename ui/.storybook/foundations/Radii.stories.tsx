import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Palette } from '../../Palette'
import { STRUCTURE_SHAPES, STRUCTURE_SIZES, Structure } from '../../Structure'
import type { StructureShape, StructureSize } from '../../Structure'
import { FoundationsPanel } from './FoundationsPanel'
import { HeaderCell } from './HeaderCell'
const SHAPE_RADII = {
  square: { sm: 12, md: 20, lg: 32 },
  wide: { sm: 12, md: 20, lg: 32 },
  standard: { sm: 12, md: 16, lg: 24 },
} as const satisfies Record<StructureShape, Record<StructureSize, number>>
const SHAPE_CLASSES: Record<StructureShape, string | undefined> = {
  square: undefined,
  wide: undefined,
  standard: 'size-84 justify-center',
}
const NESTINGS = {
  'sm-in-md': { label: 'sm in md', shape: 'wide', outer: 'md', inner: 'sm', place: 'child' },
  'md-in-lg': { label: 'md in lg', shape: 'wide', outer: 'lg', inner: 'md', place: 'child' },
  'sm-in-standard': {
    label: 'sm in standard md',
    shape: 'standard',
    outer: 'md',
    inner: 'sm',
    place: 'child',
  },
  'sm-in-standard-slot': {
    label: 'sm in a slot of standard md',
    shape: 'standard',
    outer: 'md',
    inner: 'sm',
    place: 'slot',
  },
  'md-in-standard': {
    label: 'md in standard lg',
    shape: 'standard',
    outer: 'lg',
    inner: 'md',
    place: 'child',
  },
  'md-two-levels-down': {
    label: 'md two levels down in lg',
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
const BASE_48: React.CSSProperties &
  Record<'--structure-height-base' | '--structure-radius-base', string> = {
  '--structure-height-base': '3rem',
  '--structure-radius-base': '1.5rem',
}
const BASES = {
  default: { label: 'Nested radii at the default bases', style: undefined },
  base48: { label: 'Nested radii at a height base of 48 and a radius base of 24', style: BASE_48 },
} satisfies Record<Base, { label: string; style: React.CSSProperties | undefined }>
const radiusOf = (element: Element) => getComputedStyle(element).borderTopLeftRadius
const pixels = (value: number) => `${value}px`
const meta = { title: 'Foundations/Radii' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
type DrawnProps = Pick<
  React.ComponentProps<typeof Structure>,
  'shape' | 'size' | 'leftSlot' | 'className' | 'children'
> &
  Pick<React.ComponentProps<typeof Palette>, 'variant'> & { 'data-testid': string }
const Drawn = ({ variant, className, children, ...props }: DrawnProps) => (
  <Palette asChild color="main" variant={variant} className="outline outline-neutral-60">
    <Structure asChild align="center" className={className} {...props}>
      <span>{children}</span>
    </Structure>
  </Palette>
)
const Nested = ({ id }: { id: Nesting }) => {
  const { shape, outer, inner, place } = NESTINGS[id]
  const child = (
    <Drawn shape="wide" size={inner} variant="filled" data-testid={`${id}-child`}>
      <span className="text-footnote">{inner}</span>
    </Drawn>
  )
  const content = { child, slot: null, grandchild: <span>{child}</span> }
  return (
    <Drawn
      shape={shape}
      size={outer}
      variant="layered"
      leftSlot={place === 'slot' ? child : undefined}
      data-testid={`${id}-parent`}>
      {content[place]}
    </Drawn>
  )
}
const NestedRadii = ({ base }: { base: Base }) => (
  <FoundationsPanel label={BASES[base].label} style={BASES[base].style}>
    <table className="border-separate border-spacing-8">
      <thead>
        <tr>
          <HeaderCell scope="col">Nesting</HeaderCell>
          <HeaderCell scope="col">Drawn</HeaderCell>
          <HeaderCell scope="col">Parent</HeaderCell>
          <HeaderCell scope="col">Child</HeaderCell>
        </tr>
      </thead>
      <tbody>
        {NESTING_IDS.map((id) => (
          <tr key={id}>
            <HeaderCell scope="row">{NESTINGS[id].label}</HeaderCell>
            <td aria-hidden="true">
              <Nested id={id} />
            </td>
            <td>{NESTED_RADII[base][id].parent}</td>
            <td>{NESTED_RADII[base][id].child}</td>
          </tr>
        ))}
      </tbody>
    </table>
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
export const ShapeRadius: Story = {
  tags: ['!dev'],
  render: () => (
    <FoundationsPanel label="The radius of each shape at each size">
      <table className="border-separate border-spacing-8">
        <thead>
          <tr>
            <HeaderCell scope="col">Size</HeaderCell>
            {STRUCTURE_SHAPES.map((shape) => (
              <HeaderCell key={shape} scope="col">
                {shape}
              </HeaderCell>
            ))}
          </tr>
        </thead>
        <tbody>
          {STRUCTURE_SIZES.map((size) => (
            <tr key={size}>
              <HeaderCell scope="row">{size}</HeaderCell>
              {STRUCTURE_SHAPES.map((shape) => (
                <td key={shape}>
                  <Drawn
                    shape={shape}
                    size={size}
                    variant="filled"
                    className={SHAPE_CLASSES[shape]}
                    data-testid={`${shape}-${size}`}>
                    <span className="text-footnote">{SHAPE_RADII[shape][size]}</span>
                  </Drawn>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </FoundationsPanel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const shape of STRUCTURE_SHAPES) {
      for (const size of STRUCTURE_SIZES) {
        await expect(radiusOf(canvas.getByTestId(`${shape}-${size}`))).toBe(
          pixels(SHAPE_RADII[shape][size]),
        )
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
