import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Badge } from './Badge'
import { BUTTON_KINDS, BUTTON_SIZES, BUTTON_TONES, Button } from './Button'
import { Icon, type IconNode } from './Icon'
const PLUS: IconNode = [['path', { d: 'M12 5v14M5 12h14', key: 'plus' }]]
const ARROW: IconNode = [['path', { d: 'M5 12h14M13 6l6 6-6 6', key: 'arrow' }]]
const BASE_48: React.CSSProperties & Record<'--button-base', string> = { '--button-base': '3rem' }
const HEIGHTS = { default: { sm: 24, md: 40, lg: 64 }, base48: { sm: 28, md: 48, lg: 76 } }
const pixels = (value: number) => `${value}px`
type ButtonMeta = Meta<typeof Button>
const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Place a bid', tone: 'main' },
  argTypes: {
    size: { control: 'select', options: BUTTON_SIZES },
    kind: { control: 'select', options: BUTTON_KINDS },
    tone: { control: 'select', options: BUTTON_TONES },
  },
} satisfies ButtonMeta
export default meta
type Story = StoryObj<typeof meta>
const SizeRow = ({
  base,
  ...args
}: React.ComponentProps<typeof Button> & { base: keyof typeof HEIGHTS }) => (
  <div className="flex items-end gap-16" style={base === 'base48' ? BASE_48 : undefined}>
    {BUTTON_SIZES.map((size) => (
      <Button key={size} {...args} data-testid={`${base}-${size}`} size={size}>
        {size}
      </Button>
    ))}
  </div>
)
export const Default: Story = {}
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-24">
      <SizeRow {...args} base="default" />
      <SizeRow {...args} base="base48" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const [base, heights] of Object.entries(HEIGHTS)) {
      for (const [size, height] of Object.entries(heights)) {
        const button = within(canvasElement).getByTestId(`${base}-${size}`)
        await expect(getComputedStyle(button).height).toBe(pixels(height))
      }
    }
  },
}
export const Kinds: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-16">
      {BUTTON_SIZES.map((size) => (
        <div key={size} className="flex flex-wrap items-start gap-16">
          <Button {...args} size={size} kind="text">
            Text {size}
          </Button>
          <Button {...args} size={size} kind="icon" aria-label={`Add, ${size}`}>
            <Icon iconNode={PLUS} size="control" />
          </Button>
          <Button {...args} size={size} kind="card" startItem={<Icon iconNode={PLUS} size="control" />}>
            Card {size}, a label that runs to a second line
          </Button>
        </div>
      ))}
      <Button {...args} kind="fullWidth" startItem={<Icon iconNode={PLUS} size="control" />}>
        Full width
      </Button>
    </div>
  ),
}
export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-16">
      <Button {...args} tone={undefined}>
        No tone
      </Button>
      {BUTTON_TONES.map((tone) => (
        <Button key={tone} {...args} tone={tone}>
          {tone}
        </Button>
      ))}
    </div>
  ),
}
export const Items: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-16">
      <Button {...args} startItem={<Icon iconNode={PLUS} size="control" />}>
        Start item
      </Button>
      <Button {...args} endItem={<Icon iconNode={ARROW} size="control" />}>
        End item
      </Button>
      <Button
        {...args}
        startItem={<Icon iconNode={PLUS} size="control" />}
        endItem={<Icon iconNode={ARROW} size="control" />}>
        Both items
      </Button>
      <Button {...args} size="md" startItem={<Badge>New</Badge>}>
        Lot 12
      </Button>
      <Button {...args} kind="fullWidth" endItem={<Icon iconNode={ARROW} size="control" />}>
        A lone end item keeps the label centred
      </Button>
    </div>
  ),
}
export const States: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-16">
      <Button {...args}>Enabled</Button>
      <Button {...args} disabled>
        Disabled
      </Button>
      <Button {...args} stateful aria-pressed>
        Pressed
      </Button>
      <Button {...args} stateful aria-pressed={false}>
        Not pressed
      </Button>
      <div role="tablist" aria-label="Lot" className="flex gap-8">
        <Button {...args} asChild stateful>
          <button type="button" role="tab" aria-selected>
            Bids
          </button>
        </Button>
        <Button {...args} asChild stateful>
          <button type="button" role="tab" aria-selected={false}>
            History
          </button>
        </Button>
      </div>
    </div>
  ),
}
export const Static: Story = { args: { interactive: false, children: 'Static' } }
export const Base48: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-end gap-16" style={BASE_48}>
      {BUTTON_SIZES.map((size) => (
        <Button key={size} {...args} size={size} startItem={<Icon iconNode={PLUS} size="control" />}>
          {size} at base 48
        </Button>
      ))}
    </div>
  ),
}
