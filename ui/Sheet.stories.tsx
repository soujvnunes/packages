import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, userEvent } from 'storybook/test'
import { Dialog } from './Dialog'
import { DialogTitle } from './DialogTitle'
import { Icon, type IconNode } from './Icon'
import { Palette } from './Palette'
import { SheetContent } from './SheetContent'
import { Structure } from './Structure'
const CROSS: IconNode = [['path', { d: 'M6 6l12 12M18 6 6 18', key: 'cross' }]]
const CLOSE = (
  <Palette asChild responsive color="main" variant="flattened">
    <Structure shape="square" size="medium" aria-label="Close">
      <Icon iconNode={CROSS} size="control" />
    </Structure>
  </Palette>
)
const VIEWPORTS = { phone: { viewport: 320 }, desktop: { viewport: 1024 } }
const PAGES = ['Purchases', 'Bids', 'Watched lots', 'Settings']
type Side = NonNullable<React.ComponentProps<typeof SheetContent>['side']>
const GAP_TO_EDGE = {
  left: (box: DOMRect) => box.left,
  right: (box: DOMRect) => window.innerWidth - box.right,
} satisfies Record<Side, (box: DOMRect) => number>
const nextTick = () => new Promise((resolve) => setTimeout(resolve, 0))
type SheetMeta = Meta<typeof Dialog>
const meta = {
  title: 'Components/Sheet',
  component: Dialog,
  args: { onOpenChange: fn() },
  parameters: { layout: 'fullscreen' },
} satisfies SheetMeta
export default meta
type Story = StoryObj<typeof meta>
const sideStory = (side: Side): Story => ({
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: (args) => (
    <Dialog {...args}>
      <SheetContent side={side} close={CLOSE}>
        <DialogTitle className="sr-only">Account menu</DialogTitle>
        {PAGES.map((page) => (
          <Palette key={page} asChild responsive color="main" variant="flattened">
            <Structure
              shape="wide"
              size="medium"
              align="center"
              className="w-full text-label uppercase">
              {page}
            </Structure>
          </Palette>
        ))}
      </SheetContent>
    </Dialog>
  ),
  play: async ({ args }) => {
    const sheet = await screen.findByRole('dialog', { name: 'Account menu' })
    const box = sheet.getBoundingClientRect()
    await expect(box.width).toBe(304)
    await expect(box.height).toBe(window.innerHeight)
    await expect(GAP_TO_EDGE[side](box)).toBe(0)
    const backdrop = sheet.parentElement
    if (!backdrop) throw new Error('The sheet has no backdrop around it.')
    await nextTick()
    await userEvent.click(backdrop)
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
  },
})
export const Left = sideStory('left')
export const Right = sideStory('right')
