import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ProportionChart } from './ProportionChart'
afterEach(cleanup)
const rowOf = (base: number, size: string) => {
  const table = screen.getByRole('table', { name: `Height base ${base}` })
  const row = within(table).getByRole('rowheader', { name: size }).closest('tr')
  if (!row) throw new Error(`The ${size} row of base ${base} is missing.`)
  return within(row)
    .getAllByRole('cell')
    .slice(0, -1)
    .map((cell) => cell.textContent)
}
describe('ProportionChart', () => {
  it('draws one table per height base from 40 to 60 in steps of 4', () => {
    render(<ProportionChart />)
    expect(
      screen.getAllByRole('table').map((table) => table.querySelector('caption')?.textContent),
    ).toEqual([
      'Height base 40',
      'Height base 44',
      'Height base 48',
      'Height base 52',
      'Height base 56',
      'Height base 60',
    ])
  })
  it('derives the values the design states at the default bases of 40 and 20', () => {
    render(<ProportionChart />)
    expect(rowOf(40, 'small')).toEqual(['24', '12', '6', '4', '8', '12', '4'])
    expect(rowOf(40, 'medium')).toEqual(['40', '20', '10', '8', '12', '20', '8'])
    expect(rowOf(40, 'large')).toEqual(['64', '32', '16', '12', '16', '32', '16'])
  })
  it('rounds small and large down to the ladder, so 48 gives 28 and 76', () => {
    render(<ProportionChart />)
    expect(rowOf(48, 'small')[0]).toBe('28')
    expect(rowOf(48, 'large')[0]).toBe('76')
  })
  it('keeps the quarter exact off the ladder, so a 44 base pads a slot side by 11', () => {
    render(<ProportionChart />)
    expect(rowOf(44, 'medium')[2]).toBe('11')
  })
  it('keeps the radius of each size at every height base, since the radius has a base of its own', () => {
    render(<ProportionChart />)
    for (const [size, radius] of Object.entries({ small: '12', medium: '20', large: '32' })) {
      expect(rowOf(40, size)[5]).toBe(radius)
      expect(rowOf(60, size)[5]).toBe(radius)
    }
  })
})
