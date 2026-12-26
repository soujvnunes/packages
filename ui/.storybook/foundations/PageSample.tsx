import { Palette } from '../../Palette'
import { Structure } from '../../Structure'
import { Typography } from '../../Typography'
import { FoundationsPanel } from './FoundationsPanel'
export const PageSample = () => (
  <FoundationsPanel label="A page with a panel on it">
    <Palette asChild color="main" variant="layered">
      <Structure asChild shape="standard" size="lg">
        <article className="flex w-full">
          <Typography variant="title">Classic cars closing this week</Typography>
          <Typography variant="body">
            One layered Palette of main paints this ground and this text.
          </Typography>
          <Palette asChild color="accent" variant="elevated">
            <Structure asChild shape="standard" size="lg">
              <aside aria-label="A panel in its own role" className="flex w-full">
                <Typography variant="title">Related lots</Typography>
                <Typography variant="body">An elevated Palette of accent paints this panel.</Typography>
              </aside>
            </Structure>
          </Palette>
        </article>
      </Structure>
    </Palette>
  </FoundationsPanel>
)
