import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Badge } from './Badge'
import { Button } from './Button'
import { Field } from './Field'
import { Input } from './Input'
type FieldMeta = Meta<typeof Field>
const meta = {
  title: 'Components/Field',
  component: Field,
  args: {
    label: 'Max bid',
    hint: 'At least R$ 51.000',
    children: (control) => <Input {...control} kind="fullWidth" inputMode="numeric" />,
  },
} satisfies FieldMeta
export default meta
type Story = StoryObj<typeof meta>
const BID_FLOOR = 51000
const BidForm = (args: React.ComponentProps<typeof Field>) => {
  const [error, setError] = useState<string>()
  const submit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const bid = Number(new FormData(event.currentTarget).get('bid'))
    setError(bid >= BID_FLOOR ? undefined : 'Your bid must be at least R$ 51.000')
  }
  return (
    <form onSubmit={submit} className="flex w-full max-w-488 flex-col gap-16">
      <Field {...args} error={error}>
        {(control) => <Input {...control} name="bid" kind="fullWidth" inputMode="numeric" />}
      </Field>
      <Button type="submit" tone="main">
        Place a bid
      </Button>
    </form>
  )
}
export const Default: Story = {
  render: (args) => (
    <div className="w-full max-w-488">
      <Field {...args} />
    </div>
  ),
}
export const Items: Story = {
  render: (args) => (
    <div className="w-full max-w-488">
      <Field
        {...args}
        startItem={<Badge tone="main">R$</Badge>}
        endItem={<Button tone="main">Bid</Button>}
      />
    </div>
  ),
}
export const ErrorAfterSubmit: Story = {
  render: (args) => <BidForm {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole('textbox', { name: 'Max bid' }), '100')
    await userEvent.click(canvas.getByRole('button', { name: 'Place a bid' }))
    const control = canvas.getByRole('textbox', { name: 'Max bid' })
    await expect(control.getAttribute('aria-invalid')).toBe('true')
    await expect(canvasElement.querySelector('[aria-live="polite"]')?.textContent).toBe(
      'Your bid must be at least R$ 51.000',
    )
  },
}
export const Grown: Story = {
  render: (args) => (
    <div className="w-full max-w-488">
      <Field {...args} label="Notes" hint="Shown to the buyer under the photos">
        {(control) => (
          <textarea
            {...control}
            rows={4}
            className="w-full rounded-20 border border-(--input-border-color) px-20 py-8 text-body group-hover/field:border-(--input-border-color--hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          />
        )}
      </Field>
    </div>
  ),
}
