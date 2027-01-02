import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test, vi } from 'vite-plus/test'
import { SSFormField, SSSelect } from '../index'

const page = (modelValue?: string) => () =>
  h(
    SSFormField,
    { label: 'Fruit', hint: 'Any' },
    {
      default: (field: Record<string, unknown>) =>
        h(SSSelect, {
          ...field,
          name: 'fruit',
          placeholder: 'Pick',
          modelValue,
          options: [{ label: 'Apple', value: 'apple' }],
        }),
    },
  )

test.each([undefined, 'apple'])('hydrates without mismatch warnings (%s)', async (value) => {
  const html = await renderToString(createSSRApp({ render: page(value) }))
  const root = document.createElement('div')
  root.innerHTML = html
  document.body.append(root)
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const error = vi.spyOn(console, 'error').mockImplementation(() => {})
  const app = createSSRApp({ render: page(value) })
  app.mount(root)
  await nextTick()
  expect(warn).not.toHaveBeenCalled()
  expect(error).not.toHaveBeenCalled()
  app.unmount()
  warn.mockRestore()
  error.mockRestore()
  root.remove()
})
