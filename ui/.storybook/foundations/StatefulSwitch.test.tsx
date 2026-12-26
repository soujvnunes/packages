import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { StatefulSwitch } from './StatefulSwitch'
const THUMB = '[data-slot="icon"]'
const readSwitch = () => {
  const control = screen.getByRole('switch', { name: 'E-mail me when I am outbid' })
  return { control, checked: control.getAttribute('aria-checked') }
}
afterEach(cleanup)
describe('StatefulSwitch', () => {
  it('flips aria-checked on each press, since that is the attribute its Palette reads', () => {
    render(<StatefulSwitch />)
    expect(readSwitch().checked).toBe('false')
    fireEvent.click(readSwitch().control)
    expect(readSwitch().checked).toBe('true')
    fireEvent.click(readSwitch().control)
    expect(readSwitch().checked).toBe('false')
  })
  it('moves its thumb to the other side, so the state does not rest on colour alone', () => {
    render(<StatefulSwitch />)
    const { control } = readSwitch()
    expect(control.firstElementChild?.matches(THUMB)).toBe(true)
    fireEvent.click(control)
    expect(control.firstElementChild?.matches(THUMB)).toBe(false)
    expect(control.lastElementChild?.matches(THUMB)).toBe(true)
  })
})
