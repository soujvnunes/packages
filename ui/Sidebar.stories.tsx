import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, within } from 'storybook/test'
import { Dialog } from './Dialog'
import { DialogTitle } from './DialogTitle'
import { Icon, type IconNode } from './Icon'
import { SheetContent } from './SheetContent'
import { Sidebar, type SidebarState } from './Sidebar'
import { SidebarContent } from './SidebarContent'
import { SidebarFooter } from './SidebarFooter'
import { SidebarGroup } from './SidebarGroup'
import { SidebarGroupLabel } from './SidebarGroupLabel'
import { SidebarHeader } from './SidebarHeader'
import { SidebarMenu } from './SidebarMenu'
import { SidebarMenuButton } from './SidebarMenuButton'
import { SidebarMenuItem } from './SidebarMenuItem'
import { SidebarMenuLabel } from './SidebarMenuLabel'
import { SidebarTrigger } from './SidebarTrigger'
import { Structure } from './Structure'
const DOT: IconNode = [['circle', { cx: '12', cy: '12', r: '4', key: 'dot' }]]
const PANEL: IconNode = [
  ['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2', key: 'frame' }],
  ['path', { d: 'M9 4v16', key: 'rail' }],
]
const CROSS: IconNode = [['path', { d: 'M6 6l12 12M18 6 6 18', key: 'cross' }]]
const CLOSE_NAME = 'Close'
const MIN_TARGET = 24
const CLOSE = (
  <Structure
    shape="square"
    size="medium"
    aria-label={CLOSE_NAME}
    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">
    <Icon iconNode={CROSS} size="control" />
  </Structure>
)
const VIEWPORTS = { phone: { viewport: 320 }, desktop: { viewport: 1024 } }
const DESKTOP = 1024
const GROUPS = [
  { label: 'Auctions', pages: ['Live lots', 'Bids', 'Watched lots'] },
  { label: 'Account', pages: ['Purchases', 'Payouts', 'Settings'] },
]
const CURRENT_PAGE = 'Bids'
const RAIL_WIDTHS = { expanded: 304, collapsed: 84 } satisfies Record<SidebarState, number>
const GROUP_LABEL_DISPLAYED = { expanded: true, collapsed: false } satisfies Record<
  SidebarState,
  boolean
>
const TRIGGER_NAMES = { expanded: 'Collapse the menu', collapsed: 'Expand the menu' } satisfies Record<
  SidebarState,
  string
