import { cleanup, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Button } from './Button'
import { Dialog } from './Dialog'
import { DialogContent } from './DialogContent'
import { DialogDescription } from './DialogDescription'
import { DialogTitle } from './DialogTitle'
afterEach(() => {
  cleanup()
})
const CLOSE_CLASSES = ['sticky', 'top-0', 'order-first', 'self-end', 'bg-(--dialog-background-color)']
const CLOSE_PROPERTIES = /^(static|relative|absolute|fixed|sticky|top-.+|order-.+|self-.+|bg-.+)$/
const closeButton = <Button kind="icon" aria-label="Close" />
const renderContent = (props: Partial<React.ComponentProps<typeof DialogContent>> = {}) => {
  const onOpenChange = vi.fn()
  render(
    <Dialog onOpenChange={onOpenChange}>
      <DialogContent {...props}>
        <DialogTitle>Place a bid</DialogTitle>
        <DialogDescription>Bids close at 20h.</DialogDescription>
        <Button>Confirm</Button>
      </DialogContent>
    </Dialog>,
  )
  return onOpenChange
}
describe('DialogContent', () => {
  it('renders a dialog labelled by its title and described by its description', () => {
    renderContent()
    const dialog = screen.getByRole('dialog', {
      name: 'Place a bid',
      description: 'Bids close at 20h.',
    })
    expect(dialog.getAttribute('data-slot')).toBe('dialog-content')
  })
  it('nests the content in a padded centring layer inside the backdrop overlay, portalled to the body', () => {
    renderContent()
    const dialog = screen.getByRole('dialog')
    const layer = dialog.parentElement
    const overlay = layer?.parentElement
    expect(layer?.className).toBe(
      'flex h-full items-center justify-center px-16 py-16 lg:px-32 lg:py-32',
    )
    expect(overlay?.getAttribute('data-slot')).toBe('dialog-overlay')
    expect(overlay?.className).toBe('fixed inset-0 bg-backdrop')
    expect(overlay?.parentElement).toBe(document.body)
  })
  it('sizes, pads, rounds and paints the content from the theme, and publishes its inner radius', () => {
    renderContent()
    const classes = screen.getByRole('dialog').classList
    for (const name of [
      'dialog-parent',
      'relative',
      'max-h-full',
      'w-full',
      'max-w-488',
      'flex-col',
      'gap-12',
      'overflow-y-auto',
      'rounded-32',
      'p-12',
      'bg-(--dialog-background-color)',
      'text-(--dialog-text-color)',
      'inset-ring-(--dialog-border-color)',
    ]) {
      expect(classes.contains(name)).toBe(true)
    }
  })
  it('lets a caller className replace the width cap, so a wide dialog is max-w-792', () => {
    renderContent({ className: 'max-w-792' })
    const classes = screen.getByRole('dialog').classList
    expect(classes.contains('max-w-792')).toBe(true)
    expect(classes.contains('max-w-488')).toBe(false)
  })
  it('lets a caller data-slot win', () => {
    renderContent({ 'data-slot': 'bid-dialog' })
    expect(screen.getByRole('dialog').getAttribute('data-slot')).toBe('bid-dialog')
  })
  it('draws no close control when none is given', () => {
    renderContent()
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull()
  })
  it('renders the given close after the children with its placement classes and the dialog paint, and no wrapper', async () => {
    const onOpenChange = renderContent({ close: closeButton })
    const dialog = screen.getByRole('dialog')
    const close = screen.getByRole('button', { name: 'Close' })
    expect(close.parentElement).toBe(dialog)
    expect(dialog.lastElementChild).toBe(close)
    for (const name of CLOSE_CLASSES) expect(close.classList.contains(name)).toBe(true)
    await userEvent.click(close)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
  it('moves the focus on open to the first control of the children, never the close', () => {
    renderContent({ close: closeButton })
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Confirm' }))
  })
  it('places the close on a Button whose root sets no position, inset, order, self alignment or background of its own', () => {
    render(<Button kind="icon" aria-label="Close" />)
    const own = [...screen.getByRole('button', { name: 'Close' }).classList].filter((name) =>
      CLOSE_PROPERTIES.test(name),
    )
    expect(own).toEqual([])
  })
})
