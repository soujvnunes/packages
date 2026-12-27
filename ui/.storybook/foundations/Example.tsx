import { cn } from '../../cn'
type ExampleProps = Omit<React.ComponentProps<'section'>, 'aria-label'> & { label: string }
export const Example = ({ label, className, ...props }: ExampleProps) => (
  <section aria-label={label} className={cn('sb-unstyled text-body', className)} {...props} />
)
