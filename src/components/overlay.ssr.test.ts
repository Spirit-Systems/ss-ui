// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
import { SSAccordion, SSAccordionItem, SSModal } from '../index'

const page = () =>
  h('div', [
    h(SSModal, { modelValue: true }, { title: () => 'Title', default: () => 'Body' }),
    h(SSAccordion, { exclusive: true, indicator: 'arrow' }, () => [
      h(SSAccordionItem, { title: 'One', modelValue: true }, () => 'First'),
      h(SSAccordionItem, { title: 'Two' }, () => 'Second'),
    ]),
  ])

test('modal and accordion render on the server without browser globals', async () => {
  expect(typeof window).toBe('undefined')
  const html = await renderToString(createSSRApp({ render: page }))
  expect(html).toContain('<dialog')
  expect(html).toContain('<details')
  expect(html).toContain('<summary')
})

test('server output is stable across renders', async () => {
  const ids = (html: string) =>
    [...html.matchAll(/(?:id|name|aria-labelledby)="([^"]+)"/g)].map((m) => m[1])
  const first = ids(await renderToString(createSSRApp({ render: page })))
  const second = ids(await renderToString(createSSRApp({ render: page })))
  expect(first.length).toBeGreaterThan(0)
  expect(second).toEqual(first)
})
