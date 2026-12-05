import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { BUTTON_TONES } from './Button'
import { Icon, type IconNode } from './Icon'
import { INPUT_KINDS, INPUT_SIZES, Input } from './Input'
const SEARCH: IconNode = [
  ['circle', { cx: '11', cy: '11', r: '7', key: 'lens' }],
  ['path', { d: 'm20 20-4-4', key: 'handle' }],
]
type InputMeta = Meta<typeof Input>
const meta = {
  title: 'Components/Input',
  component: Input,
  args: { 'aria-label': 'Plate', placeholder: 'ABC1D23' },
  argTypes: {
    size: { control: 'select', options: INPUT_SIZES },
    kind: { control: 'select', options: INPUT_KINDS },
    tone: { control: 'select', options: BUTTON_TONES },
  },
} satisfies InputMeta
export default meta
type Story = StoryObj<typeof meta>
const rootOf = (canvasElement: HTMLElement, name: string) => {
  const root = within(canvasElement).getByRole('textbox', { name }).closest('[data-slot="input"]')
  if (!root) throw new Error('The input root is missing.')
  return root
}
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(getComputedStyle(rootOf(canvasElement, 'Plate')).height).toBe('40px')
  },
}
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-16">
      {INPUT_SIZES.map((size) => (
        <Input key={size} {...args} aria-label={`Plate, ${size}`} placeholder={size} size={size} />
      ))}
    </div>
  ),
}
export const Items: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-16">
      <Input
        {...args}
        aria-label="Search"
        placeholder="Search lots"
        startItem={<Icon iconNode={SEARCH} size="control" />}
      />
      <Input {...args} aria-label="Distance" placeholder="120" inputMode="numeric" endItem="km" />
      <Input
        {...args}
        aria-label="Distance, full width"
        placeholder="120"
        inputMode="numeric"
        kind="fullWidth"
        startItem={<Icon iconNode={SEARCH} size="control" />}
        endItem="km"
      />
    </div>
  ),
}
export const States: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-16">
      <Input {...args} aria-label="Enabled" placeholder="Enabled" />
      <Input {...args} aria-label="Toned" placeholder="Toned" tone="main" />
      <Input {...args} aria-label="Disabled" placeholder="Disabled" disabled />
    </div>
  ),
}
export const InFieldset: Story = {
  render: (args) => (
    <fieldset disabled className="flex flex-col items-start gap-16">
      <legend className="mb-16 text-legend">A disabled fieldset</legend>
      <Input {...args} aria-label="Plate in a disabled fieldset" />
    </fieldset>
  ),
}
