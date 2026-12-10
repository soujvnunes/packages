import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Badge } from './Badge'
import { BUTTON_TONES, Button } from './Button'
import { Icon, type IconNode } from './Icon'
const DOT: IconNode = [['circle', { cx: '12', cy: '12', r: '8', key: 'dot' }]]
type BadgeMeta = Meta<typeof Badge>
const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'New', tone: 'main' },
  argTypes: { tone: { control: 'select', options: BUTTON_TONES } },
} satisfies BadgeMeta
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(getComputedStyle(within(canvasElement).getByText('New')).height).toBe('24px')
  },
}
export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-16">
      <Badge {...args} tone={undefined}>
        No tone
      </Badge>
      {BUTTON_TONES.map((tone) => (
        <Badge key={tone} {...args} tone={tone}>
          {tone}
        </Badge>
      ))}
    </div>
  ),
}
export const Items: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-16">
      <Badge {...args} startItem={<Icon iconNode={DOT} size="control" fill="currentColor" />}>
        Live
      </Badge>
      <Badge {...args} endItem="3">
        Bids
      </Badge>
    </div>
  ),
}
export const InButton: Story = {
  render: (args) => (
    <Button size="md" tone="main">
      <Badge {...args} data-testid="nested">
        New
      </Badge>
      Lot 12
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const badge = within(canvasElement).getByTestId('nested')
    await expect(getComputedStyle(badge).borderTopLeftRadius).toBe('12px')
  },
}
