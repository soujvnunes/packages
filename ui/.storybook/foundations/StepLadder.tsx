import { FoundationsPanel } from './FoundationsPanel'
import { SPACING_UNITS } from './units'
export const StepLadder = () => (
  <FoundationsPanel label="The spacing steps, from 4 to 96">
    <ol className="flex flex-wrap items-end gap-8">
      {SPACING_UNITS.map((unit) => (
        <li key={unit} className="flex flex-col items-center gap-4 text-footnote">
          <span
            aria-hidden="true"
            className="block w-16 bg-main"
            style={{ blockSize: `calc(var(--spacing) * ${unit})` }}
          />
          {unit}
        </li>
      ))}
    </ol>
  </FoundationsPanel>
)
