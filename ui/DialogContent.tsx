import { Close, Content, Overlay, Portal } from '@radix-ui/react-dialog'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
import { Palette } from './Palette.js'
type DialogContentProps = React.ComponentProps<typeof Content> & {
  close?: React.ReactElement
  'data-slot'?: string
}
const dialogContentVariants = cva(
  'dialog-parent relative flex max-h-full w-full max-w-488 flex-col gap-12 overflow-y-auto rounded-32 p-12',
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
        <Palette
          asChild
          color="main"
          variant="elevated"
          data-slot={dataSlot}
          className={cn(dialogContentVariants(), className)}>
          <Content {...rest}>
            {children}
            {close === undefined ? null : (
              <Palette
                asChild
                responsive
                color="main"
                variant="elevated"
                data-slot="dialog-close"
                className="sticky top-0 order-first self-end">
                <Close asChild>{close}</Close>
              </Palette>
            )}
          </Content>
        </Palette>
      </div>
    </Overlay>
  </Portal>
)
