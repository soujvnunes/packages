import { expect } from 'storybook/test'
import type { StructureSize } from '../../Structure'
import type { TypographyVariant } from '../../typographyVariants'
const DESKTOP = 1024
export const VIEWPORTS = { phone: { viewport: 320 }, desktop: { viewport: DESKTOP } }
type Screen = keyof typeof VIEWPORTS
const LINES = {
  footnote: { phone: 16, desktop: 16 },
  label: { phone: 16, desktop: 16 },
  legend: { phone: 20, desktop: 20 },
  body: { phone: 20, desktop: 20 },
  title: { phone: 20, desktop: 20 },
  heading: { phone: 24, desktop: 36 },
  headline: { phone: 40, desktop: 56 },
  display: { phone: 64, desktop: 88 },
} satisfies Record<TypographyVariant, Record<Screen, number>>
export const STRUCTURE_ICON_BOXES = { sm: 12, md: 20, lg: 32 } satisfies Record<StructureSize, number>
export const atThisWidth = <Value>(values: Record<Screen, Value>) =>
  values[window.innerWidth < DESKTOP ? 'phone' : 'desktop']
export const expectSquare = async (icon: Element, side: number) => {
  const { width, height } = getComputedStyle(icon)
  await expect([width, height]).toEqual([`${side}px`, `${side}px`])
}
export const expectLine = async (icon: Element, variant: TypographyVariant) => {
  const text = icon.closest('[data-slot="typography"]')
  if (!text) throw new Error(`The icon of ${variant} has no text around it.`)
  const line = atThisWidth(LINES[variant])
  await expect(getComputedStyle(text).lineHeight).toBe(`${line}px`)
  await expectSquare(icon, line)
}
