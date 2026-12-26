import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { STRUCTURE_SIZES, type StructureShape, type StructureSize } from '../../Structure'
import { DrawnStructure } from './DrawnStructure'
import { FoundationsPanel } from './FoundationsPanel'
import { QuietText } from './QuietText'
import { STRUCTURE_HEIGHTS } from './structureHeights'
type BaseVariables = React.CSSProperties &
  Partial<Record<'--structure-height-base' | '--structure-radius-base', string>>
type Row = { caption: string; style: BaseVariables | undefined; values: Record<StructureSize, number> }
type Rows = Record<'default' | 'larger', Row>
const HEIGHTS: Rows = {
  default: { caption: '2.5rem, the default', style: undefined, values: STRUCTURE_HEIGHTS.default },
  larger: {
    caption: '3rem',
    style: { '--structure-height-base': '3rem' },
    values: STRUCTURE_HEIGHTS.base48,
  },
}
const RADII: Rows = {
  default: { caption: '1.25rem, the default', style: undefined, values: { sm: 12, md: 16, lg: 24 } },
  larger: {
    caption: '1.75rem',
    style: { '--structure-radius-base': '1.75rem' },
    values: { sm: 16, md: 24, lg: 36 },
  },
}
const CARD_CLASSES = {
  sm: 'size-40 justify-center',
  md: 'size-56 justify-center',
  lg: 'size-80 justify-center',
} satisfies Record<StructureSize, string>
const meta = { title: 'Foundations/Theme' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
type BasesProps = {
  label: string
  rows: Rows
  shape: StructureShape
  classes?: Record<StructureSize, string>
}
const Bases = ({ label, rows, shape, classes }: BasesProps) => (
  <FoundationsPanel gap={16} label={label}>
    {Object.entries(rows).map(([base, { caption, style, values }]) => (
      <figure key={base} className="flex flex-col gap-8" style={style}>
        <figcaption>
          <QuietText>{caption}</QuietText>
        </figcaption>
        <span className="flex flex-wrap items-end gap-8">
          {STRUCTURE_SIZES.map((size) => (
            <DrawnStructure
              key={size}
              shape={shape}
              size={size}
              variant="filled"
              className={classes?.[size]}
              data-testid={`${base}-${size}`}>
              {values[size]}
            </DrawnStructure>
          ))}
        </span>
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
    for (const size of STRUCTURE_SIZES) {
      await expect(getComputedStyle(canvas.getByTestId(`${base}-${size}`))[property]).toBe(
        `${values[size]}px`,
      )
    }
  }
}
export const HeightBase: Story = {
  tags: ['!dev'],
  render: () => (
    <Bases
      label="The three heights at the default height base and at a larger one"
      rows={HEIGHTS}
      shape="square"
    />
  ),
  play: ({ canvasElement }) => readRows(canvasElement, HEIGHTS, 'height'),
}
export const RadiusBase: Story = {
  tags: ['!dev'],
  render: () => (
    <Bases
      label="The three corners at the default radius base and at a larger one"
      rows={RADII}
      shape="standard"
      classes={CARD_CLASSES}
    />
  ),
  play: ({ canvasElement }) => readRows(canvasElement, RADII, 'borderTopLeftRadius'),
}
