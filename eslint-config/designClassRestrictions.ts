const anyOf = (parts: readonly string[]): string => `(?:${parts.join('|')})`
const CLASS_START = '(?:^|:)!?'
const CLASS_END = '!?$'
const CLASS_VALUE = '[^\\s!]+'
const GENERAL_UNIT_FIRST = 4
const GENERAL_UNIT_LAST = 96
const GENERAL_UNIT_STEP = 4
const GENERAL_UNITS = Array.from(
  { length: (GENERAL_UNIT_LAST - GENERAL_UNIT_FIRST) / GENERAL_UNIT_STEP + 1 },
  (_, index) => GENERAL_UNIT_FIRST + index * GENERAL_UNIT_STEP,
)
const LAYOUT_UNITS = [84, 116, 136, 188, 220, 304, 356, 488, 576, 792, 932, 1280] as const
type GeneralUnit = (typeof GENERAL_UNITS)[number]
type LayoutUnit = (typeof LAYOUT_UNITS)[number]
const unitsOf = (...sets: (readonly (0 | GeneralUnit | LayoutUnit)[])[]): string[] => [
  ...new Set(sets.flat().map(String)),
]
const SPACING_UNITS = unitsOf([0], GENERAL_UNITS)
const SIZING_UNITS = unitsOf([0], GENERAL_UNITS, LAYOUT_UNITS)
const GENERAL_SET = `the general set (${GENERAL_UNIT_FIRST} to ${GENERAL_UNIT_LAST} in steps of ${GENERAL_UNIT_STEP})`
const LAYOUT_SET = `the layout set (${LAYOUT_UNITS.join(', ')})`
const SPACING_UTILITIES = [
  'p[xytrblse]?',
  'm[xytrblse]?',
  'gap(?:-[xy])?',
  'space-[xy]',
  'inset(?:-[xy])?',
  'top',
  'right',
  'bottom',
  'left',
  'start',
  'end',
]
const SIZING_UTILITIES = ['w', 'h', 'size', 'min-w', 'min-h', 'max-w', 'max-h', 'basis']
const COLOUR_UTILITIES = [
  'bg',
  'text',
  'border',
  'ring',
  'outline',
  'fill',
  'stroke',
  'divide',
  'shadow',
  'from',
  'via',
  'to',
]
const MOTION_UTILITIES = [
  `transition(?:-(?!none${CLASS_END})${CLASS_VALUE})?`,
  `animate-(?!none${CLASS_END})${CLASS_VALUE}`,
  `duration-${CLASS_VALUE}`,
  `ease-${CLASS_VALUE}`,
  `delay-${CLASS_VALUE}`,
]
const STOCK_FONT_SIZES = ['xs', 'sm', 'base', 'lg', 'xl', '[2-9]xl']
const UNBOUNDED_CAPS = ['full', 'none', 'fit', 'min', 'max']
const RESPONSIVE_VARIANTS = '(?:^|:)(?:max-)?(?:sm|md):'
const DARK_VARIANT = '(?:^|:)dark:'
const MOTION_SAFE_VARIANT = '(?:.*:)?motion-safe:'
const MOTION_PATTERN = `^(?!${MOTION_SAFE_VARIANT})(?:.*:)?!?${anyOf(MOTION_UTILITIES)}${CLASS_END}`
const FONT_SIZE_PATTERN = `${CLASS_START}text-${anyOf(STOCK_FONT_SIZES)}(?:/${CLASS_VALUE})?${CLASS_END}`
const offScalePattern = (sign: string, utilities: readonly string[], units: readonly string[]) =>
  `${CLASS_START}${sign}${anyOf(utilities)}-(?!${anyOf(units)}${CLASS_END})(?:\\d+(?:\\.\\d+)?|px)${CLASS_END}`
const SPACING_PATTERN = offScalePattern('-?', SPACING_UTILITIES, SPACING_UNITS)
const SIZING_PATTERN = offScalePattern('', SIZING_UTILITIES, SIZING_UNITS)
const OPACITY_PATTERN = `${CLASS_START}${anyOf(COLOUR_UTILITIES)}-(?:[a-zA-Z0-9-]+|\\([^)\\s]+\\))/(?:\\d+(?:\\.\\d+)?|\\[[^\\]\\s]+\\]|\\([^)\\s]+\\))${CLASS_END}`
const NAMED_CAP_PATTERN = `${CLASS_START}max-w-(?!${anyOf(UNBOUNDED_CAPS)}${CLASS_END})(?!\\d+(?:\\.\\d+)?(?:/\\d+)?${CLASS_END})(?=[a-zA-Z0-9])${CLASS_VALUE}${CLASS_END}`
const COLUMN_OR_FRACTION_PATTERN = `${CLASS_START}(?:col-(?:span|start|end)-\\d+|grid-cols-(?:[4-9]|[1-9]\\d+|subgrid)|${anyOf(SIZING_UTILITIES)}-\\d+/\\d+)${CLASS_END}`
export const DESIGN_CLASS_RESTRICTIONS = {
  responsiveVariant: {
    pattern: RESPONSIVE_VARIANTS,
    message:
      'Use one responsive switch, at `lg:`. Drop the `sm:`, `md:`, `max-sm:` and `max-md:` variants.',
  },
  darkVariant: {
    pattern: DARK_VARIANT,
    message: 'Avoid the `dark:` variant, or turn dark mode on with `design: { dark: true }`.',
  },
  motion: {
    pattern: MOTION_PATTERN,
    message:
      'Put motion behind `motion-safe:` so reduced-motion users get none; only `transition-none` and `animate-none` pass without it.',
  },
  fontSize: {
    pattern: FONT_SIZE_PATTERN,
    message:
      'Avoid a stock font size (`text-xs` to `text-9xl`); use a type scale alias from the theme.',
  },
  spacingUnit: {
    pattern: SPACING_PATTERN,
    message: `Spacing takes 0 or ${GENERAL_SET}; this number is off it, and \`px\` is too.`,
  },
  sizingUnit: {
    pattern: SIZING_PATTERN,
    message: `A size takes 0, ${GENERAL_SET} or ${LAYOUT_SET}; this number is in neither set. A keyword such as \`w-full\` is fine.`,
  },
  opacity: {
    pattern: OPACITY_PATTERN,
    message:
      'Avoid a `/N` modifier on a colour or a text utility; use an alpha colour token or a type scale alias from the theme.',
  },
  namedCap: {
    pattern: NAMED_CAP_PATTERN,
    message: `A cap is a layout unit written by its number, such as \`max-w-488\` or \`max-w-1280\`, never a name. The layout set is ${LAYOUT_UNITS.join(', ')}.`,
  },
  columnOrFraction: {
    pattern: COLUMN_OR_FRACTION_PATTERN,
    message: `Do not set a width from a column count or a fraction: a block hugs its content, fills its container (\`w-full\`, \`flex-1\`) or takes a layout unit (${LAYOUT_SET}). \`col-span-full\` and \`grid-cols-1\` to \`grid-cols-3\` are fine.`,
  },
} satisfies Record<string, { pattern: string; message: string }>
const DARK_KEY: keyof typeof DESIGN_CLASS_RESTRICTIONS = 'darkVariant'
export const designClassRestrictions = ({ dark }: { dark: boolean }) =>
  Object.entries(DESIGN_CLASS_RESTRICTIONS)
    .filter(([key]) => !dark || key !== DARK_KEY)
    .map(([, restriction]) => restriction)
