import { describe, expect, it } from 'vitest'
import { SPACING_UNITS } from './units'
describe('SPACING_UNITS', () => {
  it('runs from 4 to 96 in steps of 4, twenty-four values', () => {
    expect(SPACING_UNITS).toHaveLength(24)
    expect(SPACING_UNITS[0]).toBe(4)
    expect(SPACING_UNITS.at(-1)).toBe(96)
    expect(SPACING_UNITS.every((unit, index) => unit === 4 + index * 4)).toBe(true)
  })
})
