import { createRef } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Badge } from './Badge'
import { Button } from './Button'
import { Field } from './Field'
import { Input } from './Input'
const HINT = 'At least R$ 51.000'
const ERROR = 'Your bid must be at least R$ 51.000'
afterEach(cleanup)
describe('Field', () => {
  it('names the control by its label and describes it by its hint', () => {
    const { container } = render(
      <Field label="Max bid" hint={HINT}>
        {(control) => <Input {...control} />}
      </Field>,
    )
    const control = screen.getByRole('textbox', { name: 'Max bid', description: HINT })
    expect(container.querySelector('[data-slot="field-label"]')?.getAttribute('for')).toBe(control.id)
  })
  it('wires a native control as it wires an Input', () => {
    render(
      <Field label="Notes" hint="Shown to the buyer">
        {(control) => <textarea {...control} />}
      </Field>,
    )
    expect(
      screen.getByRole('textbox', { name: 'Notes', description: 'Shown to the buyer' }),
    ).toBeInstanceOf(HTMLTextAreaElement)
  })
  it('shows the error in place of the hint, describes the control by it and marks the control and the root invalid', () => {
    const { container } = render(
      <Field label="Max bid" hint={HINT} error={ERROR}>
        {(control) => <Input {...control} />}
      </Field>,
    )
    const control = screen.getByRole('textbox', { name: 'Max bid', description: ERROR })
    expect(control.getAttribute('aria-invalid')).toBe('true')
    expect(container.firstElementChild?.getAttribute('data-invalid')).toBe('true')
    expect(container.querySelector('[data-slot="field-message"]')?.textContent).toBe(ERROR)
  })
  it('draws an error message in the error text colour and a hint in none of its own', () => {
    const { container, rerender } = render(
      <Field label="Max bid" hint={HINT} error={ERROR}>
        {(control) => <Input {...control} />}
      </Field>,
    )
    const message = container.querySelector('[data-slot="field-message"]')
    expect(message?.classList.contains('text-error-text')).toBe(true)
    rerender(
      <Field label="Max bid" hint={HINT}>
        {(control) => <Input {...control} />}
      </Field>,
    )
    expect(message?.textContent).toBe(HINT)
    expect(message?.classList.contains('text-error-text')).toBe(false)
  })
  it.each([
    ['no error', undefined],
    ['a false error', false],
    ['an empty error', ''],
    ['a true error', true],
  ])('leaves the control valid and the root unmarked with %s', (_, error) => {
    const { container } = render(
      <Field label="Max bid" hint={HINT} error={error}>
        {(control) => <Input {...control} />}
      </Field>,
    )
    const control = screen.getByRole('textbox', { name: 'Max bid', description: HINT })
    expect(control.hasAttribute('aria-invalid')).toBe(false)
    expect(container.firstElementChild?.hasAttribute('data-invalid')).toBe(false)
  })
  it('describes the control by nothing when it has neither a hint nor an error', () => {
    render(<Field label="Max bid">{(control) => <Input {...control} />}</Field>)
    expect(screen.getByRole('textbox', { name: 'Max bid' }).hasAttribute('aria-describedby')).toBe(
      false,
    )
  })
  it('keeps its message region mounted while empty, so an error that appears after a submit is announced', () => {
    const { container, rerender } = render(
      <Field label="Max bid">{(control) => <Input {...control} />}</Field>,
    )
    const region = container.querySelector('[data-slot="field-message"]')
    expect(region?.getAttribute('aria-live')).toBe('polite')
    expect(region?.textContent).toBe('')
    rerender(
      <Field label="Max bid" error={ERROR}>
        {(control) => <Input {...control} />}
      </Field>,
    )
    expect(container.querySelector('[data-slot="field-message"]')).toBe(region)
    expect(region?.textContent).toBe(ERROR)
    expect(screen.getByRole('textbox', { name: 'Max bid', description: ERROR })).toBeTruthy()
  })
  it('keeps its wiring over props the control takes before the spread, an undefined one included', () => {
    const passedThrough = { id: undefined, 'aria-invalid': false }
    render(
      <Field label="Max bid" error={ERROR}>
        {(control) => <Input {...passedThrough} {...control} />}
      </Field>,
    )
    expect(
      screen.getByRole('textbox', { name: 'Max bid', description: ERROR }).getAttribute('aria-invalid'),
    ).toBe('true')
  })
  it('lets a product join a description of its own to the one it hands the control', () => {
    render(
      <>
        <p id="rules">Bids close at 20h</p>
        <Field label="Max bid" hint={HINT}>
          {(control) => (
            <Input {...control} aria-describedby={`rules ${control['aria-describedby'] ?? ''}`} />
          )}
        </Field>
      </>,
    )
    expect(
      screen.getByRole('textbox', { name: 'Max bid', description: `Bids close at 20h ${HINT}` }),
    ).toBeTruthy()
  })
  it('gives two fields on one page ids of their own', () => {
    render(
      <>
        <Field label="Max bid" hint={HINT}>
          {(control) => <Input {...control} />}
        </Field>
        <Field label="Plate" hint="Seven characters">
          {(control) => <Input {...control} />}
        </Field>
      </>,
    )
    const bid = screen.getByRole('textbox', { name: 'Max bid', description: HINT })
    const plate = screen.getByRole('textbox', { name: 'Plate', description: 'Seven characters' })
    expect(bid.id).not.toBe(plate.id)
  })
  it('puts its items and its control straight in the row, each keeping the radius of its own height', () => {
    const { container } = render(
      <Field label="Max bid" startItem={<Badge>R$</Badge>} endItem={<Button>Bid</Button>}>
        {(control) => <Input {...control} />}
      </Field>,
    )
    const row = container.querySelector('[data-slot="field-row"]')
    expect([...(row?.children ?? [])].map((child) => child.getAttribute('data-slot'))).toEqual([
      'badge',
      'input',
      'button',
    ])
  })
  it('wraps a text item in a slot of its own and renders none for an item that renders nothing', () => {
    const { container } = render(
      <Field label="Max bid" startItem="R$" endItem={false}>
        {(control) => <Input {...control} />}
      </Field>,
    )
    expect(container.querySelector('[data-slot="field-start-item"]')?.textContent).toBe('R$')
    expect(container.querySelector('[data-slot="field-end-item"]')).toBeNull()
  })
  it('draws no frame: its row is a flex row with a gap and no height, radius, fill, padding or ring', () => {
    const { container } = render(<Field label="Max bid">{(control) => <Input {...control} />}</Field>)
    const row = container.querySelector('[data-slot="field-row"]')
    expect([...(row?.classList ?? [])].sort()).toEqual(['flex', 'gap-12', 'items-center'])
  })
  it('lines its label and its message up with the edge of the control, with no inline padding of their own', () => {
    const { container } = render(
      <Field label="Max bid" hint={HINT}>
        {(control) => <Input {...control} />}
      </Field>,
    )
    for (const slot of ['field-label', 'field-message']) {
      const classes = [...(container.querySelector(`[data-slot="${slot}"]`)?.classList ?? [])]
      expect(classes.filter((name) => /^p[xse]?-/.test(name))).toEqual([])
    }
  })
  it('is a named group, so a hover anywhere on it reaches the Input inside it', () => {
    const { container } = render(<Field label="Max bid">{(control) => <Input {...control} />}</Field>)
    expect(container.firstElementChild?.classList.contains('group/field')).toBe(true)
    expect(
      container
        .querySelector('[data-slot="input"]')
        ?.classList.contains('group-hover/field:border-(--input-border-color--hover)'),
    ).toBe(true)
  })
  it('lets a product class win over its own through cn, and passes the remaining div props through', () => {
    const { container } = render(
      <Field label="Max bid" className="gap-8" title="Your bid">
        {(control) => <Input {...control} />}
      </Field>,
    )
    const root = container.firstElementChild
    expect(root?.getAttribute('data-slot')).toBe('field')
    expect(root?.classList.contains('gap-8')).toBe(true)
    expect(root?.classList.contains('gap-4')).toBe(false)
    expect(root?.getAttribute('title')).toBe('Your bid')
  })
  it('hands its ref to the div root as a plain prop', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(
      <Field ref={ref} label="Max bid">
        {(control) => <Input {...control} />}
      </Field>,
    )
    expect(ref.current).toBe(container.firstElementChild)
  })
})
