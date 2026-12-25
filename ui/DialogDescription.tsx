import { Description } from '@radix-ui/react-dialog'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
type DialogDescriptionProps = React.ComponentProps<typeof Description> & { 'data-slot'?: string }
const dialogDescriptionVariants = cva('text-body text-neutral-60')
export const DialogDescription = ({
  'data-slot': dataSlot = 'dialog-description',
  className,
  ...rest
}: DialogDescriptionProps) => (
  <Description {...rest} data-slot={dataSlot} className={cn(dialogDescriptionVariants(), className)} />
)
