import { Title } from '@radix-ui/react-dialog'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
type DialogTitleProps = React.ComponentProps<typeof Title> & { 'data-slot'?: string }
const dialogTitleVariants = cva('text-title')
export const DialogTitle = ({
  'data-slot': dataSlot = 'dialog-title',
  className,
  ...rest
}: DialogTitleProps) => (
  <Title {...rest} data-slot={dataSlot} className={cn(dialogTitleVariants(), className)} />
)
