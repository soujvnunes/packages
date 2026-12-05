import { Close, Content, Overlay, Portal } from '@radix-ui/react-dialog'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
type DialogContentProps = React.ComponentProps<typeof Content> & {
  close?: React.ReactElement
  'data-slot'?: string
}
const dialogContentVariants = cva(
  'dialog-parent relative flex max-h-full w-full max-w-488 flex-col gap-12 overflow-y-auto rounded-32 bg-(--dialog-background-color) p-12 text-(--dialog-text-color) inset-ring inset-ring-(--dialog-border-color)',
)
export const DialogContent = ({
  close,
  'data-slot': dataSlot = 'dialog-content',
  className,
  children,
  ...rest
}: DialogContentProps) => (
  <Portal>
    <Overlay data-slot="dialog-overlay" className="fixed inset-0 bg-backdrop">
      <div className="flex h-full items-center justify-center px-16 py-16 lg:px-32 lg:py-32">
        <Content {...rest} data-slot={dataSlot} className={cn(dialogContentVariants(), className)}>
          {children}
          {close === undefined ? null : (
            <Close asChild className="sticky top-0 order-first self-end bg-(--dialog-background-color)">
              {close}
            </Close>
          )}
        </Content>
      </div>
    </Overlay>
  </Portal>
)
