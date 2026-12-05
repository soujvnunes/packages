import { describe, expect, it } from 'vitest'
import { cn } from './cn'
describe('cn', () => {
  it('lets a later type variant replace an earlier one, since both set the font size', () => {
    expect(cn('text-label', 'text-heading')).toBe('text-heading')
  })
  it('keeps a type variant beside a role colour, since one is a size and the other a colour', () => {
    expect(cn('text-title', 'text-neutral-60')).toBe('text-title text-neutral-60')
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
