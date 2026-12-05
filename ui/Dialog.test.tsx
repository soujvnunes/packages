import { Content, Overlay, Portal, Title } from '@radix-ui/react-dialog'
import { cleanup, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Dialog } from './Dialog'
afterEach(() => {
  cleanup()
})
const nextTick = () => new Promise((resolve) => setTimeout(resolve, 0))
const renderDialog = (onOpenChange: (open: boolean) => void) =>
  render(
    <Dialog onOpenChange={onOpenChange}>
      <Portal>
        <Overlay data-testid="overlay">
          <Content>
            <Title>Place a bid</Title>
            <button type="button">Confirm</button>
          </Content>
        </Overlay>
      </Portal>
    </Dialog>,
  )
describe('Dialog', () => {
  it('renders its content open on mount, since a product opens it by routing to it', () => {
    renderDialog(vi.fn())
    expect(screen.getByRole('dialog', { name: 'Place a bid' })).toBeTruthy()
  })
  it('sends false to onOpenChange on Escape and stays open, so the route decides the close', async () => {
    const onOpenChange = vi.fn()
    renderDialog(onOpenChange)
    await userEvent.keyboard('{Escape}')
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.getByRole('dialog')).toBeTruthy()
  })
  it('sends false to onOpenChange on a press on the overlay once its outside listener is attached', async () => {
    const onOpenChange = vi.fn()
    renderDialog(onOpenChange)
    await nextTick()
    await userEvent.click(screen.getByTestId('overlay'))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
  it('stays modal whatever an untyped caller passes, since the content lives inside the overlay', () => {
    const untyped: Record<string, unknown> = { open: false, modal: false }
    render(
      <Dialog onOpenChange={vi.fn()} {...untyped}>
        <Portal>
          <Overlay data-testid="overlay">
            <Content>
              <Title>Place a bid</Title>
            </Content>
          </Overlay>
        </Portal>
      </Dialog>,
    )
    expect(screen.getByTestId('overlay')).toBeTruthy()
    expect(screen.getByRole('dialog')).toBeTruthy()
  })
  it('refuses a Dialog with no onOpenChange at the type level, since the always-open root has no other way out', () => {
    render(
      // @ts-expect-error the root is always open, so it needs onOpenChange
      <Dialog>
        <Portal>
          <Overlay>
            <Content>
              <Title>Place a bid</Title>
            </Content>
          </Overlay>
        </Portal>
      </Dialog>,
    )
    expect(screen.getByRole('dialog')).toBeTruthy()
  })
})
