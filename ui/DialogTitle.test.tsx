import { Content, Overlay, Portal } from '@radix-ui/react-dialog'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Dialog } from './Dialog'
import { DialogTitle } from './DialogTitle'
afterEach(() => {
  cleanup()
})
const inDialog = (title: React.ReactNode) =>
  render(
    <Dialog onOpenChange={vi.fn()}>
      <Portal>
        <Overlay>
          <Content>{title}</Content>
        </Overlay>
      </Portal>
    </Dialog>,
  )
describe('DialogTitle', () => {
  it('names the dialog it sits in', () => {
    inDialog(<DialogTitle>Place a bid</DialogTitle>)
    expect(screen.getByRole('dialog', { name: 'Place a bid' })).toBeTruthy()
  })
  it('renders a heading with its data-slot and the title type variant', () => {
    inDialog(<DialogTitle>Place a bid</DialogTitle>)
    const title = screen.getByRole('heading', { name: 'Place a bid' })
    expect(title.getAttribute('data-slot')).toBe('dialog-title')
    expect(title.classList.contains('text-title')).toBe(true)
  })
  it('lets a caller data-slot and className win, so sr-only hides a title the design does not show', () => {
    inDialog(
      <DialogTitle data-slot="lot-title" className="sr-only">
        Place a bid
      </DialogTitle>,
    )
    const title = screen.getByRole('heading', { name: 'Place a bid' })
    expect(title.getAttribute('data-slot')).toBe('lot-title')
    expect(title.className).toBe('text-title sr-only')
  })
})
