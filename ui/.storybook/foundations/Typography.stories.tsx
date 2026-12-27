import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Palette } from '../../Palette'
import { Typography } from '../../Typography'
import { VIEWPORTS, atThisWidth } from './iconChecks'
import { TextButton } from './TextButton'
const meta = { title: 'Foundations/Typography' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
const HEADLINE = 'How to read a classic car'
const BODY_HEADING = 'Start with the body'
const PAPERS_HEADING = 'Then read the papers'
const PLATE_TITLE = 'The plate'
const LINK = 'Back to the body'
const NOTE = 'Read it again next to the photos of the lot'
const typeOf = (element: Element) => {
  const { fontSize, lineHeight, fontWeight } = getComputedStyle(element)
  return [fontSize, lineHeight, fontWeight]
}
export const Hero: Story = {
  tags: ['!dev'],
  parameters: { chromatic: { modes: VIEWPORTS } },
  render: () => (
    <section aria-label="The top of a page" className="flex flex-col items-start gap-16">
      <Typography variant="label">Closing this week</Typography>
      <Typography asChild variant="display">
        <h4>Classic cars</h4>
      </Typography>
      <Typography variant="body" className="max-w-488">
        Twelve lots, each with its papers and its photos.
      </Typography>
      <TextButton variant="filled" size="lg">
        See the lots
      </TextButton>
    </section>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const caption = canvas.getByText('Closing this week')
    const display = canvas.getByRole('heading', { level: 4, name: 'Classic cars' })
    await expect(typeOf(caption)).toEqual(['12px', '16px', '600'])
    await expect(typeOf(display)).toEqual(
      atThisWidth({ phone: ['52px', '64px', '500'], desktop: ['72px', '88px', '500'] }),
    )
    await expect(typeOf(canvas.getByText(/^Twelve lots/))).toEqual(['16px', '20px', '400'])
    await expect(canvas.getAllByRole('button')).toHaveLength(1)
    await expect(caption.getBoundingClientRect().bottom).toBeLessThan(
      display.getBoundingClientRect().top,
    )
  },
}
export const Article: Story = {
  tags: ['!dev'],
  render: () => (
    <article className="flex max-w-576 flex-col gap-32">
      <Typography asChild variant="headline">
        <h4>{HEADLINE}</h4>
      </Typography>
      <section aria-labelledby="article-body" className="flex flex-col gap-12">
        <Typography asChild variant="heading">
          <h5 id="article-body">{BODY_HEADING}</h5>
        </Typography>
        <Typography variant="body">
          Look at the car from one end, along its side. A door or a wing that was repaired bends the
          reflection where the rest of the side keeps it straight.
        </Typography>
        <Typography variant="body">
          Rust starts where water stays, so ask for a photo of the floor and of the sills.
        </Typography>
      </section>
      <section aria-labelledby="article-papers" className="flex flex-col gap-12">
        <Typography asChild variant="heading">
          <h5 id="article-papers">{PAPERS_HEADING}</h5>
        </Typography>
        <Typography asChild variant="title">
          <h6>{PLATE_TITLE}</h6>
        </Typography>
        <Typography variant="body">
          The number on the plate, on the papers and on the frame is one number.
        </Typography>
      </section>
      <footer className="flex flex-col items-start gap-4">
        <Palette asChild responsive color="main" variant="flattened" className="rounded-4 underline">
          <Typography asChild variant="legend">
            <a href="#article-body" target="_self">
              {LINK}
            </a>
          </Typography>
        </Palette>
        <Typography variant="footnote">{NOTE}</Typography>
      </footer>
    </article>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const headline = canvas.getByRole('heading', { level: 4, name: HEADLINE })
    const title = canvas.getByRole('heading', { level: 6, name: PLATE_TITLE })
    await expect(typeOf(headline)).toEqual(
      atThisWidth({ phone: ['32px', '40px', '600'], desktop: ['44px', '56px', '600'] }),
    )
    for (const name of [BODY_HEADING, PAPERS_HEADING]) {
      await expect(typeOf(canvas.getByRole('heading', { level: 5, name }))).toEqual(
        atThisWidth({ phone: ['20px', '24px', '700'], desktop: ['28px', '36px', '700'] }),
      )
    }
    await expect(typeOf(title)).toEqual(['16px', '20px', '700'])
    await expect(typeOf(canvas.getByText(/^Rust starts/))).toEqual(['16px', '20px', '400'])
    await expect(typeOf(canvas.getByRole('link', { name: LINK }))).toEqual(['16px', '20px', '600'])
    await expect(typeOf(canvas.getByText(NOTE))).toEqual(['12px', '16px', '500'])
  },
}
