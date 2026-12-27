import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { Example } from './Example'
const BUTTONS = [
  { label: 'Place a bid', variant: 'filled', disabled: false },
  { label: 'Watch', variant: 'outlined', disabled: false },
  { label: 'Closed', variant: 'filled', disabled: true },
] as const
export const ResponsiveButtons = () => (
  <Example label="Two responsive buttons and a disabled one" className="flex flex-wrap gap-12">
    {BUTTONS.map(({ label, variant, disabled }) => (
      <Palette key={label} asChild responsive color="main" variant={variant}>
        <Structure shape="wide" size="md" disabled={disabled}>
          <Typography asChild variant="label">
            <span>{label}</span>
          </Typography>
        </Structure>
      </Palette>
    ))}
  </Example>
)
