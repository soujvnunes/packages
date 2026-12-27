import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Icon, type IconNode } from '../../Icon'
import { Palette } from '../../Palette'
import { STRUCTURE_SIZES, Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { TYPOGRAPHY_VARIANTS, type TypographyVariant } from '../../typographyVariants'
import { STRUCTURE_ICON_BOXES, VIEWPORTS, expectLine, expectSquare } from './iconChecks'
const CHECK: IconNode = [['path', { d: 'M20 6 9 17l-5-5', key: 'check' }]]
const VARIANTS = Object.keys(TYPOGRAPHY_VARIANTS) as TypographyVariant[]
const NAMED_LINE = 16
const meta = { title: 'Foundations/Iconography' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
export const InText: Story = {
  tags: ['!dev'],
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: () => (
    <div className="flex flex-col gap-16">
      {VARIANTS.map((variant) => (
        <Typography key={variant} variant={variant} className="flex items-center gap-8">
          <Icon iconNode={CHECK} data-testid={variant} />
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
  tags: ['!dev'],
  render: () => (
    <div className="flex flex-col gap-24">
      {STRUCTURE_SIZES.map((size) => {
        const iconOf = (place: string) => <Icon iconNode={CHECK} data-testid={`${place}-${size}`} />
        return (
          <section key={size} aria-label={size} className="flex flex-wrap items-start gap-16">
            <Palette asChild color="main" variant="tinted">
              <Structure shape="square" size={size} aria-label={`child, ${size}`}>
                {iconOf('child')}
              </Structure>
            </Palette>
            <Palette asChild color="main" variant="tinted">
              <Structure shape="wide" size={size} leftSlot={iconOf('slot')}>
                <Typography asChild>
                  <span>slot</span>
                </Typography>
              </Structure>
            </Palette>
            <Palette asChild color="main" variant="tinted">
              <Structure shape="wide" size={size} align="center" leftSlot={iconOf('centred')}>
                <Typography asChild>
                  <span>centred</span>
                </Typography>
              </Structure>
            </Palette>
            <Palette asChild color="main" variant="tinted">
              <Structure shape="standard" size={size} rightSlot={iconOf('row')}>
                <Typography asChild>
                  <span>standard</span>
                </Typography>
              </Structure>
            </Palette>
            <Palette asChild color="main" variant="tinted">
              <Structure shape="square" size={size} aria-label={`xs, ${size}`}>
                <Icon iconNode={CHECK} size="xs" data-testid={`named-${size}`} />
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
      const box = STRUCTURE_ICON_BOXES[size]
      for (const place of ['child', 'slot', 'row']) {
        await expectSquare(canvas.getByTestId(`${place}-${size}`), box)
      }
      const pair = canvas.getAllByTestId(`centred-${size}`)
      await expect(pair).toHaveLength(2)
      for (const icon of pair) await expectSquare(icon, box)
      await expectSquare(canvas.getByTestId(`named-${size}`), NAMED_LINE)
    }
  },
}
