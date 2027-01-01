// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
import { SSCheckbox, SSFormField, SSRadio, SSToggle } from '../index'

const page = () =>
  h('div', [
    h(
      SSFormField,
      { label: 'Agree', error: 'Required' },
      { default: (f: Record<string, unknown>) => h(SSCheckbox, { ...f, modelValue: true }) },
    ),
    h(
      SSFormField,
      { label: 'Notify', hint: 'Email only' },
      { default: (f: Record<string, unknown>) => h(SSToggle, f) },
    ),
    h(SSRadio, { name: 'g', value: 'a', modelValue: 'a' }),
    h(SSRadio, { name: 'g', value: 'b', modelValue: 'a' }),
  ])

test('choice controls render on the server without browser globals', async () => {
  expect(typeof window).toBe('undefined')
  const html = await renderToString(createSSRApp({ render: page }))
  expect(html).toContain('type="checkbox"')
  expect(html).toContain('type="radio"')
  expect(html).toContain('role="switch"')
  expect(html).toContain('aria-invalid="true"')
  expect(html.match(/checked/g)).toHaveLength(2)
})

test('server IDs match a second render of the same app', async () => {
  const ids = (html: string) => [...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1])
  const first = ids(await renderToString(createSSRApp({ render: page })))
  const again = ids(await renderToString(createSSRApp({ render: page })))
  expect(first.length).toBeGreaterThan(0)
  expect(again).toEqual(first)
})
