import { cva } from 'class-variance-authority'
import { Button, type ButtonSize, type ButtonTone } from './Button.js'
import { cn } from './cn.js'
export const INPUT_SIZES = ['md', 'lg'] as const satisfies readonly ButtonSize[]
export const INPUT_KINDS = ['text', 'fullWidth'] as const
type InputSize = (typeof INPUT_SIZES)[number]
type InputKind = (typeof INPUT_KINDS)[number]
type InputProps = Omit<React.ComponentProps<'input'>, 'size' | 'className' | 'children'> & {
  size?: InputSize
  kind?: InputKind
  tone?: ButtonTone
  startItem?: React.ReactNode
  endItem?: React.ReactNode
  stateful?: boolean
  className?: { root?: string; input?: string }
  children?: never
}
const rootVariants = cva(
  'cursor-text tracking-normal normal-case border-(--input-border-color) hover:border-(--input-border-color--hover) group-hover/field:border-(--input-border-color--hover) has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-current has-[:disabled]:pointer-events-none has-[:disabled]:border-(--color-neutral-40)',
  {
    variants: {
      tone: {
        none: 'text-(--input-text-color) has-[:disabled]:text-(--color-neutral-60)',
        main: 'has-[:disabled]:text-(--color-main-text-60)',
        accent: 'has-[:disabled]:text-(--color-accent-text-60)',
        success: 'has-[:disabled]:text-(--color-success-text-60)',
        warning: 'has-[:disabled]:text-(--color-warning-text-60)',
        error: 'has-[:disabled]:text-(--color-error-text-60)',
      },
    },
  },
)
export const Input = ({
  size = 'md',
  kind = 'text',
  tone,
  startItem,
  endItem,
  stateful,
  className,
  ...rest
}: InputProps) => (
  <Button
    asChild
    size={size}
    kind={kind}
    tone={tone}
    startItem={startItem}
    endItem={endItem}
    stateful={stateful}
    className={cn(rootVariants({ tone: tone ?? 'none' }), className?.root)}>
    <label data-slot="input">
      <input
        data-slot="input-control"
        className={cn('w-full min-w-0 text-body outline-none', className?.input)}
        {...rest}
      />
    </label>
  </Button>
)
