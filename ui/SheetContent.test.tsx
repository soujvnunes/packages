import { cleanup, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Dialog } from './Dialog'
import { DialogDescription } from './DialogDescription'
import { DialogTitle } from './DialogTitle'
import { SHEET_SIDES, SheetContent } from './SheetContent'
import { Structure } from './Structure'
afterEach(() => {
  cleanup()
})
const ELEVATED_PAINT = [
  'bg-(--palette-main-darker)',
  'text-(--palette-main-lightest)',
  'light:bg-(--palette-white)',
  'light:text-(--palette-main-darkest)',
]
const nextTick = () => new Promise((resolve) => setTimeout(resolve, 0))
const renderSheet = (props: Partial<React.ComponentProps<typeof SheetContent>> = {}) => {
  const onOpenChange = vi.fn()
  render(
    <Dialog onOpenChange={onOpenChange}>
      <SheetContent {...props}>
        <DialogTitle>Menu</DialogTitle>
        <DialogDescription>Pages of your account</DialogDescription>
        <Structure shape="wide" size="medium">
          Purchases
        </Structure>
      </SheetContent>
    </Dialog>,
  )
  return onOpenChange
}
const overlayOf = (dialog: HTMLElement) => {
  const overlay = dialog.parentElement
  if (!overlay) throw new Error('The sheet content has no overlay around it.')
  return overlay
}
describe('SheetContent', () => {
  it('renders a dialog labelled by its title and described by its description', () => {
    renderSheet()
    const dialog = screen.getByRole('dialog', { name: 'Menu', description: 'Pages of your account' })
    expect(dialog.getAttribute('data-slot')).toBe('sheet-content')
  })
  it('sits on the left by default, with the overlay packing it to the start', () => {
    renderSheet()
    const dialog = screen.getByRole('dialog')
    const overlay = overlayOf(dialog)
    expect(dialog.getAttribute('data-side')).toBe('left')
    expect(overlay.getAttribute('data-slot')).toBe('sheet-overlay')
    expect(overlay.className).toBe('fixed inset-0 flex bg-backdrop')
    expect(overlay.parentElement).toBe(document.body)
  })
  it('sits on the right when asked, with the overlay packing it to the end', () => {
    renderSheet({ side: 'right' })
    const dialog = screen.getByRole('dialog')
    expect(dialog.getAttribute('data-side')).toBe('right')
    expect(overlayOf(dialog).className).toBe('fixed inset-0 flex bg-backdrop justify-end')
  })
  it.each(SHEET_SIDES)(
    'paints the panel as an elevated main Palette, which draws no border on the %s side',
    (side) => {
      renderSheet({ side })
      const classes = [...screen.getByRole('dialog').classList]
      expect(classes).toEqual(expect.arrayContaining(ELEVATED_PAINT))
      expect(classes.filter((name) => /^(border|inset-ring|cursor)/.test(name))).toEqual([])
    },
  )
  it('fills the height up to 304 wide in the flow of the overlay, with no radius and no published value', () => {
    renderSheet()
    const classes = [...screen.getByRole('dialog').classList]
    for (const name of [
      'relative',
      'h-full',
      'w-full',
      'max-w-304',
      'flex-col',
      'gap-12',
      'overflow-y-auto',
      'p-12',
    ]) {
      expect(classes).toContain(name)
    }
    expect(classes.filter((name) => /^(fixed|rounded-.+|.+-parent)$/.test(name))).toEqual([])
  })
  it('lets a caller data-slot and className win', () => {
    renderSheet({ 'data-slot': 'nav-sheet', className: 'max-w-356' })
    const dialog = screen.getByRole('dialog')
    expect(dialog.getAttribute('data-slot')).toBe('nav-sheet')
    expect(dialog.classList.contains('max-w-356')).toBe(true)
    expect(dialog.classList.contains('max-w-304')).toBe(false)
  })
  it('renders the given close after the children with the placement classes and the sheet paint, and nothing with none', async () => {
    const onOpenChange = renderSheet({
      close: <Structure shape="square" size="medium" aria-label="Close" />,
    })
    const dialog = screen.getByRole('dialog')
    const close = screen.getByRole('button', { name: 'Close' })
    expect(dialog.lastElementChild).toBe(close)
    expect([...close.classList]).toEqual(
      expect.arrayContaining([
        'sticky',
        'top-0',
        'order-first',
        'self-end',
        ...ELEVATED_PAINT,
        'cursor-pointer',
        'hover:from-main-10',
        'focus-visible:outline-main-60',
      ]),
    )
    expect(close.getAttribute('data-slot')).toBe('dialog-close')
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Purchases' }))
    await userEvent.click(close)
    expect(onOpenChange).toHaveBeenCalledWith(false)
    cleanup()
    renderSheet()
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull()
  })
  it('sends false to onOpenChange on a press on the backdrop', async () => {
    const onOpenChange = renderSheet({ side: 'right' })
    await nextTick()
    await userEvent.click(overlayOf(screen.getByRole('dialog')))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})
