import { Content, Overlay, Portal } from '@radix-ui/react-dialog'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Dialog } from './Dialog'
import { DialogDescription } from './DialogDescription'
import { DialogTitle } from './DialogTitle'
afterEach(() => {
  cleanup()
})
const inDialog = (description: React.ReactNode) =>
  render(
    <Dialog onOpenChange={vi.fn()}>
      <Portal>
        <Overlay>
          <Content>
            <DialogTitle>Place a bid</DialogTitle>
            {description}
          </Content>
        </Overlay>
      </Portal>
    </Dialog>,
  )
describe('DialogDescription', () => {
  it('describes the dialog it sits in', () => {
    inDialog(<DialogDescription>Bids close at 20h.</DialogDescription>)
    expect(screen.getByRole('dialog', { description: 'Bids close at 20h.' })).toBeTruthy()
  })
  it('leaves the dialog with no aria-describedby when none is rendered', () => {
    inDialog(null)
    expect(screen.getByRole('dialog').hasAttribute('aria-describedby')).toBe(false)
  })
  it('renders its data-slot, the body type variant and the muted text step', () => {
    inDialog(<DialogDescription>Bids close at 20h.</DialogDescription>)
    const description = screen.getByText('Bids close at 20h.')
    expect(description.getAttribute('data-slot')).toBe('dialog-description')
    expect(description.className).toBe('text-body text-neutral-60')
  })
  it('lets a caller data-slot and className win', () => {
    inDialog(
      <DialogDescription data-slot="lot-description" className="text-footnote">
        Bids close at 20h.
      </DialogDescription>,
    )
    const description = screen.getByText('Bids close at 20h.')
    expect(description.getAttribute('data-slot')).toBe('lot-description')
    expect(description.className).toBe('text-neutral-60 text-footnote')
  })
})
