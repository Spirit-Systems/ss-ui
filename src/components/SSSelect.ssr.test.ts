// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
import { SSFormField, SSSelect } from '../index'

const page = () =>
  h(
    SSFormField,
    { label: 'Fruit', error: 'Required' },
    {
      default: (field: Record<string, unknown>) =>
        h(SSSelect, {
          ...field,
          name: 'fruit',
          modelValue: 'apple',
          options: [{ label: 'Apple', value: 'apple' }],
        }),
    },
  )

test('renders the selected label on the server without browser globals', async () => {
  expect(typeof window).toBe('undefined')
  const html = await renderToString(createSSRApp({ render: page }))
  expect(html).toContain('role="combobox"')
  expect(html).toContain('Apple')
  expect(await renderToString(createSSRApp({ render: page }))).toBe(html)
})
