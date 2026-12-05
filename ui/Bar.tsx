import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
type BarProps = React.ComponentProps<'div'> & { asChild?: boolean }
const barVariants = cva(
  'bar-parent flex min-h-64 flex-wrap items-center gap-12 border-b border-(--bar-border-color) bg-(--bar-background-color) px-32 py-8 text-(--bar-text-color)',
)
const BarSlot = createSlot<HTMLDivElement, React.ComponentProps<'div'>>('Bar')
export const Bar = ({ asChild = false, className, children, ...rest }: BarProps) => {
  if (asChild) {
    return (
      <BarSlot
        {...rest}
        data-slot="bar"
        className={cn(barVariants(), className, classNameOf(children))}>
        {children}
      </BarSlot>
    )
  }
  return (
    <div {...rest} data-slot="bar" className={cn(barVariants(), className)}>
      {children}
    </div>
  )
}
