const STEP = 4
const GOLDEN_RATIO = (1 + Math.sqrt(5)) / 2
const GENERAL_BOUNDS = { from: 4, to: 96 } as const
const GOLDEN_CHAINS = [
  { top: 1280, bottom: 12 },
  { top: 932, bottom: 20 },
] as const
const LAYOUT_FLOOR = 84
const onStep = (value: number) => Math.round(value / STEP) * STEP
const chainOf = ({ top, bottom }: (typeof GOLDEN_CHAINS)[number]) =>
  Array.from({ length: Math.round(Math.log(top / bottom) / Math.log(GOLDEN_RATIO)) + 1 }, (_, power) =>
    onStep(top / GOLDEN_RATIO ** power),
  )
const GOLDEN_UNITS = GOLDEN_CHAINS.flatMap(chainOf).sort((a, b) => a - b)
export const UNITS = {
  general: Array.from(
    { length: (GENERAL_BOUNDS.to - GENERAL_BOUNDS.from) / STEP + 1 },
    (_, index) => GENERAL_BOUNDS.from + index * STEP,
  ),
  type: GOLDEN_UNITS.filter((unit) => unit < LAYOUT_FLOOR),
  layout: GOLDEN_UNITS.filter((unit) => unit >= LAYOUT_FLOOR),
} as const
