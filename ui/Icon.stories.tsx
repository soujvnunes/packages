import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { ICON_SIZES, Icon, type IconNode } from './Icon'
import { Palette } from './Palette'
import { STRUCTURE_SIZES, Structure } from './Structure'
import { Typography } from './Typography'
import { TYPOGRAPHY_VARIANTS, type TypographyVariant } from './typographyVariants'
const CHECK: IconNode = [['path', { d: 'M20 6 9 17l-5-5', key: 'check' }]]
const VARIANTS = Object.keys(TYPOGRAPHY_VARIANTS) as TypographyVariant[]
const VARIANT_OF = {
  xs: 'label',
  sm: 'body',
  md: 'heading',
  lg: 'headline',
  xl: 'display',
} satisfies Record<(typeof ICON_SIZES)[number], TypographyVariant>
const LINES = {
  footnote: { phone: 16, desktop: 16 },
  label: { phone: 16, desktop: 16 },
  legend: { phone: 20, desktop: 20 },
  body: { phone: 20, desktop: 20 },
  title: { phone: 20, desktop: 20 },
  heading: { phone: 24, desktop: 36 },
  headline: { phone: 40, desktop: 56 },
  display: { phone: 64, desktop: 88 },
} satisfies Record<TypographyVariant, Record<'phone' | 'desktop', number>>
const BOXES = { sm: 12, md: 20, lg: 32 } satisfies Record<(typeof STRUCTURE_SIZES)[number], number>
const NAMED_LINE = 16
const DESKTOP = 1024
const VIEWPORTS = { phone: { viewport: 320 }, desktop: { viewport: DESKTOP } }
const lineOf = (variant: TypographyVariant) =>
  LINES[variant][window.innerWidth < DESKTOP ? 'phone' : 'desktop']
const expectSquare = async (icon: Element, side: number) => {
  const { width, height } = getComputedStyle(icon)
  await expect([width, height]).toEqual([`${side}px`, `${side}px`])
}
const expectLine = async (icon: Element, variant: TypographyVariant) => {
  const text = icon.closest('[data-slot="typography"]')
  if (!text) throw new Error(`The icon of ${variant} has no text around it.`)
  await expect(getComputedStyle(text).lineHeight).toBe(`${lineOf(variant)}px`)
  await expectSquare(icon, lineOf(variant))
}
type IconMeta = Meta<typeof Icon>
const meta = {
  title: 'Components/Icon',
  component: Icon,
  args: { iconNode: CHECK },
  argTypes: { size: { control: 'select', options: ICON_SIZES } },
} satisfies IconMeta
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Sizes: Story = {
  argTypes: { size: { control: false } },
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: (args) => (
    <div className="flex flex-col gap-32">
      <dl className="flex flex-col gap-16">
        {ICON_SIZES.map((size) => (
          <div key={size}>
            <dt className="text-footnote">{size}</dt>
            <dd>
              <Typography variant={VARIANT_OF[size]} className="flex items-center gap-8">
                <Icon {...args} size={size} data-testid={size} />
                {VARIANT_OF[size]}
              </Typography>
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center gap-16">
        {STRUCTURE_SIZES.map((size) => (
          <Palette key={size} asChild color="main" variant="tinted">
            <Structure shape="square" size={size} aria-label={`Structure, ${size}`}>
              <Icon {...args} size={undefined} data-testid={`structure-${size}`} />
            </Structure>
          </Palette>
        ))}
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const size of ICON_SIZES) await expectLine(canvas.getByTestId(size), VARIANT_OF[size])
    for (const size of STRUCTURE_SIZES) {
      await expectSquare(canvas.getByTestId(`structure-${size}`), BOXES[size])
    }
  },
}
export const InText: Story = {
  argTypes: { size: { control: false } },
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: (args) => (
    <div className="flex flex-col gap-16">
      {VARIANTS.map((variant) => (
        <Typography key={variant} variant={variant} className="flex items-center gap-8">
          <Icon {...args} size={undefined} data-testid={variant} />
          {variant}
        </Typography>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const variant of VARIANTS) await expectLine(canvas.getByTestId(variant), variant)
  },
}
export const InStructure: Story = {
  argTypes: { size: { control: false } },
  render: (args) => (
    <div className="flex flex-col gap-24">
      {STRUCTURE_SIZES.map((size) => {
        const iconOf = (place: string) => (
          <Icon {...args} size={undefined} data-testid={`${place}-${size}`} />
        )
        return (
          <section key={size} aria-label={size} className="flex flex-wrap items-start gap-16">
            <Palette asChild color="main" variant="tinted">
              <Structure shape="square" size={size} aria-label={`child, ${size}`}>
                {iconOf('child')}
              </Structure>
            </Palette>
            <Palette asChild color="main" variant="tinted" className="text-label uppercase">
              <Structure shape="wide" size={size} leftSlot={iconOf('slot')}>
                slot
              </Structure>
            </Palette>
            <Palette asChild color="main" variant="tinted" className="text-label uppercase">
              <Structure shape="wide" size={size} align="center" leftSlot={iconOf('centred')}>
                centred
              </Structure>
            </Palette>
            <Palette asChild color="main" variant="tinted" className="text-label uppercase">
              <Structure shape="standard" size={size} rightSlot={iconOf('row')}>
                standard
              </Structure>
            </Palette>
            <Palette asChild color="main" variant="tinted">
              <Structure shape="square" size={size} aria-label={`xs, ${size}`}>
                <Icon {...args} size="xs" data-testid={`named-${size}`} />
              </Structure>
            </Palette>
          </section>
        )
      })}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const size of STRUCTURE_SIZES) {
      for (const place of ['child', 'slot', 'row']) {
        await expectSquare(canvas.getByTestId(`${place}-${size}`), BOXES[size])
      }
      const pair = canvas.getAllByTestId(`centred-${size}`)
      await expect(pair).toHaveLength(2)
      for (const icon of pair) await expectSquare(icon, BOXES[size])
      await expectSquare(canvas.getByTestId(`named-${size}`), NAMED_LINE)
    }
  },
}
