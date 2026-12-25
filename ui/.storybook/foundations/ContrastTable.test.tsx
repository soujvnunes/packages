import { cleanup, render, screen, within } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ContrastTable } from './ContrastTable'
vi.mock('../../theme.css?raw', () => ({
  default: readFileSync(join(import.meta.dirname, '../../theme.css'), 'utf8'),
}))
afterEach(cleanup)
const cellsOf = (role: string) => {
  const row = screen.getByRole('rowheader', { name: role }).closest('tr')
  if (!row) throw new Error(`The ${role} row is missing.`)
  return within(row)
    .getAllByRole('cell')
    .map((cell) => cell.textContent)
}
describe('ContrastTable', () => {
  it('measures each of the five roles from the theme stylesheet', () => {
    render(<ContrastTable />)
    expect(screen.getAllByRole('rowheader').map((header) => header.textContent)).toEqual([
      'main',
      'accent',
      'success',
      'warning',
      'error',
    ])
  })
  it('names a column per variant that paints a background, in each scheme', () => {
    render(<ContrastTable />)
    expect(screen.getAllByRole('columnheader').map((header) => header.textContent)).toEqual([
      'Role',
      'layered, dark',
      'elevated, dark',
      'filled, dark',
      'tinted, dark',
      'layered, light',
      'elevated, light',
      'filled, light',
      'tinted, light',
    ])
  })
  it('shows each ratio to two decimals beside its verdict, so the default theme reads as passing', () => {
    render(<ContrastTable />)
    for (const role of ['main', 'accent', 'success', 'warning', 'error']) {
      const cells = cellsOf(role)
      expect(cells).toHaveLength(8)
      for (const cell of cells) expect(cell).toMatch(/^\d+\.\d{2} to 1, passes$/)
    }
  })
})
