// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
import { SSButton } from '../index'

test('imports and renders on the server without browser globals', async () => {
  expect(typeof window).toBe('undefined')
  const app = createSSRApp({
    render: () => h(SSButton, { variant: 'primary' }, { default: () => 'Hi' }),
  })
  const html = await renderToString(app)
  expect(html).toContain('<button')
  expect(html).toContain('btn btn-primary')
})
