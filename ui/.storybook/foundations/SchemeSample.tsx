import { Palette } from '../../Palette'
import { FoundationsPanel } from './FoundationsPanel'
export const SchemeSample = () => (
  <FoundationsPanel label="A Palette in the scheme your system asks for">
    <Palette asChild color="accent" variant="filled" className="rounded-8 p-12">
      <p>
        <span className="light:hidden">Your system asks for the dark scheme.</span>
        <span className="hidden light:inline">Your system asks for the light scheme.</span>
      </p>
    </Palette>
  </FoundationsPanel>
)