>
const RAIL_NAME = 'Primary navigation'
const SidebarMenus = () =>
  GROUPS.map(({ label, pages }) => (
    <SidebarGroup key={label}>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarMenu>
        {pages.map((page) => (
          <SidebarMenuItem key={page}>
            <SidebarMenuButton
              isActive={page === CURRENT_PAGE}
              leftSlot={<Icon iconNode={DOT} size="control" />}>
              <SidebarMenuLabel>{page}</SidebarMenuLabel>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  ))
const isShown = (element: Element) => getComputedStyle(element).display !== 'none'
const menuButtonsOf = (root: HTMLElement) => [
  ...root.querySelectorAll<HTMLElement>('[data-slot="sidebar-menu-button"]'),
]
const leftSlotOf = (button: HTMLElement) => {
  const item = button.querySelector('[data-slot="icon"]')
  if (!item) throw new Error('The menu button has no left slot.')
  return item
}
const labelOf = (button: HTMLElement) => {
  const label = button.querySelector('[data-slot="sidebar-menu-label"]')
  if (!label) throw new Error('The menu button has no label.')
  return label
}
const textOf = (label: Element) => {
  const text = label.textContent
  if (!text) throw new Error('The menu label has no text.')
  return text
}
const isVisuallyHidden = (element: Element) => {
  const { position, clipPath } = getComputedStyle(element)
  return position === 'absolute' && clipPath === 'inset(50%)'
}
type SidebarMeta = Meta<typeof Sidebar>
const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  parameters: { layout: 'fullscreen' },
} satisfies SidebarMeta
export default meta
type Story = StoryObj<typeof meta>
const railStory = (state: SidebarState): Story => ({
  args: { 'data-state': state, 'aria-label': RAIL_NAME },
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: (args) => (
    <div className="flex min-h-576">
      <Sidebar {...args}>
        <SidebarHeader>
          <SidebarTrigger
            aria-label={TRIGGER_NAMES[state]}
            onClick={fn()}
            leftSlot={<Icon iconNode={PANEL} size="control" />}
          />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenus />
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton leftSlot={<Icon iconNode={DOT} size="control" />}>
                <SidebarMenuLabel>Sign out</SidebarMenuLabel>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <div className="flex min-w-0 flex-1 flex-col gap-12 p-16">
        <h1 className="text-heading">Bids</h1>
        <p className="text-body">Lot 12, Fusca 1973, closes at 20h with 14 bids so far.</p>
      </div>
    </div>
  ),
  play: async () => {
    const rail = await screen.findByRole('complementary', { hidden: true })
    if (window.innerWidth < DESKTOP) {
      await expect(getComputedStyle(rail).display).toBe('none')
      return
    }
    await expect(rail).toHaveAccessibleName(RAIL_NAME)
    await expect(rail.getBoundingClientRect().width).toBe(RAIL_WIDTHS[state])
    const groupLabel = within(rail).getByText('Auctions')
    const menuLabel = within(rail).getByText(CURRENT_PAGE)
    await expect(isShown(groupLabel)).toBe(GROUP_LABEL_DISPLAYED[state])
    await expect(isShown(menuLabel)).toBe(true)
    const current = rail.querySelector('[aria-current]')
    await expect(current?.getAttribute('aria-current')).toBe('page')
    await expect(current?.textContent).toBe(CURRENT_PAGE)
    if (state === 'expanded') {
      for (const button of menuButtonsOf(rail)) {
        const item = leftSlotOf(button).getBoundingClientRect()
        const label = labelOf(button).getBoundingClientRect()
        await expect(label.left - item.right).toBe(parseFloat(getComputedStyle(button).columnGap))
      }
      return
    }
    const railLeft = rail.getBoundingClientRect().left
    const trigger = within(rail)
      .getByRole('button', { name: TRIGGER_NAMES[state] })
      .getBoundingClientRect()
    await expect(trigger.left + trigger.width / 2 - railLeft).toBe(rail.clientWidth / 2)
    for (const button of menuButtonsOf(rail)) {
      const item = leftSlotOf(button).getBoundingClientRect()
      await expect(item.left + item.width / 2 - railLeft).toBe(rail.clientWidth / 2)
      await expect(button.scrollWidth).toBe(button.clientWidth)
      const label = labelOf(button)
      await expect(isVisuallyHidden(label)).toBe(true)
      await expect(button).toHaveAccessibleName(textOf(label))
    }
  },
})
export const Expanded = railStory('expanded')
export const Collapsed = railStory('collapsed')
export const InSheet: Story = {
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: () => (
    <Dialog onOpenChange={fn()}>
      <SheetContent close={CLOSE}>
        <DialogTitle className="sr-only">{RAIL_NAME}</DialogTitle>
        <SidebarContent>
          <SidebarMenus />
        </SidebarContent>
      </SheetContent>
    </Dialog>
  ),
  play: async () => {
    const panel = await screen.findByRole('dialog', { name: RAIL_NAME })
    await expect(panel.getBoundingClientRect().width).toBe(RAIL_WIDTHS.expanded)
    await expect(isShown(screen.getByText('Auctions'))).toBe(true)
    await expect(isShown(screen.getByText(CURRENT_PAGE))).toBe(true)
    const closeButton = within(panel).getByRole('button', { name: CLOSE_NAME })
    await expect(closeButton).toBeVisible()
    const close = closeButton.getBoundingClientRect()
    await expect(Math.min(close.width, close.height)).toBeGreaterThanOrEqual(MIN_TARGET)
  },
}
