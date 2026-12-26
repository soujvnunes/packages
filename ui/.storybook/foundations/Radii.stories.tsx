import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
type BaseStyle = React.CSSProperties &
  Record<'--structure-height-base' | '--structure-radius-base', string>
const BASE_48: BaseStyle = { '--structure-height-base': '3rem', '--structure-radius-base': '1.5rem' }
const BASES = { default: undefined, base48: BASE_48 } satisfies Record<string, BaseStyle | undefined>
type Base = keyof typeof BASES
const RADII = {
  default: {
    'sm-in-md': '12px',
    'md-in-lg': '20px',
    'sm-in-standard': '8px',
    'md-in-standard': '16px',
    'sm-in-standard-slot': '8px',
    'md-two-levels-down': '20px',
  },
  base48: {
    'sm-in-md': '14px',
    'md-in-lg': '26px',
    'sm-in-standard': '12px',
    'md-in-standard': '24px',
    'sm-in-standard-slot': '12px',
    'md-two-levels-down': '24px',
  },
} satisfies Record<Base, Record<string, `${number}px`>>
const meta = { title: 'Foundations/Radii' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
type PartProps = Pick<
  React.ComponentProps<typeof Structure>,
  'shape' | 'size' | 'leftSlot' | 'children'
> & { 'data-testid'?: string }
const Outer = ({ children, ...props }: PartProps) => (
  <Palette asChild color="main" variant="elevated">
    <Structure asChild {...props}>
      <div>{children}</div>
    </Structure>
  </Palette>
)
const Inner = ({ children, ...props }: PartProps) => (
  <Palette asChild color="main" variant="filled">
    <Structure asChild shape="wide" {...props}>
      <span className="text-label uppercase">{children}</span>
    </Structure>
  </Palette>
)
const Cases = ({ base }: { base: Base }) => (
  <section
    aria-label={`Nested radius, ${base}`}
    className="flex flex-wrap items-start gap-16"
    style={BASES[base]}>
    <Outer shape="wide" size="md">
      <Inner size="sm" data-testid={`${base}-sm-in-md`}>
        sm in md
      </Inner>
    </Outer>
    <Outer shape="wide" size="lg">
      <Inner size="md" data-testid={`${base}-md-in-lg`}>
        md in lg
      </Inner>
    </Outer>
    <Outer
      shape="standard"
      size="md"
      leftSlot={
        <Inner size="sm" data-testid={`${base}-sm-in-standard-slot`}>
          sm in a slot
        </Inner>
      }>
      <Inner size="sm" data-testid={`${base}-sm-in-standard`}>
        sm in standard
      </Inner>
    </Outer>
    <Outer shape="standard" size="lg">
      <Inner size="md" data-testid={`${base}-md-in-standard`}>
        md in standard
      </Inner>
    </Outer>
    <Outer shape="wide" size="lg">
      <div>
        <Inner size="md" data-testid={`${base}-md-two-levels-down`}>
          two levels down
        </Inner>
      </div>
    </Outer>
  </section>
)
export const NestedRadius: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="flex flex-col gap-48 p-16">
      <Cases base="default" />
      <Cases base="base48" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [base, radii] of Object.entries(RADII)) {
      for (const [name, radius] of Object.entries(radii)) {
        const element = canvas.getByTestId(`${base}-${name}`)
        await expect(getComputedStyle(element).borderTopLeftRadius).toBe(radius)
      }
    }
  },
}
