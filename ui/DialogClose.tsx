import { Close } from '@radix-ui/react-dialog'
type DialogCloseProps = React.ComponentProps<typeof Close> & { 'data-slot'?: string }
export const DialogClose = ({ 'data-slot': dataSlot = 'dialog-close', ...rest }: DialogCloseProps) => (
  <Close {...rest} data-slot={dataSlot} />
)
