import { Icon, type IconNode } from '../../Icon'
import { Palette } from '../../Palette'
import { STRUCTURE_SIZES, Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { FoundationsPanel } from './FoundationsPanel'
const CHECK: IconNode = [['path', { d: 'M20 6 9 17l-5-5', key: 'check' }]]
export const IconInStructure = () => (
  <FoundationsPanel gap={12} label="An Icon with no size in a square and in a slot, at sm, md and lg">
    {STRUCTURE_SIZES.map((size) => (
      <div key={size} className="flex items-center gap-12">
        <Palette asChild responsive color="main" variant="filled">
          <Structure shape="square" size={size} aria-label={`Done, ${size}`}>
            <Icon iconNode={CHECK} />
          </Structure>
        </Palette>
        <Palette asChild responsive color="main" variant="filled">
          <Structure shape="wide" size={size} leftSlot={<Icon iconNode={CHECK} />}>
            <Typography asChild variant="label">
              <span>Done</span>
            </Typography>
          </Structure>
        </Palette>
      </div>
    ))}
  </FoundationsPanel>
)
