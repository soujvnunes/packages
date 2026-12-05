import { cva } from 'class-variance-authority'
import { Button } from './Button.js'
import { cn } from './cn.js'
type BarProps = React.ComponentProps<'div'>
const barVariants = cva(
  'flex-wrap justify-start rounded-none py-8 border-0 border-b border-(--bar-border-color) bg-(--bar-background-color) tracking-normal normal-case text-(--bar-text-color) *:pointer-events-auto',
)
export const Bar = ({ className, children, ...rest }: BarProps) => (
  <Button
    asChild
    size="lg"
    kind="fullWidth"
    interactive={false}
    className={cn(barVariants(), className)}>
    <div data-slot="bar" {...rest}>
      {children}
    </div>
  </Button>
)
