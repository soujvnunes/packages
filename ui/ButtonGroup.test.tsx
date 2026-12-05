import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Button } from './Button'
import { BUTTON_GROUP_ORIENTATIONS, ButtonGroup } from './ButtonGroup'
import { Input } from './Input'
const SEAMS = {
  horizontal: ['*:not-first:border-s-0', '*:not-first:rounded-s-none', '*:not-last:rounded-e-none'],
  vertical: ['*:not-first:border-t-0', '*:not-first:rounded-t-none', '*:not-last:rounded-b-none'],
} satisfies Record<(typeof BUTTON_GROUP_ORIENTATIONS)[number], string[]>
afterEach(cleanup)
describe('ButtonGroup', () => {
  it('renders a group named by its label, horizontal by default, around its buttons', () => {
    render(
      <ButtonGroup aria-label="Sort">
        <Button>Newest</Button>
        <Button>Ending soon</Button>
      </ButtonGroup>,
    )
    const group = screen.getByRole('group', { name: 'Sort' })
    expect(group.getAttribute('data-slot')).toBe('button-group')
    expect(group.getAttribute('data-orientation')).toBe('horizontal')
    expect(screen.getAllByRole('button').every((button) => group.contains(button))).toBe(true)
  })
  it('takes the role it is given in place of group', () => {
    render(<ButtonGroup role="toolbar" aria-label="Lot actions" />)
    expect(screen.getByRole('toolbar', { name: 'Lot actions' }).getAttribute('data-slot')).toBe(
      'button-group',
    )
  })
  it.each(BUTTON_GROUP_ORIENTATIONS)(
    'joins %s children with one border at each seam, square inner corners and round outer ones',
    (orientation) => {
      render(
        <ButtonGroup aria-label="Sort" orientation={orientation}>
          <Button>Newest</Button>
          <Input aria-label="Search" />
          <Button>Ending soon</Button>
        </ButtonGroup>,
      )
      const group = screen.getByRole('group', { name: 'Sort' })
      expect(group.getAttribute('data-orientation')).toBe(orientation)
      expect([...group.classList]).toEqual(expect.arrayContaining(SEAMS[orientation]))
      expect([...group.children].map((child) => child.getAttribute('data-slot'))).toEqual([
        'button',
        'input',
        'button',
      ])
    },
  )
  it('draws its seams by dropping a border, never by pulling a child over its neighbour, so no stacking order decides which border shows', () => {
    render(<ButtonGroup aria-label="Sort" orientation="vertical" />)
    const classes = [...screen.getByRole('group', { name: 'Sort' }).classList]
    expect(classes.filter((name) => /(^|:)-m[setbxy]?-|(^|:)z-/.test(name))).toEqual([])
  })
  it('is 64 high at least inside a radius of 32, and publishes that pair to the controls it joins', () => {
    render(<ButtonGroup aria-label="Sort" />)
    expect([...screen.getByRole('group', { name: 'Sort' }).classList]).toEqual(
      expect.arrayContaining([
        'button-group-parent',
        'min-h-64',
        'rounded-32',
        'p-12',
        'bg-(--button-group-background-color)',
        'text-(--button-group-text-color)',
        'inset-ring-(--button-group-border-color)',
      ]),
    )
  })
  it('makes a tab list with asChild: the tablist role stays, and each tab built from a Button stays a tab', () => {
    render(
      <ButtonGroup asChild>
        <div role="tablist" aria-label="Lot">
          <Button asChild stateful>
            <button type="button" role="tab" aria-selected>
              Bids
            </button>
          </Button>
          <Button asChild stateful>
            <button type="button" role="tab" aria-selected={false}>
              History
            </button>
          </Button>
        </div>
      </ButtonGroup>,
    )
    const list = screen.getByRole('tablist', { name: 'Lot' })
    expect(list.getAttribute('data-slot')).toBe('button-group')
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual(['Bids', 'History'])
    expect(screen.queryByRole('group')).toBeNull()
  })
  it('lets the class of its asChild element win over its own through cn, so a product padding is never lost to stylesheet order', () => {
    render(
      <ButtonGroup asChild>
        <div role="tablist" aria-label="Lot" className="p-8" />
      </ButtonGroup>,
    )
    const list = screen.getByRole('tablist', { name: 'Lot' })
    expect(list.classList.contains('p-8')).toBe(true)
    expect(list.classList.contains('p-12')).toBe(false)
  })
  it('lets a product class win over its own through cn, and passes the remaining div props through', () => {
    render(<ButtonGroup aria-label="Sort" className="p-8" title="Sort the lots" />)
    const group = screen.getByRole('group', { name: 'Sort' })
    expect(group.classList.contains('p-8')).toBe(true)
    expect(group.classList.contains('p-12')).toBe(false)
    expect(group.getAttribute('title')).toBe('Sort the lots')
  })
  it('hands its ref to the div root as a plain prop', () => {
    const ref = createRef<HTMLDivElement>()
    render(<ButtonGroup ref={ref} aria-label="Sort" />)
    expect(ref.current).toBe(screen.getByRole('group', { name: 'Sort' }))
  })
})
