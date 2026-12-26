const STEP = 4
const LARGEST = 96
export const SPACING_UNITS: readonly number[] = Array.from(
  { length: LARGEST / STEP },
  (_, index) => (index + 1) * STEP,
)
