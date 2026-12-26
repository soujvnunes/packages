import { cn } from '../../cn'
import { FoundationsPanel } from './FoundationsPanel'
const CORNERS = {
  4: 'rounded-tl-4',
  8: 'rounded-tl-8',
  12: 'rounded-tl-12',
  16: 'rounded-tl-16',
  20: 'rounded-tl-20',
  24: 'rounded-tl-24',
  28: 'rounded-tl-28',
  32: 'rounded-tl-32',
  36: 'rounded-tl-36',
  40: 'rounded-tl-40',
  44: 'rounded-tl-44',
  48: 'rounded-tl-48',
}
export const RadiusSteps = () => (
  <FoundationsPanel label="One corner at each radius, from 4 to 48">
    <ol className="flex flex-wrap gap-12">
      {Object.entries(CORNERS).map(([radius, corner]) => (
        <li key={radius} className="flex flex-col items-center gap-4 text-footnote">
          <span
            aria-hidden="true"
            className={cn('block size-56 border-t-2 border-l-2 border-main bg-main-20', corner)}
          />
          {radius}
        </li>
      ))}
    </ol>
  </FoundationsPanel>
)
