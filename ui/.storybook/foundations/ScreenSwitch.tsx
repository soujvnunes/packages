import { Palette } from '../../Palette'
import { FoundationsPanel } from './FoundationsPanel'
const BLOCKS = ['One', 'Two', 'Three']
export const ScreenSwitch = () => (
  <FoundationsPanel gap={12} label="Three blocks that stack below lg and share a row from it">
    <p className="text-legend">
      <span className="lg:hidden">Below lg: the blocks stack.</span>
      <span className="max-lg:hidden">From lg: the blocks share a row.</span>
    </p>
    <ul className="flex flex-col gap-8 lg:flex-row">
      {BLOCKS.map((block) => (
        <Palette key={block} asChild color="main" variant="filled" className="flex-1 rounded-8 p-12">
          <li>{block}</li>
        </Palette>
      ))}
    </ul>
  </FoundationsPanel>
)
