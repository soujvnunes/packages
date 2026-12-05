import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import { BUTTON_GROUP_ORIENTATIONS, ButtonGroup } from './ButtonGroup'
import { Input } from './Input'
type ButtonGroupMeta = Meta<typeof ButtonGroup>
const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  args: { 'aria-label': 'Sort the lots', orientation: 'horizontal' },
  argTypes: { orientation: { control: 'select', options: BUTTON_GROUP_ORIENTATIONS } },
} satisfies ButtonGroupMeta
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button tone="main">Newest</Button>
      <Button tone="main">Ending soon</Button>
      <Button tone="main">Price</Button>
    </ButtonGroup>
  ),
}
export const Vertical: Story = { args: { orientation: 'vertical' }, render: Default.render }
export const WithInput: Story = {
  render: (args) => (
    <ButtonGroup {...args} aria-label="Search the lots">
      <Input aria-label="Plate" placeholder="ABC1D23" tone="main" />
      <Button tone="main">Search</Button>
    </ButtonGroup>
  ),
}
export const Tabs: Story = {
  render: (args) => (
    <ButtonGroup {...args} asChild>
      <div role="tablist" aria-label="Lot">
        <Button asChild stateful tone="main">
          <button type="button" role="tab" aria-selected>
            Bids
          </button>
        </Button>
        <Button asChild stateful tone="main">
          <button type="button" role="tab" aria-selected={false}>
            History
          </button>
        </Button>
      </div>
    </ButtonGroup>
  ),
}
