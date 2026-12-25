type Rgb = readonly [number, number, number]
type Lookup = (name: string) => string | undefined
const ROLE_KEYS = {
  main: 'main',
  accent: 'accent',
  success: 'success',
  warning: 'warning',
  error: 'error',
} as const
type Role = keyof typeof ROLE_KEYS
export const PALETTE_PAIRS = {
  layered: {
    dark: { background: 'darkest', text: 'lightest' },
    light: { background: 'lightest', text: 'darkest' },
  },
  elevated: {
    dark: { background: 'darker', text: 'lightest' },
    light: { background: 'white', text: 'darkest' },
  },
  filled: {
    dark: { background: 'dark', text: 'lightest' },
    light: { background: 'light', text: 'darkest' },
  },
  tinted: {
    dark: { background: 'darker', text: 'lighter' },
    light: { background: 'lighter', text: 'darker' },
  },
} as const
type Scheme = keyof (typeof PALETTE_PAIRS)[keyof typeof PALETTE_PAIRS]
const NAMED_COLOURS: Record<string, Rgb> = { black: [0, 0, 0], white: [1, 1, 1] }
const BASE_AT_RULE = /^@(?:theme|layer)\b/
const ROOT_SELECTORS = new Set([':root', 'html'])
const LIGHT_SCHEME = /^@media (?:all and |screen and )?\(prefers-color-scheme: ?light\)$/
const STRING_OR_COMMENT = /'(?:\\[\s\S]|[^'\\])*'|"(?:\\[\s\S]|[^"\\])*"|\/\*[\s\S]*?\*\//g
const HEX_DIGITS = /^#(?:[\da-f]{3}|[\da-f]{6})$/i
const splitTopLevel = (text: string, isSeparator: (char: string) => boolean) => {
  const parts: string[] = []
  let depth = 0
  let current = ''
  for (const char of text) {
    if (char === '(') depth += 1
    if (char === ')') depth -= 1
    if (depth === 0 && isSeparator(char)) {
      parts.push(current)
      current = ''
    } else {
      current += char
    }
  }
  parts.push(current)
  return parts.map((part) => part.trim()).filter(Boolean)
}
const isComma = (char: string) => char === ','
const isSpace = (char: string) => /\s/.test(char)
const argumentsOf = (expression: string, fn: string) =>
  expression.startsWith(`${fn}(`) && expression.endsWith(')')
    ? splitTopLevel(expression.slice(fn.length + 1, -1), isComma)
    : undefined
const withoutComments = (stylesheet: string) =>
  stylesheet.replace(STRING_OR_COMMENT, (match) => (match.startsWith('/*') ? '' : match))
const isBase = (prelude: string) =>
  BASE_AT_RULE.test(prelude) ||
  prelude.split(',').some((selector) => ROOT_SELECTORS.has(selector.trim()))
const scopesOf = (stylesheet: string) => {
  const dark = new Map<string, string>()
  const light = new Map<string, string>()
  const preludes: string[] = []
  let buffer = ''
  const scopeOf = () => {
    const others = preludes.filter((prelude) => !isBase(prelude))
    if (others.length === 0) return dark
    return others.length === 1 && LIGHT_SCHEME.test(others[0] ?? '') ? light : undefined
  }
  const declare = () => {
    const colon = buffer.indexOf(':')
    const name = buffer.slice(0, colon).trim()
    if (colon > 0 && name.startsWith('--')) scopeOf()?.set(name, buffer.slice(colon + 1).trim())
    buffer = ''
  }
  for (const char of withoutComments(stylesheet)) {
    if (char === '{') {
      preludes.push(buffer.replace(/\s+/g, ' ').trim())
      buffer = ''
    } else if (char === '}') {
      declare()
      preludes.pop()
    } else if (char === ';') {
      declare()
    } else {
      buffer += char
    }
  }
  return { dark, light }
}
const encode = (linear: number) =>
  linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055
