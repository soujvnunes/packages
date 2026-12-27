import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { Example } from './Example'
export const PageSample = () => (
  <Example label="A page with a panel on it" className="flex flex-col gap-12">
    <Typography variant="title">Classic cars closing this week</Typography>
    <p>This page is the ground: main, layered, paints what is behind this text and the text itself.</p>
    <Palette asChild color="accent" variant="elevated">
      <Structure asChild shape="standard" size="lg">
        <aside aria-label="A panel in its own role" className="flex">
          <Typography variant="title">Related lots</Typography>
          <p>This panel is a surface on that ground: accent, elevated.</p>
        </aside>
      </Structure>
    </Palette>
  </Example>
)
