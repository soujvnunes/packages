import { describe, expect, it } from 'vitest'
import { cn } from './cn'
import { TYPOGRAPHY_VARIANTS } from './typographyVariants'
describe('cn', () => {
  it('lets a later type variant replace an earlier one, since both set the font size', () => {
    expect(cn('text-label', 'text-heading')).toBe('text-heading')
  })
  it('reads every Typography variant as a font size, so a variant added there merges here too', () => {
    for (const classes of Object.values(TYPOGRAPHY_VARIANTS)) {
      const textClasses = cn('text-main', classes, 'text-footnote')
        .split(' ')
        .filter((className) => className.startsWith('text-'))
      expect(textClasses).toEqual(['text-main', 'text-footnote'])
    }
  })
  it('lets a type variant replace the type taken from a Structure in any order, since that type is the fallback of a text with none', () => {
    expect(cn('structure-type', 'text-heading')).toBe('text-heading')
    expect(cn('text-heading text-main', 'structure-type')).toBe('text-heading text-main')
  })
  it('keeps a type variant beside a role colour, since one is a size and the other a colour', () => {
    expect(cn('text-title', 'text-main')).toBe('text-title text-main')
  })
  it('lets a later numbered radius replace an earlier one', () => {
    expect(cn('rounded-24', 'rounded-8')).toBe('rounded-8')
  })
  it('lets a numbered radius replace a stock one and the reverse', () => {
    expect(cn('rounded-full', 'rounded-48')).toBe('rounded-48')
    expect(cn('rounded-4', 'rounded-none')).toBe('rounded-none')
  })
  it('drops the falsy values clsx drops before it merges', () => {
    expect(cn('size-24', false, undefined, null, ['size-20'])).toBe('size-20')
  })
})
