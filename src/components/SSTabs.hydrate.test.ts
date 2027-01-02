import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test, vi } from 'vite-plus/test'
import { SSTab, SSTabPanel, SSTabs, SSTabsList } from '../index'

const page = () =>
  h(SSTabs, { modelValue: 'a' }, () => [
    h(SSTabsList, null, () => [
      h(SSTab, { value: 'a' }, () => 'A'),
      h(SSTab, { value: 'b' }, () => 'B'),
    ]),
    h(SSTabPanel, { value: 'a' }, () => 'Panel A'),
    h(SSTabPanel, { value: 'b' }, () => 'Panel B'),
  ])

test('server markup hydrates without mismatch warnings', async () => {
  const html = await renderToString(createSSRApp({ render: page }))
  const root = document.createElement('div')
  root.innerHTML = html
  document.body.append(root)
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const app = createSSRApp({ render: page })
  app.mount(root)
  expect(warn).not.toHaveBeenCalled()
  app.unmount()
  warn.mockRestore()
  root.remove()
})
