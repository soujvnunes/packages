import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, userEvent } from 'storybook/test'
import { Dialog } from './Dialog'
import { DialogContent } from './DialogContent'
import { DialogDescription } from './DialogDescription'
import { DialogTitle } from './DialogTitle'
import { Icon, type IconNode } from './Icon'
import { Palette } from './Palette'
import { Structure } from './Structure'
const CROSS: IconNode = [['path', { d: 'M6 6l12 12M18 6 6 18', key: 'cross' }]]
const CLOSE = (
  <Structure
    shape="square"
    size="medium"
    aria-label="Close"
    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">
    <Icon iconNode={CROSS} size="control" />
  </Structure>
)
const VIEWPORTS = { phone: { viewport: 320 }, desktop: { viewport: 1024 } }
const LOT_NOTES = Array.from(
  { length: 24 },
  (_, index) => `Note ${index + 1}: the seller lists the service history of lot 12 for this year.`,
)
const pixels = (value: number) => `${value}px`
const layerPadding = () => (window.innerWidth >= 1024 ? 32 : 16)
const capped = (cap: number) => Math.min(cap, window.innerWidth - 2 * layerPadding())
type DialogMeta = Meta<typeof Dialog>
const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: { onOpenChange: fn() },
  parameters: { layout: 'fullscreen' },
} satisfies DialogMeta
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: (args) => (
    <Dialog {...args}>
      <DialogContent close={CLOSE}>
        <DialogTitle>Place a bid on lot 12</DialogTitle>
        <DialogDescription>Bids on the Fusca 1973 close at 20h.</DialogDescription>
        <Palette asChild responsive color="main" variant="filled">
          <Structure shape="wide" size="small" align="center" className="text-label uppercase">
            Confirm
          </Structure>
        </Palette>
        <div>
          <Structure
            shape="wide"
            size="small"
            className="cursor-pointer text-label uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">
            Watch the lot
          </Structure>
        </div>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ args }) => {
    const dialog = await screen.findByRole('dialog', { name: 'Place a bid on lot 12' })
    const style = getComputedStyle(dialog)
    await expect(style.width).toBe(pixels(capped(488)))
    await expect(style.borderTopLeftRadius).toBe('32px')
    const direct = screen.getByRole('button', { name: 'Confirm' })
    const nested = screen.getByRole('button', { name: 'Watch the lot' })
    await expect(getComputedStyle(direct).borderTopLeftRadius).toBe('20px')
    await expect(getComputedStyle(nested).borderTopLeftRadius).toBe('12px')
    await userEvent.keyboard('{Escape}')
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
  },
}
export const Wide: Story = {
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: (args) => (
    <Dialog {...args}>
      <DialogContent close={CLOSE} className="max-w-792">
        <DialogTitle>Compare lots 12 and 13</DialogTitle>
        <DialogDescription>Both close at 20h, one hour apart.</DialogDescription>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await screen.findByRole('dialog', { name: 'Compare lots 12 and 13' })
    await expect(getComputedStyle(dialog).width).toBe(pixels(capped(792)))
  },
}
export const Tall: Story = {
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: (args) => (
    <Dialog {...args}>
      <DialogContent close={CLOSE}>
        <DialogTitle>Service history of lot 12</DialogTitle>
        {LOT_NOTES.map((note) => (
          <p key={note} className="text-body">
            {note}
          </p>
        ))}
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await screen.findByRole('dialog', { name: 'Service history of lot 12' })
    const close = screen.getByRole('button', { name: 'Close' })
    const title = screen.getByRole('heading', { name: 'Service history of lot 12' })
    await expect(dialog.getBoundingClientRect().height).toBe(window.innerHeight - 2 * layerPadding())
    await expect(dialog.scrollHeight).toBeGreaterThan(dialog.clientHeight)
    await expect(title.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      close.getBoundingClientRect().bottom,
    )
    dialog.scrollTop = dialog.scrollHeight
    await new Promise((resolve) => requestAnimationFrame(resolve))
    await expect(dialog.scrollTop).toBeGreaterThan(0)
    await expect(close.getBoundingClientRect().top - dialog.getBoundingClientRect().top).toBe(12)
  },
}
