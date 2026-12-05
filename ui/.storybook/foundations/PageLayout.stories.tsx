import type { Meta, StoryObj } from '@storybook/react-vite'
import './foundations.css'
const meta = {
  title: 'Foundations/PageLayout/Examples',
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        phone: { name: '320', styles: { width: '320px', height: '568px' }, type: 'mobile' },
        desktop: { name: '1024', styles: { width: '1024px', height: '768px' }, type: 'desktop' },
      },
    },
    chromatic: { modes: { '320': { viewport: 'phone' }, '1024': { viewport: 'desktop' } } },
  },
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
const PHONE = { viewport: { value: 'phone', isRotated: false } }
const DESKTOP = { viewport: { value: 'desktop', isRotated: false } }
export const MainAlone: Story = {
  globals: PHONE,
  render: () => (
    <main className="flex flex-wrap justify-center gap-8 px-16 lg:gap-16 lg:px-32">
      <section className="foundations-block">A block that hugs its content</section>
      <section className="foundations-block">Another</section>
      <section className="foundations-block">
        The row wraps, so each block moves to the next line when the width runs out
      </section>
    </main>
  ),
}
export const OwnRow: Story = {
  globals: DESKTOP,
  render: () => (
    <main className="flex flex-wrap justify-center gap-8 px-16 lg:gap-16 lg:px-32">
      <section className="foundations-block w-full">w-full: the block owns its row</section>
      <section className="foundations-block w-full max-w-792">
        w-full max-w-792: it fills its row up to 792, and the row centres it
      </section>
    </main>
  ),
}
export const SectionBesideAside: Story = {
  globals: DESKTOP,
  render: () => (
    <main className="flex flex-wrap justify-center gap-8 px-16 lg:gap-16 lg:px-32">
      <section className="foundations-block min-w-0 grow basis-full max-w-1280 lg:basis-0">
        min-w-0 grow basis-full max-w-1280 lg:basis-0: the section gives way under its cap
      </section>
      <aside aria-label="Aside" className="foundations-block w-full lg:w-488 lg:shrink-0">
        w-full lg:w-488 lg:shrink-0: the aside holds 488 from lg
      </aside>
    </main>
  ),
}
export const EqualSplit: Story = {
  globals: DESKTOP,
  render: () => (
    <main className="flex flex-wrap justify-center gap-8 px-16 lg:gap-16 lg:px-32">
      <section className="w-full max-w-1280">
        <ul className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-16">
          <li className="foundations-block">
            grid-cols-1 lg:grid-cols-3 inside a w-full max-w-1280 block
          </li>
          <li className="foundations-block">Each card takes one track</li>
          <li className="foundations-block">A third</li>
        </ul>
      </section>
    </main>
  ),
}
export const DialogExample: Story = {
  globals: PHONE,
  render: () => (
    <>
      <main className="flex flex-wrap justify-center gap-8 px-16 lg:gap-16 lg:px-32">
        <section className="foundations-block w-full">The page behind the dialog</section>
      </main>
      <div className="fixed inset-0 bg-backdrop">
        <div className="flex h-full items-center justify-center px-16 py-16 lg:px-32 lg:py-32">
          <div
            aria-labelledby="dialog-example-title"
            aria-modal="true"
            className="foundations-block flex max-h-full w-full max-w-488 flex-col gap-8 overflow-y-auto"
            role="dialog">
            <h2 className="text-heading" id="dialog-example-title">
              w-full max-w-488
            </h2>
            <p>
              The content fills the phone with the page&apos;s own margin and stops at 488, with no
              class at the switch.
            </p>
          </div>
        </div>
      </div>
    </>
  ),
}
export const Rail: Story = {
  globals: DESKTOP,
  render: () => (
    <div className="flex flex-col gap-32 py-16">
      <figure className="flex flex-col gap-8">
        <figcaption className="px-16 text-footnote text-neutral-60 lg:px-32">
          The rail at 304, beside the routed content
        </figcaption>
        <div className="flex flex-wrap justify-center gap-8 px-16 lg:gap-16 lg:px-32">
          <aside
            aria-label="Rail, expanded"
            className="foundations-block max-lg:hidden lg:w-304 lg:shrink-0 lg:data-[state=collapsed]:w-84"
            data-state="expanded">
            max-lg:hidden lg:w-304 lg:shrink-0
          </aside>
          <div className="flex min-w-0 grow basis-full flex-wrap justify-center gap-8 lg:basis-0 lg:gap-16">
            <section className="foundations-block w-full">The routed content repeats the row</section>
            <section className="foundations-block w-full max-w-488">A capped block inside it</section>
          </div>
        </div>
      </figure>
      <figure className="flex flex-col gap-8">
        <figcaption className="px-16 text-footnote text-neutral-60 lg:px-32">
          The same rail collapsed to 84
        </figcaption>
        <div className="flex flex-wrap justify-center gap-8 px-16 lg:gap-16 lg:px-32">
          <aside
            aria-label="Rail, collapsed"
            className="foundations-block max-lg:hidden lg:w-304 lg:shrink-0 lg:data-[state=collapsed]:w-84"
            data-state="collapsed">
            84
          </aside>
          <div className="flex min-w-0 grow basis-full flex-wrap justify-center gap-8 lg:basis-0 lg:gap-16">
            <section className="foundations-block w-full">
              The routed content takes the width the rail gave back
            </section>
            <section className="foundations-block w-full max-w-488">A capped block inside it</section>
          </div>
        </div>
      </figure>
    </div>
  ),
}
