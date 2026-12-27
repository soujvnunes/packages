import { afterEach, describe, expect, it, vi } from 'vitest'
import { atThisWidth, expectLine } from './iconChecks'
const iconIn = (lineHeight: string, side: string) => {
  const text = document.createElement('p')
  text.dataset['slot'] = 'typography'
  text.style.lineHeight = lineHeight
  const icon = document.createElement('span')
  icon.style.width = side
  icon.style.height = side
  text.append(icon)
  document.body.append(text)
  return icon
}
afterEach(() => {
  document.body.replaceChildren()
  vi.unstubAllGlobals()
})
describe('atThisWidth', () => {
  it.each([
    { width: 1023, screen: 'phone' },
    { width: 1024, screen: 'desktop' },
  ])('reads the $screen value at $width, since the type grows from 1024', ({ width, screen }) => {
    vi.stubGlobal('innerWidth', width)
    expect(atThisWidth({ phone: 'phone', desktop: 'desktop' })).toBe(screen)
  })
})
describe('expectLine', () => {
  it('passes an icon as tall as the line of its variant at the width it runs at', async () => {
    vi.stubGlobal('innerWidth', 320)
    await expect(expectLine(iconIn('24px', '24px'), 'heading')).resolves.toBeUndefined()
  })
  it('fails an icon that kept the phone line on a desktop', async () => {
    vi.stubGlobal('innerWidth', 1024)
    await expect(expectLine(iconIn('36px', '24px'), 'heading')).rejects.toThrow()
  })
  it('names the variant of an icon that sits in no text', async () => {
    await expect(expectLine(document.createElement('span'), 'body')).rejects.toThrow(
      'The icon of body has no text around it.',
    )
  })
})
