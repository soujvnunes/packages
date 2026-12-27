import type { Meta, StoryObj } from '@storybook/react-vite'
import { within } from 'storybook/test'
import {
  STRUCTURE_ICON_BOXES,
  VIEWPORTS,
  expectLine,
  expectSquare,
} from './.storybook/foundations/iconChecks'
import { ICON_SIZES, Icon, type IconNode } from './Icon'
import { Palette } from './Palette'
import { STRUCTURE_SIZES, Structure } from './Structure'
import { Typography } from './Typography'
import type { TypographyVariant } from './typographyVariants'
const CHECK: IconNode = [['path', { d: 'M20 6 9 17l-5-5', key: 'check' }]]
const VARIANT_OF = {
  xs: 'label',
  sm: 'body',
  md: 'heading',
  lg: 'headline',
  xl: 'display',
} satisfies Record<(typeof ICON_SIZES)[number], TypographyVariant>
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
      await expectSquare(canvas.getByTestId(`structure-${size}`), STRUCTURE_ICON_BOXES[size])
    }
  },
}
