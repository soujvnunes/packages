const PANEL = 'sb-unstyled overflow-x-auto rounded-16 bg-surface p-16 text-body text-neutral'
const STACKS = {
  none: PANEL,
  12: `${PANEL} flex flex-col gap-12`,
  16: `${PANEL} flex flex-col gap-16`,
  24: `${PANEL} flex flex-col gap-24`,
} as const
type FoundationsPanelProps = Omit<
  React.ComponentProps<'div'>,
  'aria-label' | 'className' | 'role' | 'tabIndex'
> & { gap?: keyof typeof STACKS; label: string }
export const FoundationsPanel = ({ gap = 'none', label, ...props }: FoundationsPanelProps) => (
  <div aria-label={label} className={STACKS[gap]} role="region" tabIndex={0} {...props} />
)
