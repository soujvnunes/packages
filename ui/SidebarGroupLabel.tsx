import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
type SidebarGroupLabelProps = React.ComponentProps<'p'> & { asChild?: boolean; 'data-slot'?: string }
const sidebarGroupLabelVariants = cva(
  'text-label uppercase text-neutral-60 group-data-[state=collapsed]/sidebar:hidden',
)
const SidebarGroupLabelSlot = createSlot<HTMLParagraphElement, React.ComponentProps<'p'>>(
  'SidebarGroupLabel',
)
export const SidebarGroupLabel = ({
  asChild = false,
  'data-slot': dataSlot = 'sidebar-group-label',
  className,
  children,
  ...rest
}: SidebarGroupLabelProps) => {
  if (asChild) {
    return (
      <SidebarGroupLabelSlot
        {...rest}
        data-slot={dataSlot}
        className={cn(sidebarGroupLabelVariants(), className, classNameOf(children))}>
        {children}
      </SidebarGroupLabelSlot>
    )
  }
  return (
    <p {...rest} data-slot={dataSlot} className={cn(sidebarGroupLabelVariants(), className)}>
      {children}
    </p>
  )
}
