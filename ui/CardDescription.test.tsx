import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Card } from './Card'
import { CardDescription } from './CardDescription'
import { CardTitle } from './CardTitle'
afterEach(cleanup)
describe('CardDescription', () => {
  it('takes the description id of the Card it sits in, so the Card is described by it', () => {
    render(
      <Card>
        <CardTitle>Lot 12</CardTitle>
        <CardDescription id="ignored">Open until 20h</CardDescription>
      </Card>,
    )
    const description = screen.getByText('Open until 20h')
    expect(description.tagName).toBe('P')
    expect(description.getAttribute('data-slot')).toBe('card-description')
    expect(screen.getByRole('article').getAttribute('aria-describedby')).toBe(description.id)
  })
  it('sets no id outside a Card when none is given, where there is nothing to describe', () => {
    render(<CardDescription>Open until 20h</CardDescription>)
    expect(screen.getByText('Open until 20h').hasAttribute('id')).toBe(false)
  })
  it('hands the id and the slot to a span a function child returns, where the product sets a ref typed for that span', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Card>
        <CardTitle>Lot 12</CardTitle>
        <CardDescription>
          {(props) => (
            <span ref={ref} {...props}>
              Open until 20h
            </span>
          )}
        </CardDescription>
      </Card>,
    )
    const description = screen.getByText('Open until 20h')
    expect(description.tagName).toBe('SPAN')
    expect(description.getAttribute('data-slot')).toBe('card-description')
    expect(ref.current).toBe(description)
    expect(screen.getByRole('article', { description: 'Open until 20h' })).toBeTruthy()
  })
  it('passes the remaining paragraph props through, and hands its ref to the p as a plain prop', () => {
    const ref = createRef<HTMLParagraphElement>()
    render(
      <CardDescription ref={ref} className="text-body" title="Closing">
        Open until 20h
      </CardDescription>,
    )
    const description = screen.getByText('Open until 20h')
    expect(description.getAttribute('class')).toBe('text-body')
    expect(description.getAttribute('title')).toBe('Closing')
    expect(ref.current).toBe(description)
  })
})
