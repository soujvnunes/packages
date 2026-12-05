import { Close, Content, Overlay, Portal } from '@radix-ui/react-dialog'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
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
  'relative flex h-full w-full max-w-304 flex-col gap-12 overflow-y-auto border-(--sheet-border-color) bg-(--sheet-background-color) p-12 text-(--sheet-text-color)',
  { variants: { side: { left: 'border-r', right: 'border-l' } satisfies Record<SheetSide, string> } },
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
      <Content
        {...rest}
        data-slot={dataSlot}
        data-side={side}
        className={cn(sheetContentVariants({ side }), className)}>
        {children}
        {close === undefined ? null : (
          <Close asChild className="sticky top-0 order-first self-end bg-(--sheet-background-color)">
            {close}
          </Close>
        )}
      </Content>
    </Overlay>
  </Portal>
)
