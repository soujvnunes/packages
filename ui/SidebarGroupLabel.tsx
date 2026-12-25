import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
import { Palette } from './Palette.js'
type SidebarGroupLabelProps = React.ComponentProps<'p'> & { asChild?: boolean; 'data-slot'?: string }
const sidebarGroupLabelVariants = cva(
  'text-label uppercase group-data-[state=collapsed]/sidebar:hidden',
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
  const Root = asChild ? SidebarGroupLabelSlot : 'p'
  return (
    <Palette
      asChild
      color="main"
      variant="flattened"
      data-slot={dataSlot}
      className={cn(sidebarGroupLabelVariants(), className, asChild && classNameOf(children))}>
      <Root {...rest}>{children}</Root>
    </Palette>
  )
}
