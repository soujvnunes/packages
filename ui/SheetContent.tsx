import { Close, Content, Overlay, Portal } from '@radix-ui/react-dialog'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
import { Palette } from './Palette.js'
export const SHEET_SIDES = ['left', 'right'] as const
export type SheetSide = (typeof SHEET_SIDES)[number]
type SheetContentProps = React.ComponentProps<typeof Content> & {
  side?: SheetSide
  close?: React.ReactElement
  'data-slot'?: string
}
const sheetOverlayVariants = cva('fixed inset-0 flex bg-backdrop', {
  variants: { side: { left: '', right: 'justify-end' } satisfies Record<SheetSide, string> },
})
const sheetContentVariants = cva(
  'relative flex h-full w-full max-w-304 flex-col gap-12 overflow-y-auto p-12',
)
export const SheetContent = ({
  side = 'left',
  close,
  'data-slot': dataSlot = 'sheet-content',
  className,
  children,
  ...rest
}: SheetContentProps) => (
  <Portal>
    <Overlay data-slot="sheet-overlay" className={sheetOverlayVariants({ side })}>
      <Palette
        asChild
        color="main"
        variant="elevated"
        data-slot={dataSlot}
        className={cn(sheetContentVariants(), className)}>
        <Content {...rest} data-side={side}>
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
    </Overlay>
  </Portal>
)
