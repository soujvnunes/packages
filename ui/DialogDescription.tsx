import { Description } from '@radix-ui/react-dialog'
import { cva } from 'class-variance-authority'
import { cn } from './cn.js'
import { Palette } from './Palette.js'
type DialogDescriptionProps = React.ComponentProps<typeof Description> & { 'data-slot'?: string }
const dialogDescriptionVariants = cva('text-body')
export const DialogDescription = ({
  'data-slot': dataSlot = 'dialog-description',
  className,
  ...rest
}: DialogDescriptionProps) => (
  <Palette
    asChild
    color="main"
    variant="flattened"
    data-slot={dataSlot}
    className={cn(dialogDescriptionVariants(), className)}>
    <Description {...rest} />
  </Palette>
)
