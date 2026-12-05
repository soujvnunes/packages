import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Bar } from './Bar'
import { Button } from './Button'
import { Icon, type IconNode } from './Icon'
const MENU: IconNode = [['path', { d: 'M4 6h16M4 12h16M4 18h16', key: 'menu' }]]
const SEARCH: IconNode = [
  ['circle', { cx: '11', cy: '11', r: '7', key: 'lens' }],
  ['path', { d: 'm20 20-4-4', key: 'handle' }],
]
const openMenu = fn()
type BarMeta = Meta<typeof Bar>
const meta = { title: 'Components/Bar', component: Bar } satisfies BarMeta
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  render: (args) => (
    <Bar {...args} data-testid="bar">
      <Button kind="icon" aria-label="Open the menu" onClick={openMenu}>
        <Icon iconNode={MENU} size="control" />
      </Button>
      <h1 className="min-w-0 flex-1 truncate text-title">Classic cars closing this week</h1>
      <Button kind="icon" aria-label="Search the lots">
        <Icon iconNode={SEARCH} size="control" />
      </Button>
    </Bar>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const bar = canvas.getByTestId('bar')
    await expect(getComputedStyle(bar).height).toBe('64px')
    await expect(bar.scrollWidth).toBeLessThanOrEqual(bar.clientWidth)
    openMenu.mockClear()
    await userEvent.click(canvas.getByRole('button', { name: 'Open the menu' }))
    await expect(openMenu).toHaveBeenCalledTimes(1)
  },
}
export const Toolbar: Story = {
  render: (args) => (
    <Bar {...args} role="toolbar" aria-label="Lot actions">
      <Button tone="main">Place a bid</Button>
      <Button>Watch</Button>
      <Button>Share</Button>
    </Bar>
  ),
}
