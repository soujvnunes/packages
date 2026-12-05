import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Card } from './Card'
import { CardDescription } from './CardDescription'
import { CardTitle } from './CardTitle'
afterEach(cleanup)
describe('CardTitle', () => {
  it('takes the title id of the Card it sits in, so the Card is named by it', () => {
    render(
      <Card>
        <CardTitle id="ignored">Lot 12</CardTitle>
        <CardDescription>Open until 20h</CardDescription>
      </Card>,
    )
    const title = screen.getByRole('heading', { level: 2, name: 'Lot 12' })
    expect(title.getAttribute('data-slot')).toBe('card-title')
    expect(screen.getByRole('article').getAttribute('aria-labelledby')).toBe(title.id)
  })
  it('takes its heading level from the caller, so a card under a section heading keeps the outline in order', () => {
    render(
      <Card>
        <CardTitle level={3}>Lot 12</CardTitle>
        <CardDescription>Open until 20h</CardDescription>
      </Card>,
    )
    const title = screen.getByRole('heading', { level: 3, name: 'Lot 12' })
    expect(screen.getByRole('article', { name: 'Lot 12' }).getAttribute('aria-labelledby')).toBe(
      title.id,
    )
  })
  it('keeps the id a product gives it outside a Card, where there is nothing to name', () => {
    render(<CardTitle id="lot-title">Lot 12</CardTitle>)
    expect(screen.getByRole('heading', { name: 'Lot 12' }).id).toBe('lot-title')
  })
  it('sets no id outside a Card when none is given', () => {
    render(<CardTitle>Lot 12</CardTitle>)
    expect(screen.getByRole('heading', { name: 'Lot 12' }).hasAttribute('id')).toBe(false)
  })
  it('hands the id and the slot to the element a function child returns, where the product sets its own ref', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Card>
        <CardTitle className="text-title">
          {(props) => (
            <span ref={ref} {...props}>
              Lot 12
            </span>
          )}
        </CardTitle>
        <CardDescription>Open until 20h</CardDescription>
      </Card>,
    )
    const title = screen.getByText('Lot 12')
    expect(title.tagName).toBe('SPAN')
    expect(title.getAttribute('data-slot')).toBe('card-title')
    expect(title.classList.contains('text-title')).toBe(true)
    expect(ref.current).toBe(title)
    expect(screen.getByRole('article', { name: 'Lot 12' })).toBeTruthy()
  })
  it('passes the remaining heading props through, and hands its ref to the h2 as a plain prop', () => {
    const ref = createRef<HTMLHeadingElement>()
    render(
      <CardTitle ref={ref} className="text-title" title="Name">
        Lot 12
      </CardTitle>,
    )
    const title = screen.getByRole('heading', { name: 'Lot 12' })
    expect(title.getAttribute('class')).toBe('text-title')
    expect(title.getAttribute('title')).toBe('Name')
    expect(ref.current).toBe(title)
  })
})
