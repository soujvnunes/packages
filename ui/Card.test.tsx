import { StrictMode, createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Button } from './Button'
import { Card } from './Card'
import { CardDescription } from './CardDescription'
import { CardTitle } from './CardTitle'
const consoleError = vi.spyOn(console, 'error')
beforeEach(() => {
  consoleError.mockImplementation(() => {})
})
afterEach(() => {
  cleanup()
  consoleError.mockReset()
  vi.unstubAllEnvs()
})
describe('Card', () => {
  it('renders an article named by its CardTitle and described by its CardDescription', () => {
    render(
      <Card>
        <CardTitle>Lot 12</CardTitle>
        <CardDescription>Open until 20h</CardDescription>
      </Card>,
    )
    const card = screen.getByRole('article', { name: 'Lot 12', description: 'Open until 20h' })
    expect(card.getAttribute('data-slot')).toBe('card')
  })
  it('resolves its title and its description at any depth, around or inside the markup a product writes', () => {
    render(
      <Card>
        <header>
          <CardTitle>Lot 12</CardTitle>
        </header>
        <section>
          <div>
            <CardDescription>Open until 20h</CardDescription>
          </div>
        </section>
      </Card>,
    )
    expect(screen.getByRole('article', { name: 'Lot 12', description: 'Open until 20h' })).toBeTruthy()
  })
  it('keeps the ids of two cards on one page apart', () => {
    render(
      <>
        <Card>
          <CardTitle>Lot 12</CardTitle>
          <CardDescription>Open until 20h</CardDescription>
        </Card>
        <Card>
          <CardTitle>Lot 13</CardTitle>
          <CardDescription>Open until 21h</CardDescription>
        </Card>
      </>,
    )
    expect(screen.getByRole('article', { name: 'Lot 12', description: 'Open until 20h' })).toBeTruthy()
    expect(screen.getByRole('article', { name: 'Lot 13', description: 'Open until 21h' })).toBeTruthy()
  })
  it('logs nothing for a card with both parts', () => {
    render(
      <Card>
        <CardTitle>Lot 12</CardTitle>
        <CardDescription>Open until 20h</CardDescription>
      </Card>,
    )
    expect(consoleError).not.toHaveBeenCalled()
  })
  it('logs one error naming the part a card is missing, since its aria-describedby would point at nothing', () => {
    render(
      <Card>
        <CardTitle>Lot 12</CardTitle>
      </Card>,
    )
    expect(consoleError).toHaveBeenCalledTimes(1)
    expect(consoleError).toHaveBeenCalledWith(
      'A Card needs a CardTitle and a CardDescription inside it, and this one has no CardDescription.',
    )
  })
  it('names both parts in its one error when a card has neither', () => {
    render(<Card />)
    expect(consoleError).toHaveBeenCalledWith(
      'A Card needs a CardTitle and a CardDescription inside it, and this one has no CardTitle and no CardDescription.',
    )
  })
  it('logs its error once under StrictMode, which runs each effect twice', () => {
    render(
      <StrictMode>
        <Card>
          <CardTitle>Lot 12</CardTitle>
        </Card>
      </StrictMode>,
    )
    expect(consoleError).toHaveBeenCalledTimes(1)
  })
  it('logs nothing in production, where the check does not run', () => {
    vi.stubEnv('NODE_ENV', 'production')
    render(<Card />)
    expect(consoleError).not.toHaveBeenCalled()
  })
  it('hands the card slot, its classes and the ids it points at to the element a function child returns', () => {
    render(
      <Card className="gap-8">
        {(props) => (
          <section {...props}>
            <CardTitle>Lot 12</CardTitle>
            <CardDescription>Open until 20h</CardDescription>
          </section>
        )}
      </Card>,
    )
    const region = screen.getByRole('region', { name: 'Lot 12', description: 'Open until 20h' })
    expect(region.getAttribute('data-slot')).toBe('card')
    expect(region.classList.contains('card-parent')).toBe(true)
    expect(region.classList.contains('gap-8')).toBe(true)
    expect(region.classList.contains('gap-12')).toBe(false)
  })
  it('is a block with no height, radius 24 and padding 12, publishing its radius less its padding to what it holds', () => {
    render(
      <Card>
        <CardTitle>Lot 12</CardTitle>
        <CardDescription>Open until 20h</CardDescription>
        <Button>Bid</Button>
      </Card>,
    )
    const card = screen.getByRole('article', { name: 'Lot 12' })
    const classes = [...card.classList]
    expect(classes).toEqual(
      expect.arrayContaining([
        'card-parent',
        'rounded-24',
        'p-12',
        'bg-(--card-background-color)',
        'text-(--card-text-color)',
        'inset-ring-(--card-border-color)',
      ]),
    )
    expect(classes.filter((name) => /^(min-)?h-/.test(name))).toEqual([])
    expect(screen.getByRole('button', { name: 'Bid' }).parentElement).toBe(card)
  })
  it('passes the remaining article props through, and hands its ref to the article as a plain prop', () => {
    const ref = createRef<HTMLElement>()
    render(
      <Card ref={ref} title="Lot card">
        <CardTitle>Lot 12</CardTitle>
        <CardDescription>Open until 20h</CardDescription>
      </Card>,
    )
    const card = screen.getByRole('article', { name: 'Lot 12' })
    expect(card.getAttribute('title')).toBe('Lot card')
    expect(ref.current).toBe(card)
  })
})
