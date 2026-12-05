import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Badge } from './Badge'
import { Button } from './Button'
import { ButtonGroup } from './ButtonGroup'
import { Card } from './Card'
import { CardDescription } from './CardDescription'
import { CardTitle } from './CardTitle'
import { Field } from './Field'
import { Input } from './Input'
const BASE_48: React.CSSProperties & Record<'--button-base', string> = { '--button-base': '3rem' }
const BASES = { default: undefined, base48: BASE_48 } satisfies Record<
  string,
  React.CSSProperties | undefined
>
type Base = keyof typeof BASES
const RADII = {
  default: {
    'input-in-field': '20px',
    'button-in-field': '20px',
    'badge-in-field': '12px',
    'button-in-group': '20px',
    'input-in-group': '20px',
    'badge-in-group': '16px',
    'button-in-card': '12px',
    'input-in-card': '12px',
    'badge-in-card': '12px',
    'input-in-card-in-field': '12px',
    'button-in-card-in-field': '12px',
    'badge-in-button': '12px',
  },
  base48: {
    'input-in-field': '24px',
    'button-in-field': '24px',
    'badge-in-field': '16px',
    'button-in-group': '24px',
    'input-in-group': '24px',
    'badge-in-group': '16px',
    'button-in-card': '12px',
    'input-in-card': '12px',
    'badge-in-card': '12px',
    'input-in-card-in-field': '12px',
    'button-in-card-in-field': '12px',
    'badge-in-button': '14px',
  },
} satisfies Record<Base, Record<string, `${number}px`>>
const meta = { title: 'Components/Radius' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
const Cases = ({ base }: { base: Base }) => (
  <section
    aria-label={`Nested radius, ${base}`}
    className="flex flex-col items-start gap-24"
    style={BASES[base]}>
    <Field
      label="Max bid"
      className="w-full max-w-488"
      startItem={
        <Badge tone="main" data-testid={`${base}-badge-in-field`}>
          R$
        </Badge>
      }
      endItem={
        <Button tone="main" data-testid={`${base}-button-in-field`}>
          Bid
        </Button>
      }>
      {(control) => <Input {...control} kind="fullWidth" data-testid={`${base}-input-in-field`} />}
    </Field>
    <ButtonGroup aria-label="Sort the lots">
      <Button tone="main" data-testid={`${base}-button-in-group`}>
        Newest
      </Button>
      <Button tone="main">Ending soon</Button>
    </ButtonGroup>
    <ButtonGroup aria-label="Search the lots">
      <Input aria-label="Plate" data-testid={`${base}-input-in-group`} />
      <Button tone="main">Search</Button>
    </ButtonGroup>
    <ButtonGroup aria-label="Lot 12 status">
      <Badge tone="main" data-testid={`${base}-badge-in-group`}>
        New
      </Badge>
      <Button tone="main">Watch</Button>
    </ButtonGroup>
    <Card className="w-full max-w-304">
      <CardTitle>Lot 12</CardTitle>
      <CardDescription>Open until 20h</CardDescription>
      <Badge tone="main" data-testid={`${base}-badge-in-card`}>
        New
      </Badge>
      <Input aria-label="Bid on lot 12" data-testid={`${base}-input-in-card`} />
      <Button tone="main" data-testid={`${base}-button-in-card`}>
        Place a bid
      </Button>
    </Card>
    <Field label="Bid on lot 13" className="w-full max-w-488">
      {(control) => (
        <Card className="w-full">
          <CardTitle>Lot 13</CardTitle>
          <CardDescription>Open until 21h</CardDescription>
          <Input {...control} data-testid={`${base}-input-in-card-in-field`} />
          <Button tone="main" data-testid={`${base}-button-in-card-in-field`}>
            Place a bid
          </Button>
        </Card>
      )}
    </Field>
    <Button
      tone="main"
      startItem={
        <Badge tone="main" data-testid={`${base}-badge-in-button`}>
          New
        </Badge>
      }
      endItem={<Badge tone="main">14</Badge>}>
      Lot 12
    </Button>
  </section>
)
export const Nested: Story = {
  render: () => (
    <div className="flex flex-col gap-48">
      <Cases base="default" />
      <Cases base="base48" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [base, radii] of Object.entries(RADII)) {
      for (const [name, radius] of Object.entries(radii)) {
        const element = canvas.getByTestId(`${base}-${name}`)
        const root = element.closest('[data-slot="input"]') ?? element
        await expect(getComputedStyle(root).borderTopLeftRadius).toBe(radius)
      }
    }
  },
}
