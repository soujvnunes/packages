import { PALETTE_COLORS } from '../../Palette'
import { FoundationsPanel } from './FoundationsPanel'
import { HeaderCell } from './HeaderCell'
import './foundations.css'
import { ALPHAS } from './roles'
const STEPS = [100, 80, 60, 40, 20, 10] as const
const swatchOf = (value: string): React.CSSProperties & Record<'--swatch', string> => ({
  '--swatch': value,
})
export const AlphaSteps = () => (
  <FoundationsPanel label="The five roles at the six steps">
    <table className="w-full border-separate border-spacing-4">
      <thead>
        <tr>
          <HeaderCell scope="col">Role</HeaderCell>
          {STEPS.map((step) => (
            <HeaderCell key={step} scope="col">
              {step}
            </HeaderCell>
          ))}
        </tr>
      </thead>
      <tbody>
        {PALETTE_COLORS.map((color) => (
          <tr key={color}>
            <HeaderCell scope="row">{color}</HeaderCell>
            {STEPS.map((step) => (
              <td key={step}>
                <span
                  aria-label={`${color} at ${step}`}
                  className="foundations-swatch block h-40 rounded-8"
                  role="img"
                  style={swatchOf(ALPHAS[color][step])}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </FoundationsPanel>
)
