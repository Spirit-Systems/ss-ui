// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
import { SSFormField, SSInput, SSTextarea } from '../index'

const field = () =>
  h('div', [
    h(
      SSFormField,
      { label: 'Email', hint: 'Work address', error: 'Required' },
      { default: (f: Record<string, unknown>) => h(SSInput, f) },
    ),
    h(
      SSFormField,
      { label: 'Notes' },
      { default: (f: Record<string, unknown>) => h(SSTextarea, f) },
    ),
  ])

test('form components render on the server without browser globals', async () => {
  expect(typeof window).toBe('undefined')
  const html = await renderToString(createSSRApp({ render: field }))
  expect(html).toContain('<label')
  expect(html).toContain('aria-invalid="true"')
  expect(html).toContain('role="alert"')
  expect(html).toContain('<textarea')
})

test('server output uses the same IDs as a second render of the same app', async () => {
  const ids = (html: string) => [...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1])
  const server = ids(await renderToString(createSSRApp({ render: field })))
  const again = ids(await renderToString(createSSRApp({ render: field })))
  expect(server.length).toBeGreaterThan(0)
  expect(again).toEqual(server)
})
