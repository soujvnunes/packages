import { describe, expect, it } from 'vitest'
import { UNITS } from './units'
describe('UNITS', () => {
  it('runs the general set from 4 to 96 in steps of 4, twenty-four values', () => {
    expect(UNITS.general).toHaveLength(24)
    expect(UNITS.general[0]).toBe(4)
    expect(UNITS.general.at(-1)).toBe(96)
    expect(UNITS.general.every((unit, index) => unit === 4 + index * 4)).toBe(true)
  })
  it('derives the eight type units from the two golden chains, below the first layout unit', () => {
    expect(UNITS.type).toEqual([12, 16, 20, 28, 32, 44, 52, 72])
  })
  it('derives the twelve layout units from the two golden chains, so no page lists a copied number', () => {
    expect(UNITS.layout).toEqual([84, 116, 136, 188, 220, 304, 356, 488, 576, 792, 932, 1280])
  })
  it('keeps every golden unit on a multiple of 4', () => {
    expect([...UNITS.type, ...UNITS.layout].every((unit) => unit % 4 === 0)).toBe(true)
  })
})
