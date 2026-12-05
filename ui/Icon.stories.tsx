import type { Meta, StoryObj } from '@storybook/react-vite'
import { ICON_SIZES, Icon, type IconNode, type IconSize } from './Icon'
const CHECK: IconNode = [['path', { d: 'M20 6 9 17l-5-5', key: 'check' }]]
const UNITS = ICON_SIZES.filter((size): size is Exclude<IconSize, 'control'> => size !== 'control')
type IconMeta = Meta<typeof Icon>
const meta = {
  title: 'Components/Icon',
  component: Icon,
  args: { iconNode: CHECK, size: 24 },
  argTypes: { size: { control: 'select', options: ICON_SIZES } },
} satisfies IconMeta
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Sizes: Story = {
  argTypes: { size: { control: false } },
  render: (args) => (
    <div className="flex flex-wrap items-end gap-16">
      {UNITS.map((size) => (
        <Icon key={size} {...args} size={size} />
      ))}
    </div>
  ),
}
