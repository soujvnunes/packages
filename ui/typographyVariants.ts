export const TYPOGRAPHY_VARIANTS = {
  footnote: 'text-footnote',
  label: 'text-label uppercase',
  legend: 'text-legend',
  body: 'text-body',
  title: 'text-title',
  heading: 'text-heading',
  headline: 'text-headline',
  display: 'text-display',
} as const
export const STRUCTURE_TYPE = 'structure-type'
export type TypographyVariant = keyof typeof TYPOGRAPHY_VARIANTS
