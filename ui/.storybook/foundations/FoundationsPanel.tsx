import { cva, type VariantProps } from 'class-variance-authority'
import { Palette } from '../../Palette'
const foundationsPanelVariants = cva('sb-unstyled overflow-x-auto rounded-16 p-16 text-body', {
  variants: {
    gap: { 12: 'flex flex-col gap-12', 16: 'flex flex-col gap-16', 24: 'flex flex-col gap-24' },
  },
})
type FoundationsPanelProps = Omit<
  React.ComponentProps<'div'>,
  'aria-label' | 'className' | 'role' | 'tabIndex'
> &
  VariantProps<typeof foundationsPanelVariants> & { label: string }
export const FoundationsPanel = ({ gap, label, ...props }: FoundationsPanelProps) => (
  <Palette asChild color="main" variant="elevated" className={foundationsPanelVariants({ gap })}>
    <div aria-label={label} role="region" tabIndex={0} {...props} />
  </Palette>
)