const decode = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
const numberOf = (text: string, unit = '') => {
  const digits = unit && text.endsWith(unit) ? text.slice(0, -unit.length) : text
  const value = Number(digits)
  return digits.trim() && Number.isFinite(value) ? value : undefined
}
const hexOf = (text: string): Rgb => {
  const digits = text.slice(1)
  const full = digits.length === 3 ? [...digits].map((digit) => digit + digit).join('') : digits
  const channelOf = (index: number) => Number.parseInt(full.slice(index * 2, index * 2 + 2), 16) / 255
  return [channelOf(0), channelOf(1), channelOf(2)]
}
const achromaticOklchOf = (text: string, name: string): Rgb | undefined => {
  if (!text.startsWith('oklch(') || !text.endsWith(')')) return undefined
  const [lightness = '', chroma, hue, ...rest] = splitTopLevel(text.slice(6, -1), isSpace)
  const lightnessValue = numberOf(lightness, '%')
  const scale = lightness.endsWith('%') ? 0.01 : 1
  const l = lightnessValue === undefined ? undefined : lightnessValue * scale
  const hueValid = hue === 'none' || numberOf(hue ?? '', 'deg') !== undefined
  if (l === undefined || numberOf(chroma ?? '') !== 0 || !hueValid || rest.length > 0) {
    throw new Error(
      `${name} holds ${text}, and the contrast check reads only an achromatic oklch() value`,
    )
  }
  const channel = Math.min(1, Math.max(0, encode(l ** 3)))
  return [channel, channel, channel]
}
const percentOf = (lookup: Lookup, expression: string, name: string): number => {
  const args = argumentsOf(expression, 'var')
  if (args) return percentOf(lookup, valueOf(lookup, args, name), args[0] ?? name)
  const value = expression.endsWith('%') ? numberOf(expression, '%') : undefined
  if (value === undefined) throw new Error(`${name} holds ${expression}, which is no percentage`)
  return value / 100
}
const valueOf = (lookup: Lookup, [reference = '', fallback]: string[], name: string) => {
  const value = lookup(reference) ?? fallback
  if (value === undefined) {
    throw new Error(`${name} reads ${reference}, which the stylesheet does not declare`)
  }
  return value
}
const mixOf = (lookup: Lookup, args: string[], name: string): Rgb => {
  const [space, ...stops] = args
  if (space !== 'in srgb' || stops.length !== 2) {
    throw new Error(
      `${name} mixes ${space ?? 'no colour'}, and the contrast check reads only color-mix(in srgb, A, B)`,
    )
  }
  const [first, second] = stops.map((stop) => {
    const [colour = '', weight] = splitTopLevel(stop, isSpace)
    return {
      rgb: colourOf(lookup, colour, name),
      weight: weight === undefined ? undefined : percentOf(lookup, weight, name),
    }
  })
  if (!first || !second) throw new Error(`${name} mixes fewer than two colours`)
  const secondWeight = second.weight ?? (first.weight === undefined ? 0.5 : 1 - first.weight)
  const firstWeight = first.weight ?? 1 - secondWeight
  const total = firstWeight + secondWeight
  const blend = (channel: 0 | 1 | 2) =>
    (first.rgb[channel] * firstWeight + second.rgb[channel] * secondWeight) / total
  return [blend(0), blend(1), blend(2)]
}
const colourOf = (lookup: Lookup, expression: string, name: string): Rgb => {
  const named = Object.hasOwn(NAMED_COLOURS, expression) ? NAMED_COLOURS[expression] : undefined
  if (named) return named
  if (HEX_DIGITS.test(expression)) return hexOf(expression)
  const reference = argumentsOf(expression, 'var')
  if (reference) return colourOf(lookup, valueOf(lookup, reference, name), reference[0] ?? name)
  const mix = argumentsOf(expression, 'color-mix')
  if (mix) return mixOf(lookup, mix, name)
  const grey = achromaticOklchOf(expression, name)
  if (grey) return grey
  throw new Error(`${name} holds ${expression}, a colour form the contrast check does not read`)
}
const luminanceOf = ([red, green, blue]: Rgb) =>
  0.2126 * decode(red) + 0.7152 * decode(green) + 0.0722 * decode(blue)
const ratioOf = (foreground: Rgb, background: Rgb) => {
  const [lighter, darker] = [luminanceOf(foreground), luminanceOf(background)].sort((a, b) => b - a)
  return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05)
}
const toneOf = (lookup: Lookup, role: Role, tone: string) => {
  const name = tone === 'white' ? '--palette-white' : `--palette-${role}-${tone}`
  return colourOf(lookup, `var(${name})`, name)
}
const variantsOf = (lookup: Lookup, role: Role, scheme: Scheme) => {
  const ratioIn = (variant: keyof typeof PALETTE_PAIRS) => {
    const { background, text } = PALETTE_PAIRS[variant][scheme]
    return ratioOf(toneOf(lookup, role, text), toneOf(lookup, role, background))
  }
  return {
    layered: ratioIn('layered'),
    elevated: ratioIn('elevated'),
    filled: ratioIn('filled'),
    tinted: ratioIn('tinted'),
  } satisfies Record<keyof typeof PALETTE_PAIRS, number>
}
export const themeContrast = (stylesheet: string) => {
  const { dark, light } = scopesOf(stylesheet)
  const inDark: Lookup = (name) => dark.get(name)
  const inLight: Lookup = (name) => light.get(name) ?? dark.get(name)
  const roleOf = (role: Role) => ({
    dark: variantsOf(inDark, role, 'dark'),
    light: variantsOf(inLight, role, 'light'),
  })
  return {
    [ROLE_KEYS.main]: roleOf(ROLE_KEYS.main),
    [ROLE_KEYS.accent]: roleOf(ROLE_KEYS.accent),
    [ROLE_KEYS.success]: roleOf(ROLE_KEYS.success),
    [ROLE_KEYS.warning]: roleOf(ROLE_KEYS.warning),
    [ROLE_KEYS.error]: roleOf(ROLE_KEYS.error),
  } satisfies Record<Role, ReturnType<typeof roleOf>>
}
