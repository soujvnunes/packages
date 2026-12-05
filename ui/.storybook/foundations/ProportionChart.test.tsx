import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ProportionChart } from './ProportionChart'
afterEach(cleanup)
const rowOf = (base: number, size: string) => {
  const table = screen.getByRole('table', { name: `Base ${base}` })
  const row = within(table).getByRole('rowheader', { name: size }).closest('tr')
  if (!row) throw new Error(`The ${size} row of base ${base} is missing.`)
  return within(row)
    .getAllByRole('cell')
    .slice(0, -1)
    .map((cell) => cell.textContent)
}
describe('ProportionChart', () => {
  it('draws one table per base from 40 to 60 in steps of 4', () => {
    render(<ProportionChart />)
    expect(
      screen.getAllByRole('table').map((table) => table.querySelector('caption')?.textContent),
    ).toEqual(['Base 40', 'Base 44', 'Base 48', 'Base 52', 'Base 56', 'Base 60'])
  })
  it('derives the values the design states at the default base of 40', () => {
    render(<ProportionChart />)
    expect(rowOf(40, 'sm')).toEqual(['24', '12', '12', '4', '6', '8', '4', '12'])
    expect(rowOf(40, 'md')).toEqual(['40', '20', '20', '8', '10', '12', '4', '16'])
    expect(rowOf(40, 'lg')).toEqual(['64', '32', '32', '12', '16', '16', '8', '24'])
  })
  it('rounds sm and lg down to the ladder, so 48 gives 28 and 76', () => {
    render(<ProportionChart />)
    expect(rowOf(48, 'sm')[0]).toBe('28')
    expect(rowOf(48, 'lg')[0]).toBe('76')
  })
  it('keeps the quarter exact off the ladder, so a 44 base pads an icon side by 11', () => {
    render(<ProportionChart />)
    expect(rowOf(44, 'md')[4]).toBe('11')
  })
})
