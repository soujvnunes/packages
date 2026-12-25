import { Content, Overlay, Portal } from '@radix-ui/react-dialog'
import { cleanup, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Dialog } from './Dialog'
import { DialogClose } from './DialogClose'
import { DialogTitle } from './DialogTitle'
import { Structure } from './Structure'
afterEach(() => {
  cleanup()
})
const inDialog = (onOpenChange: (open: boolean) => void, close: React.ReactNode) =>
  render(
    <Dialog onOpenChange={onOpenChange}>
      <Portal>
        <Overlay>
          <Content>
            <DialogTitle>Place a bid</DialogTitle>
            {close}
          </Content>
        </Overlay>
      </Portal>
    </Dialog>,
  )
describe('DialogClose', () => {
  it('renders a button with its data-slot and no class, which sends false to onOpenChange', async () => {
    const onOpenChange = vi.fn()
    inDialog(onOpenChange, <DialogClose>Cancel</DialogClose>)
    const close = screen.getByRole('button', { name: 'Cancel' })
    expect(close.getAttribute('data-slot')).toBe('dialog-close')
    expect(close.hasAttribute('class')).toBe(false)
    await userEvent.click(close)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
  it('renders a product control through asChild, keeping the control and adding the close', async () => {
    const onOpenChange = vi.fn()
    inDialog(
      onOpenChange,
      <DialogClose asChild>
        <Structure shape="wide" size="medium">
          Cancel
        </Structure>
      </DialogClose>,
    )
    const close = screen.getByRole('button', { name: 'Cancel' })
    expect(close.classList.contains('structure-size-medium')).toBe(true)
    await userEvent.click(close)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
  it('lets a caller data-slot win', () => {
    inDialog(vi.fn(), <DialogClose data-slot="lot-cancel">Cancel</DialogClose>)
    expect(screen.getByRole('button', { name: 'Cancel' }).getAttribute('data-slot')).toBe('lot-cancel')
  })
})
