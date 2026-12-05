import { createSlot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { classNameOf } from './classNameOf.js'
import { cn } from './cn.js'
export const BUTTON_GROUP_ORIENTATIONS = ['horizontal', 'vertical'] as const
type ButtonGroupOrientation = (typeof BUTTON_GROUP_ORIENTATIONS)[number]
type ButtonGroupProps = React.ComponentProps<'div'> & {
  orientation?: ButtonGroupOrientation
  asChild?: boolean
}
const buttonGroupVariants = cva(
  'button-group-parent inline-flex min-h-64 rounded-32 bg-(--button-group-background-color) p-12 text-(--button-group-text-color) inset-ring inset-ring-(--button-group-border-color)',
  {
    variants: {
      orientation: {
        horizontal:
          'items-center *:not-first:rounded-s-none *:not-first:border-s-0 *:not-last:rounded-e-none',
        vertical:
          'flex-col *:not-first:rounded-t-none *:not-first:border-t-0 *:not-last:rounded-b-none',
      },
    },
  },
)
const ButtonGroupSlot = createSlot<HTMLDivElement, React.ComponentProps<'div'>>('ButtonGroup')
export const ButtonGroup = ({
  orientation = 'horizontal',
  asChild = false,
  className,
  children,
  ...rest
}: ButtonGroupProps) => {
  const rootProps = { 'data-slot': 'button-group', 'data-orientation': orientation }
  if (asChild) {
    return (
      <ButtonGroupSlot
        {...rest}
        {...rootProps}
        className={cn(buttonGroupVariants({ orientation }), className, classNameOf(children))}>
        {children}
      </ButtonGroupSlot>
    )
  }
  return (
    <div
      role="group"
      {...rest}
      {...rootProps}
      className={cn(buttonGroupVariants({ orientation }), className)}>
      {children}
    </div>
  )
}
