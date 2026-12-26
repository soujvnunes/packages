import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { DrawnStructure } from './DrawnStructure'
import { FoundationsPanel } from './FoundationsPanel'
import { type Size, Sized } from './Sized'
const meta = { title: 'Foundations/Sizing' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
const SIZES = ['sm', 'md', 'lg'] as const satisfies readonly Size[]
const BASE_48: React.CSSProperties & Record<'--structure-height-base', string> = {
  '--structure-height-base': '3rem',
}
const MD_44: React.CSSProperties & Record<'--structure-md-height', string> = {
  '--structure-md-height': '2.75rem',
}
const HEIGHTS = { default: { sm: 24, md: 40, lg: 64 }, base48: { sm: 28, md: 48, lg: 76 } }
const CHAINS = {
  default: { label: 'Default', style: undefined, heights: { lg: 64, md: 40, sm: 24 } },
  base48: { label: 'Base of 48', style: BASE_48, heights: { lg: 76, md: 48, sm: 28 } },
  md44: { label: 'md of 44', style: MD_44, heights: { lg: 64, md: 44, sm: 24 } },
} as const
const CHAIN_IDS = Object.keys(CHAINS) as readonly (keyof typeof CHAINS)[]
const pixels = (value: number) => `${value}px`
const SizeRow = ({ base }: { base: keyof typeof HEIGHTS }) => (
  <div className="flex flex-wrap items-end gap-16" style={base === 'base48' ? BASE_48 : undefined}>
    {SIZES.map((size) => (
      <Sized data-testid={`${base}-${size}`} key={size} size={size}>
        {size}
      </Sized>
    ))}
  </div>
)
const Chain = ({ id }: { id: keyof typeof CHAINS }) => (
  <figure className="flex w-84 flex-col items-center gap-8 text-center" style={CHAINS[id].style}>
    <DrawnStructure shape="square" size="lg" variant="layered" data-testid={`${id}-lg`}>
      <DrawnStructure shape="square" variant="tinted" data-testid={`${id}-md`}>
        <DrawnStructure shape="square" variant="filled" data-testid={`${id}-sm`} />
      </DrawnStructure>
    </DrawnStructure>
    <figcaption className="flex flex-col text-footnote">
      <span>{CHAINS[id].label}</span>
      <span>{Object.values(CHAINS[id].heights).join(', ')}</span>
    </figcaption>
  </figure>
)
export const StructureSizes: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="flex flex-col gap-24 p-16">
      <SizeRow base="default" />
      <SizeRow base="base48" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [base, heights] of Object.entries(HEIGHTS)) {
      for (const [size, height] of Object.entries(heights)) {
        await expect(getComputedStyle(canvas.getByTestId(`${base}-${size}`)).height).toBe(
          pixels(height),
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
        await expect(getComputedStyle(canvas.getByTestId(`${id}-${size}`)).height).toBe(pixels(height))
      }
    }
  },
}
