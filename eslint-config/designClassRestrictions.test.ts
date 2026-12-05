import { describe, expect, it } from 'vitest'
import { DESIGN_CLASS_RESTRICTIONS, designClassRestrictions } from './designClassRestrictions'
const ENTRY_KEYS = Object.keys(DESIGN_CLASS_RESTRICTIONS)
const flags = (key: keyof typeof DESIGN_CLASS_RESTRICTIONS, className: string) =>
  className.match(DESIGN_CLASS_RESTRICTIONS[key].pattern) !== null
describe('designClassRestrictions', () => {
  it('returns every keyed entry in order, each with a message', () => {
    const restrictions = designClassRestrictions({ dark: false })
    expect(restrictions).toEqual(Object.values(DESIGN_CLASS_RESTRICTIONS))
    for (const restriction of restrictions) expect(restriction.message).not.toBe('')
  })
  it('drops the dark entry and keeps the others when dark is allowed', () => {
    const restrictions = designClassRestrictions({ dark: true })
    expect(restrictions).toHaveLength(ENTRY_KEYS.length - 1)
    expect(restrictions).not.toContain(DESIGN_CLASS_RESTRICTIONS.darkVariant)
    expect(restrictions.some((entry) => 'dark:bg-surface'.match(entry.pattern))).toBe(false)
  })
  describe('responsive variants other than lg', () => {
    it.each(['sm:flex', 'md:flex', 'max-sm:hidden', 'max-md:hidden', 'hover:md:flex', 'lg:sm:flex'])(
      'flags %s',
      (className) => expect(flags('responsiveVariant', className)).toBe(true),
    )
    it.each(['flex', 'lg:flex', 'hover:lg:flex', 'max-lg:flex', 'text-small', 'group-hover:flex'])(
      'passes %s',
      (className) => expect(flags('responsiveVariant', className)).toBe(false),
    )
  })
  describe('the dark variant', () => {
    it.each(['dark:bg-surface', 'hover:dark:bg-surface', 'lg:dark:bg-surface'])(
      'flags %s',
      (className) => expect(flags('darkVariant', className)).toBe(true),
    )
    it.each(['bg-surface', 'lg:bg-surface', 'hover:bg-surface'])('passes %s', (className) =>
      expect(flags('darkVariant', className)).toBe(false),
    )
  })
  describe('motion without motion-safe', () => {
    it.each([
      'transition',
      'transition-colors',
      'animate-spin',
      'duration-300',
      'ease-in',
      'delay-150',
      'hover:transition',
      'lg:duration-300',
      'transition!',
    ])('flags %s', (className) => expect(flags('motion', className)).toBe(true))
    it.each([
      'motion-safe:transition',
      'motion-safe:transition-colors',
      'motion-safe:animate-spin',
      'motion-safe:duration-300',
      'motion-safe:lg:ease-in',
      'hover:motion-safe:delay-150',
      'transition-none',
      'animate-none',
      'lg:transition-none',
      'translate-x-4',
    ])('passes %s', (className) => expect(flags('motion', className)).toBe(false))
  })
  describe('stock font sizes', () => {
    it.each([
      'text-xs',
      'text-sm',
      'text-base',
      'text-lg',
      'text-xl',
      'text-2xl',
      'text-9xl',
      'lg:text-sm',
      'hover:lg:text-xl',
      'text-sm/6',
    ])('flags %s', (className) => expect(flags('fontSize', className)).toBe(true))
    it.each([
      'text-body',
      'text-heading',
      'lg:text-body',
      'text-foreground',
      'text-10xl',
      'context-sm',
    ])('passes %s', (className) => expect(flags('fontSize', className)).toBe(false))
  })
  describe('spacing takes 0 and the general set', () => {
    it.each([
      'p-10',
      'gap-104',
      'p-116',
      'p-2',
      'px-10',
      'mt-0.5',
      'gap-x-2',
      'space-y-6',
      'inset-1',
      'top-3',
      'start-5',
      'p-px',
      'ml-1280',
      '-mt-10',
      '-inset-x-2',
      'lg:p-2',
      'hover:lg:-ml-10',
      'p-2!',
    ])('flags %s', (className) => expect(flags('spacingUnit', className)).toBe(true))
    it.each([
      'p-0',
      'p-4',
      'p-20',
      'px-8',
      'mt-12',
      'gap-16',
      'gap-96',
      'gap-y-24',
      'space-x-40',
      'inset-64',
      'right-96',
      'p-84',
      '-ml-8',
      '-mt-96',
      'lg:p-4',
      'motion-safe:lg:-ml-12',
      'left-1/2',
      'mx-auto',
      'w-168',
      'row-start-2',
      'flex-1',
    ])('passes %s', (className) => expect(flags('spacingUnit', className)).toBe(false))
  })
  describe('sizing takes 0, the general set and the layout set', () => {
    it.each([
      'w-100',
      'w-168',
      'w-104',
      'w-px',
      'w-2',
      'w-1.5',
      'h-10',
      'size-1',
      'min-w-1',
      'max-w-100',
      'basis-3',
      'max-h-2000',
      'lg:w-100',
      'w-100!',
    ])('flags %s', (className) => expect(flags('sizingUnit', className)).toBe(true))
    it.each([
      'w-0',
      'w-304',
      'max-w-1280',
      'max-w-488',
      'h-64',
      'h-4',
      'basis-488',
      'size-32',
      'min-w-0',
      'min-h-16',
      'max-h-96',
      'w-84',
      'w-88',
      'w-92',
      'w-96',
      'h-84',
      'lg:w-488',
      'w-full',
      'h-auto',
      'size-fit',
      'p-10',
    ])('passes %s', (className) => expect(flags('sizingUnit', className)).toBe(false))
  })
  describe('opacity modifiers on a colour', () => {
    it.each([
      'bg-surface/50',
      'text-foreground/70',
      'border-line/20',
      'ring-focus/40',
      'outline-line/10',
      'fill-icon/60',
      'stroke-icon/60',
      'divide-line/20',
      'shadow-shade/30',
      'from-surface/50',
      'via-surface/50',
      'to-surface/50',
      'hover:bg-surface/50',
      'lg:hover:text-foreground/70',
      'bg-(--brand)/50',
    ])('flags %s', (className) => expect(flags('opacity', className)).toBe(true))
    it.each([
      'bg-surface',
      'bg-surface-alpha-50',
      'text-foreground',
      'hover:bg-surface',
      'w-1/2',
      'translate-x-1/2',
      'aspect-16/9',
      'bg-linear-to-r/oklch',
      'bg-radial/srgb',
      'text-heading/tight',
    ])('passes %s', (className) => expect(flags('opacity', className)).toBe(false))
  })
  describe('a cap is a layout unit by its number, never a name', () => {
    it.each([
      'max-w-xl',
      'max-w-prose',
      'max-w-screen-lg',
      'max-w-page',
      'max-w-panel',
      'max-w-7xl',
      'lg:max-w-prose',
      'hover:lg:max-w-screen-md',
      'max-w-xl!',
      'max-w-(--page)',
    ])('flags %s', (className) => expect(flags('namedCap', className)).toBe(true))
    it.each([
      'max-w-full',
      'max-w-none',
      'max-w-fit',
      'max-w-min',
      'max-w-max',
      'max-w-1280',
      'max-w-488',
      'lg:max-w-488',
      'w-full',
      'min-w-0',
      'max-h-24',
    ])('passes %s', (className) => expect(flags('namedCap', className)).toBe(false))
  })
  describe('a width from a column count or a fraction', () => {
    it.each([
      'col-span-8',
      'col-span-6',
      'col-start-2',
      'col-end-3',
      'grid-cols-4',
      'grid-cols-12',
      'grid-cols-subgrid',
      'w-1/2',
      'basis-1/3',
      'h-2/3',
      'max-w-1/2',
      'lg:col-span-6',
      'lg:w-1/2',
    ])('flags %s', (className) => expect(flags('columnOrFraction', className)).toBe(true))
    it.each([
      'col-span-full',
      'grid-cols-1',
      'grid-cols-2',
      'grid-cols-3',
      'grid-cols-none',
      'row-start-2',
      'translate-x-1/2',
      'aspect-16/9',
      'left-1/2',
      'flex-1',
      'w-full',
      'w-304',
    ])('passes %s', (className) => expect(flags('columnOrFraction', className)).toBe(false))
  })
})
