import { Icon, type IconNode } from '../../Icon'
import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
const CLOSE: IconNode = [['path', { d: 'M18 6 6 18M6 6l12 12', key: 'close' }]]
export const DrawnDialog = () => (
  <Palette asChild color="main" variant="elevated" className="w-full max-w-488 rounded-32">
    <section aria-label="A dialog with its header">
      <Structure
        asChild
        shape="wide"
        size="lg"
        rightSlot={
          <Palette asChild responsive color="main" variant="flattened">
            <Structure shape="square" aria-label="Close">
              <Icon iconNode={CLOSE} />
            </Structure>
          </Palette>
        }>
        <header className="flex w-full">
          <Typography asChild variant="title">
            <h4>Place a bid</h4>
          </Typography>
        </header>
      </Structure>
      <Typography variant="body" className="px-32 pb-32">
        The content of the dialog starts under its header.
      </Typography>
    </section>
  </Palette>
)
