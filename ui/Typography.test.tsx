import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Structure } from './Structure'
import { Typography } from './Typography'
import { TYPOGRAPHY_VARIANTS, type TypographyVariant } from './typographyVariants'
const VARIANTS = Object.keys(TYPOGRAPHY_VARIANTS) as TypographyVariant[]
const classesOf = (element: Element | null) => element?.getAttribute('class')?.split(' ') ?? []
const typographyOf = (container: HTMLElement) => {
  const typography = container.querySelector('[data-slot="typography"]')
  if (!(typography instanceof HTMLElement)) throw new Error('The typography root is missing.')
  return typography
}
afterEach(cleanup)
describe('Typography', () => {
  it('declares the eight variants of the type scale', () => {
    expect(VARIANTS).toEqual([
      'footnote',
      'label',
      'legend',
      'body',
      'title',
      'heading',
      'headline',
      'display',
    ])
  })
  it('renders a paragraph with the typography slot', () => {
    const { container } = render(<Typography>Lot 12</Typography>)
    const typography = typographyOf(container)
    expect(typography.tagName).toBe('P')
    expect(typography.textContent).toBe('Lot 12')
  })
  it.each([undefined, null])(
    'takes the type of the Structure around it when the variant is %s, through one theme class that names no size',
    (variant) => {
      const { container } = render(<Typography variant={variant}>Lot 12</Typography>)
      expect(classesOf(typographyOf(container))).toEqual(['structure-type'])
    },
  )
  it('puts that class on the element it shares with a Structure, whichever of the two is outside', () => {
    render(
      <>
        <Structure asChild shape="wide" size="sm">
          <Typography asChild>
            <a href="#lot-12">Lot 12</a>
          </Typography>
        </Structure>
        <Typography asChild>
          <Structure asChild shape="wide" size="sm">
            <a href="#lot-13">Lot 13</a>
          </Structure>
        </Typography>
      </>,
    )
    for (const link of screen.getAllByRole('link')) {
      expect(classesOf(link)).toEqual(expect.arrayContaining(['structure-type', 'structure-size-sm']))
    }
  })
  it('gives way to the type class of a child it wraps with no variant', () => {
    render(
      <Typography asChild>
        <h1 className="text-heading">Classic cars</h1>
      </Typography>,
    )
    const classes = classesOf(screen.getByRole('heading', { level: 1 }))
    expect([...new Set(classes)]).toEqual(['text-heading'])
  })
  it('gives way to the variant of a Typography it wraps with no variant, so a heading keeps its size', () => {
    render(
      <Typography asChild>
        <Typography asChild variant="heading">
          <h2>Lots</h2>
        </Typography>
      </Typography>,
    )
    expect(classesOf(screen.getByRole('heading', { level: 2 }))).toEqual(['text-heading'])
  })
  it.each(VARIANTS)('maps the %s variant to its own text class', (variant) => {
    const { container } = render(<Typography variant={variant}>Lot 12</Typography>)
    expect(classesOf(typographyOf(container))).toContain(`text-${variant}`)
  })
  it('sets the label in capitals, since a theme variable carries no case', () => {
    const { container } = render(<Typography variant="label">Lot 12</Typography>)
    expect(classesOf(typographyOf(container))).toEqual(['text-label', 'uppercase'])
  })
  it.each(VARIANTS.filter((variant) => variant !== 'label'))(
    'keeps the %s variant in the case the text was written in',
    (variant) => {
      const { container } = render(<Typography variant={variant}>Lot 12</Typography>)
      expect(classesOf(typographyOf(container))).not.toContain('uppercase')
    },
  )
  it.each(VARIANTS)(
    'carries no weight, colour or switch class beside the %s variant, since the theme owns them',
    (variant) => {
      const { container } = render(<Typography variant={variant}>Lot 12</Typography>)
      expect(
        classesOf(typographyOf(container)).filter(
          (name) => name !== `text-${variant}` && name !== 'uppercase',
        ),
      ).toEqual([])
    },
  )
  it('puts the class on the child through asChild, so an h1 keeps its element', () => {
    render(
      <Typography asChild variant="display">
        <h1>Classic cars</h1>
      </Typography>,
    )
    const heading = screen.getByRole('heading', { level: 1, name: 'Classic cars' })
    expect(classesOf(heading)).toEqual(['text-display'])
    expect(heading.getAttribute('data-slot')).toBe('typography')
    expect(document.querySelector('p')).toBeNull()
  })
  it('lets a class on the asChild child replace the variant size, as a className prop does', () => {
    render(
      <Typography asChild variant="display">
        <h1 className="text-heading">Classic cars</h1>
      </Typography>,
    )
    const classes = classesOf(screen.getByRole('heading', { level: 1, name: 'Classic cars' }))
    expect(classes).toContain('text-heading')
    expect(classes).not.toContain('text-display')
  })
  it('lets a class the caller passes replace the variant size and keep the rest', () => {
    const { container } = render(
      <Typography variant="body" className="text-heading text-main">
        Lot 12
      </Typography>,
    )
    expect(classesOf(typographyOf(container))).toEqual(['text-heading', 'text-main'])
  })
  it('lets no variant key reach the DOM', () => {
    const { container } = render(<Typography variant="title">Lot 12</Typography>)
    expect(typographyOf(container).getAttributeNames().sort()).toEqual(['class', 'data-slot'])
  })
  it('hands its ref to the paragraph as a plain prop', () => {
    const ref = createRef<HTMLParagraphElement>()
    const { container } = render(<Typography ref={ref}>Lot 12</Typography>)
    expect(ref.current).toBe(typographyOf(container))
  })
})
