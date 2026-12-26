import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Palette } from '../../Palette'
import { STRUCTURE_SIZES, type StructureSize } from '../../Structure'
import { Typography } from '../../Typography'
import { DrawnStructure } from './DrawnStructure'
import { FoundationsPanel } from './FoundationsPanel'
type BaseVariables = React.CSSProperties &
  Partial<Record<'--structure-height-base' | '--structure-radius-base', string>>
type Row = { label: string; style: BaseVariables | undefined; values: Record<StructureSize, number> }
const HEIGHTS = {
  default: { label: '2.5rem, the default', style: undefined, values: { sm: 24, md: 40, lg: 64 } },
  larger: {
    label: '3rem',
    style: { '--structure-height-base': '3rem' },
    values: { sm: 28, md: 48, lg: 76 },
  },
} satisfies Record<string, Row>
const RADII = {
  default: { label: '1.25rem, the default', style: undefined, values: { sm: 12, md: 16, lg: 24 } },
  larger: {
    label: '1.75rem',
    style: { '--structure-radius-base': '1.75rem' },
    values: { sm: 16, md: 24, lg: 36 },
  },
} satisfies Record<string, Row>
const CARD_CLASSES = {
  sm: 'size-40 justify-center',
  md: 'size-56 justify-center',
  lg: 'size-80 justify-center',
} satisfies Record<StructureSize, string>
const pixels = (value: number) => `${value}px`
const meta = { title: 'Foundations/Theme' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
const BaseRow = ({ label, style, children }: Omit<Row, 'values'> & { children: React.ReactNode }) => (
  <figure className="flex flex-col gap-8" style={style}>
    <Palette asChild color="main" variant="flattened">
      <Typography asChild variant="footnote">
        <figcaption>{label}</figcaption>
      </Typography>
    </Palette>
    <span className="flex flex-wrap items-end gap-8">{children}</span>
  </figure>
)
const Value = ({ children }: { children: number }) => <span className="text-footnote">{children}</span>
export const HeightBase: Story = {
  tags: ['!dev'],
  render: () => (
    <FoundationsPanel gap={16} label="The three heights at the default height base and at a larger one">
      {Object.entries(HEIGHTS).map(([base, { label, style, values }]) => (
        <BaseRow key={base} label={label} style={style}>
          {STRUCTURE_SIZES.map((size) => (
            <DrawnStructure
              key={size}
              shape="square"
              size={size}
              variant="filled"
              data-testid={`${base}-${size}`}>
              <Value>{values[size]}</Value>
            </DrawnStructure>
          ))}
        </BaseRow>
      ))}
    </FoundationsPanel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [base, { values }] of Object.entries(HEIGHTS)) {
      for (const size of STRUCTURE_SIZES) {
        await expect(getComputedStyle(canvas.getByTestId(`${base}-${size}`)).height).toBe(
          pixels(values[size]),
        )
      }
    }
  },
}
export const RadiusBase: Story = {
  tags: ['!dev'],
  render: () => (
    <FoundationsPanel gap={16} label="The three corners at the default radius base and at a larger one">
      {Object.entries(RADII).map(([base, { label, style, values }]) => (
        <BaseRow key={base} label={label} style={style}>
          {STRUCTURE_SIZES.map((size) => (
            <DrawnStructure
              key={size}
              shape="standard"
              size={size}
              variant="filled"
              className={CARD_CLASSES[size]}
              data-testid={`${base}-${size}`}>
              <Value>{values[size]}</Value>
            </DrawnStructure>
          ))}
        </BaseRow>
      ))}
    </FoundationsPanel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [base, { values }] of Object.entries(RADII)) {
      for (const size of STRUCTURE_SIZES) {
        await expect(getComputedStyle(canvas.getByTestId(`${base}-${size}`)).borderTopLeftRadius).toBe(
          pixels(values[size]),
        )
      }
    }
  },
}
