import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { STRUCTURE_SHAPES, STRUCTURE_SIZES } from '../../Structure'
import type { StructureShape, StructureSize } from '../../Structure'
import { DrawnStructure } from './DrawnStructure'
import { FoundationsPanel } from './FoundationsPanel'
import { QuietText } from './QuietText'
import { STRUCTURE_HEIGHTS } from './structureHeights'
import { STRUCTURE_RADII } from './structureRadii'
type StructureVariable = 'height-base' | 'radius-base' | 'radius-by-size' | 'md-p' | 'md-px'
type StructureVariables = React.CSSProperties &
  Partial<Record<`--structure-${StructureVariable}`, string>>
type Values = Partial<Record<StructureShape, Record<StructureSize, number>>>
type Row = { caption: string; style: StructureVariables | undefined; values: Values }
type Rows = Record<string, Row>
const HEIGHTS = {
  default: {
    caption: '2.5rem, the default',
    style: undefined,
    values: { square: STRUCTURE_HEIGHTS.default },
  },
  larger: {
    caption: '3rem',
    style: { '--structure-height-base': '3rem' },
    values: { square: STRUCTURE_HEIGHTS.base48 },
  },
} satisfies Rows
const RADII = {
  default: { caption: '1.25rem, the default', style: undefined, values: STRUCTURE_RADII.default },
  smaller: {
    caption: '1rem',
    style: { '--structure-radius-base': '1rem' },
    values: STRUCTURE_RADII.base16,
  },
} satisfies Rows
const RADII_BY_SIZE = {
  on: { caption: '1, the default', style: undefined, values: STRUCTURE_RADII.default },
  off: {
    caption: '0',
    style: { '--structure-radius-by-size': '0' },
    values: STRUCTURE_RADII.oneForEverySize,
  },
} satisfies Rows
const EVERY_RADIUS = {
  base8: {
    caption: 'A radius base of 8',
    style: { '--structure-radius-base': '0.5rem' },
    values: STRUCTURE_RADII.base8,
  },
  base12: {
    caption: 'A radius base of 12',
    style: { '--structure-radius-base': '0.75rem' },
    values: STRUCTURE_RADII.base12,
  },
  base16: { ...RADII.smaller, caption: 'A radius base of 16' },
  base20: { ...RADII.default, caption: 'A radius base of 20' },
  base24: {
    caption: 'A radius base of 24',
    style: { '--structure-radius-base': '1.5rem' },
    values: STRUCTURE_RADII.base24,
  },
  base28: {
    caption: 'A radius base of 28',
    style: { '--structure-radius-base': '1.75rem' },
    values: STRUCTURE_RADII.base28,
  },
  height48: {
    caption: 'A height base of 48',
    style: { '--structure-height-base': '3rem' },
    values: STRUCTURE_RADII.height48,
  },
  off: { ...RADII_BY_SIZE.off, caption: 'One radius at every size' },
  noPadding: {
    caption: 'An md padding of 0',
    style: { '--structure-md-p': '0px', '--structure-md-px': '0px' },
    values: STRUCTURE_RADII.oneForEverySize,
  },
  offWithNoPadding: {
    caption: 'One radius at every size and an md padding of 0',
    style: { '--structure-radius-by-size': '0', '--structure-md-p': '0px', '--structure-md-px': '0px' },
    values: STRUCTURE_RADII.oneForEverySize,
  },
} satisfies Rows
const FULLY_ROUND: StructureVariables = {
  '--structure-height-base': '3.75rem',
  '--structure-radius-base': 'calc(infinity * 1px)',
}
const meta = { title: 'Foundations/Theme' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
const shapesOf = (values: Values) => STRUCTURE_SHAPES.filter((shape) => values[shape])
const Bases = ({ label, rows }: { label: string; rows: Rows }) => (
  <FoundationsPanel gap={24} label={label}>
    {Object.entries(rows).map(([base, { caption, style, values }]) => (
      <figure key={base} className="flex flex-col gap-8" style={style}>
        <figcaption>
          <QuietText>{caption}</QuietText>
        </figcaption>
        <div className="flex flex-wrap items-end gap-24">
          {shapesOf(values).map((shape) => (
            <span key={shape} className="flex flex-wrap items-end gap-8">
              {STRUCTURE_SIZES.map((size) => (
                <DrawnStructure
                  key={size}
                  shape={shape}
                  size={size}
                  variant="filled"
                  data-testid={`${base}-${shape}-${size}`}>
                  {values[shape]?.[size]}
                </DrawnStructure>
              ))}
            </span>
          ))}
        </div>
      </figure>
    ))}
  </FoundationsPanel>
)
const readRows = async (
  canvasElement: HTMLElement,
  rows: Rows,
  property: 'height' | 'borderTopLeftRadius',
) => {
  const canvas = within(canvasElement)
  for (const [base, { values }] of Object.entries(rows)) {
    for (const shape of shapesOf(values)) {
      for (const size of STRUCTURE_SIZES) {
        const drawn = canvas.getByTestId(`${base}-${shape}-${size}`)
        await expect(getComputedStyle(drawn)[property]).toBe(`${values[shape]?.[size]}px`)
      }
    }
  }
}
export const HeightBase: Story = {
  tags: ['!dev'],
  render: () => (
    <Bases label="The three heights at the default height base and at a larger one" rows={HEIGHTS} />
  ),
  play: ({ canvasElement }) => readRows(canvasElement, HEIGHTS, 'height'),
}
export const RadiusBase: Story = {
  tags: ['!dev'],
  render: () => (
    <Bases label="The corners at the default radius base and at a smaller one" rows={RADII} />
  ),
  play: ({ canvasElement }) => readRows(canvasElement, RADII, 'borderTopLeftRadius'),
}
export const RadiusBySize: Story = {
  tags: ['!dev'],
  render: () => (
    <Bases
      label="The corners that follow the size, and one corner at every size"
      rows={RADII_BY_SIZE}
    />
  ),
  play: ({ canvasElement }) => readRows(canvasElement, RADII_BY_SIZE, 'borderTopLeftRadius'),
}
export const EveryRadius: Story = {
  tags: ['!dev'],
  render: () => <Bases label="The corners at every base" rows={EVERY_RADIUS} />,
  play: ({ canvasElement }) => readRows(canvasElement, EVERY_RADIUS, 'borderTopLeftRadius'),
}
export const FullyRound: Story = {
  tags: ['!dev'],
  render: () => (
    <FoundationsPanel gap={16} label="Circles and pills at every size, nested ones included">
      <div className="flex flex-wrap items-end gap-8" style={FULLY_ROUND}>
        {STRUCTURE_SHAPES.flatMap((shape) =>
          STRUCTURE_SIZES.map((size) => (
            <DrawnStructure
              key={`${shape}-${size}`}
              shape={shape}
              size={size}
              variant="layered"
              data-testid={`round-${shape}-${size}`}>
              <DrawnStructure
                shape="square"
                size={size === 'sm' ? 'sm' : undefined}
                variant="tinted"
                data-testid={`round-${shape}-${size}-child`}>
                {size === 'lg' && (
                  <DrawnStructure
                    shape="square"
                    variant="filled"
                    data-testid={`round-${shape}-sm-in-md`}
                  />
                )}
              </DrawnStructure>
            </DrawnStructure>
          )),
        )}
      </div>
    </FoundationsPanel>
  ),
  play: async ({ canvasElement }) => {
    const drawn = within(canvasElement).getAllByTestId(/^round-/)
    await expect(drawn).toHaveLength(21)
    for (const element of drawn) {
      const { borderTopLeftRadius, height } = getComputedStyle(element)
      await expect(Number.parseFloat(borderTopLeftRadius)).toBeGreaterThanOrEqual(
        Number.parseFloat(height) / 2,
      )
    }
  },
}
