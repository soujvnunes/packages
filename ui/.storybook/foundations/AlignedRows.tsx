import { Icon, type IconNode } from '../../Icon'
import { Palette } from '../../Palette'
import { STRUCTURE_ALIGNS, Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { FoundationsPanel } from './FoundationsPanel'
const CLOCK: IconNode = [
  ['circle', { cx: '12', cy: '12', r: '9', key: 'face' }],
  ['path', { d: 'M12 7v5l3 2', key: 'hands' }],
]
const Chip = () => (
  <Structure asChild shape="wide" size="sm">
    <Palette asChild color="accent" variant="tinted">
      <Typography asChild variant="label">
        <span>New</span>
      </Typography>
    </Palette>
  </Structure>
)
export const AlignedRows = () => (
  <FoundationsPanel gap={12} label="The three places of the content between two slots">
    {STRUCTURE_ALIGNS.map((align) => (
      <Palette key={align} asChild color="main" variant="filled" className="w-full max-w-356">
        <Structure
          asChild
          shape="wide"
          size="md"
          align={align}
          leftSlot={<Icon iconNode={CLOCK} />}
          rightSlot={<Chip />}>
          <div>
            <span className="text-legend">{align}</span>
          </div>
        </Structure>
      </Palette>
    ))}
  </FoundationsPanel>
)
