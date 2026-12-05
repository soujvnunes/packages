import { cva, type VariantProps } from 'class-variance-authority'
const foundationsPanelVariants = cva(
  'sb-unstyled overflow-x-auto rounded-16 bg-surface p-16 text-body text-neutral',
  {
    variants: {
      gap: {
        none: '',
        12: 'flex flex-col gap-12',
        16: 'flex flex-col gap-16',
        24: 'flex flex-col gap-24',
      },
    },
    defaultVariants: { gap: 'none' },
  },
)
type FoundationsPanelProps = Omit<
  React.ComponentProps<'div'>,
  'aria-label' | 'className' | 'role' | 'tabIndex'
> &
  VariantProps<typeof foundationsPanelVariants> & { label: string }
export const FoundationsPanel = ({ gap, label, ...props }: FoundationsPanelProps) => (
  <div
    aria-label={label}
    className={foundationsPanelVariants({ gap })}
    role="region"
    tabIndex={0}
    {...props}
  />
)
