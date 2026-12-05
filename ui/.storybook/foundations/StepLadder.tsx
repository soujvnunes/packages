import { FoundationsPanel } from './FoundationsPanel'
import { HeaderCell } from './HeaderCell'
interface StepLadderProps {
  label: string
  units: readonly number[]
}
export const StepLadder = ({ label, units }: StepLadderProps) => (
  <FoundationsPanel label={label}>
    <table className="border-separate border-spacing-8">
      <tbody>
        {units.map((unit) => (
          <tr key={unit}>
            <HeaderCell align="end" scope="row">
              {unit}
            </HeaderCell>
            <td>
              <span
                aria-hidden="true"
                className="block h-12 rounded-4 bg-main"
                style={{ inlineSize: `calc(var(--spacing) * ${unit})` }}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </FoundationsPanel>
)
