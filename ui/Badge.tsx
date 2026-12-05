import { cva } from 'class-variance-authority'
import { Button, type ButtonTone } from './Button.js'
import { cn } from './cn.js'
type BadgeProps = React.ComponentProps<'span'> & {
  tone?: ButtonTone
  startItem?: React.ReactNode
  endItem?: React.ReactNode
}
const badgeVariants = cva('', {
  variants: {
    tone: {
      none: 'border-transparent text-(--badge-text-color)',
      main: 'border-(--badge-main-border-color) bg-(--badge-main-background-color) text-(--badge-main-text-color)',
      accent:
        'border-(--badge-accent-border-color) bg-(--badge-accent-background-color) text-(--badge-accent-text-color)',
      success:
        'border-(--badge-success-border-color) bg-(--badge-success-background-color) text-(--badge-success-text-color)',
      warning:
        'border-(--badge-warning-border-color) bg-(--badge-warning-background-color) text-(--badge-warning-text-color)',
      error:
        'border-(--badge-error-border-color) bg-(--badge-error-background-color) text-(--badge-error-text-color)',
    },
  },
})
export const Badge = ({ tone, startItem, endItem, className, children, ...rest }: BadgeProps) => (
  <Button
    asChild
    size="sm"
    interactive={false}
    startItem={startItem}
    endItem={endItem}
    className={cn(badgeVariants({ tone: tone ?? 'none' }), className)}>
    <span data-slot="badge" {...rest}>
      {children}
    </span>
  </Button>
)
