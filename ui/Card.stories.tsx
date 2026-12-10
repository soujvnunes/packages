import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'
import { Button } from './Button'
import { Card } from './Card'
import { CardDescription } from './CardDescription'
import { CardTitle } from './CardTitle'
type CardMeta = Meta<typeof Card>
const meta = { title: 'Components/Card', component: Card } satisfies CardMeta
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  render: () => (
    <Card className="w-full max-w-304">
      <Badge tone="main">New</Badge>
      <CardTitle className="text-title">Lot 12, Fusca 1973</CardTitle>
      <CardDescription className="text-body">Open until 20h, with 14 bids so far.</CardDescription>
      <Button tone="main">Place a bid</Button>
    </Card>
  ),
}
export const AsSection: Story = {
  render: () => (
    <Card className="w-full max-w-304">
      {(props) => (
        <section {...props}>
          <CardTitle>
            {(titleProps) => (
              <h3 {...titleProps} className="text-title">
                Lot 13, Opala 1979
              </h3>
            )}
          </CardTitle>
          <CardDescription>
            {(descriptionProps) => (
              <span {...descriptionProps} className="text-body">
                Opens tomorrow at 9h.
              </span>
            )}
          </CardDescription>
          <Button>Watch</Button>
        </section>
      )}
    </Card>
  ),
}
