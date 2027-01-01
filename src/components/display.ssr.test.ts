// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
import { SSAlert, SSBadge, SSCard, SSKbd, SSLoading, SSSkeleton } from '../index'

test('display components import and render on the server without browser globals', async () => {
  expect(typeof window).toBe('undefined')
  const app = createSSRApp({
    render: () =>
      h('div', [
        h(SSBadge, { variant: 'primary' }, { default: () => 'B' }),
        h(SSAlert, { variant: 'error' }, { default: () => 'A' }),
        h(SSCard, null, { header: () => 'H', default: () => 'Body', actions: () => 'X' }),
        h(SSLoading, { type: 'dots' }),
        h(SSSkeleton),
        h(SSKbd, { size: 'sm' }, { default: () => 'K' }),
      ]),
  })
  const html = await renderToString(app)
  for (const fragment of [
    'badge badge-primary',
    'role="alert"',
    'card-body',
    'loading loading-dots',
    'aria-hidden="true"',
    '<kbd',
  ]) {
    expect(html).toContain(fragment)
  }
})
