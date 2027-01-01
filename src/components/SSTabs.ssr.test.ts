// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
import { SSTab, SSTabPanel, SSTabs, SSTabsList } from '../index'

const page = () =>
  h(SSTabs, { modelValue: 'a', variant: 'box', size: 'md' }, () => [
    h(SSTabsList, null, () => [
      h(SSTab, { value: 'a' }, () => 'A'),
      h(SSTab, { value: 'b' }, () => 'B'),
    ]),
    h(SSTabPanel, { value: 'a' }, () => 'Panel A'),
    h(SSTabPanel, { value: 'b' }, () => 'Panel B'),
  ])

test('tabs render on the server without browser globals', async () => {
  expect(typeof window).toBe('undefined')
  const html = await renderToString(createSSRApp({ render: page }))
  expect(html).toContain('role="tablist"')
  expect(html).toContain('role="tab"')
  expect(html).toContain('role="tabpanel"')
})

test('server output and ids are stable across renders', async () => {
  const ids = (html: string) =>
    [...html.matchAll(/(?:id|aria-controls|aria-labelledby)="([^"]+)"/g)].map((m) => m[1])
  const first = ids(await renderToString(createSSRApp({ render: page })))
  const second = ids(await renderToString(createSSRApp({ render: page })))
  expect(first.length).toBeGreaterThan(0)
  expect(second).toEqual(first)
})
