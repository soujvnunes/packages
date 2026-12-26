import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { StatefulTabs } from './StatefulTabs'
const TABS = ['Bids', 'Car', 'Docs']
const tabOf = (name: string) => screen.getByRole('tab', { name })
const selectedTabs = () => TABS.filter((name) => tabOf(name).getAttribute('aria-selected') === 'true')
afterEach(cleanup)
describe('StatefulTabs', () => {
  it('selects the pressed tab alone and names the panel after it', () => {
    render(<StatefulTabs />)
    expect(selectedTabs()).toEqual(['Bids'])
    for (const name of TABS) {
      fireEvent.click(tabOf(name))
      expect(selectedTabs()).toEqual([name])
      expect(screen.getByRole('tabpanel', { name }).textContent).not.toBe('')
    }
  })
  it('shows a panel of its own for each tab', () => {
    render(<StatefulTabs />)
    const panels = TABS.map((name) => {
      fireEvent.click(tabOf(name))
      return screen.getByRole('tabpanel').textContent
    })
    expect(new Set(panels).size).toBe(TABS.length)
  })
  it('moves the selection and the focus with the arrow keys, round from either end', () => {
    render(<StatefulTabs />)
    fireEvent.keyDown(tabOf('Bids'), { key: 'ArrowLeft' })
    expect(selectedTabs()).toEqual(['Docs'])
    expect(document.activeElement).toBe(tabOf('Docs'))
    fireEvent.keyDown(tabOf('Docs'), { key: 'ArrowRight' })
    expect(selectedTabs()).toEqual(['Bids'])
    expect(document.activeElement).toBe(tabOf('Bids'))
  })
  it('leaves the selection where it is on any other key, and one tab in the tab order', () => {
    render(<StatefulTabs />)
    fireEvent.keyDown(tabOf('Bids'), { key: 'a' })
    expect(selectedTabs()).toEqual(['Bids'])
    expect(TABS.filter((name) => tabOf(name).tabIndex === 0)).toEqual(['Bids'])
  })
})
