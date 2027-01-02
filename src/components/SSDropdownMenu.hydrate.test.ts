import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test, vi } from 'vite-plus/test'
import {
  SSDropdownMenu,
  SSDropdownMenuContent,
  SSDropdownMenuItem,
  SSDropdownMenuTrigger,
} from '../index'

const page = (open: boolean) => () =>
  h(SSDropdownMenu, { open }, () => [
    h(SSDropdownMenuTrigger, null, () => 'Actions'),
    h(SSDropdownMenuContent, null, () => [h(SSDropdownMenuItem, null, () => 'Edit')]),
  ])

test.each([false, true])('hydrates without mismatch warnings (open: %s)', async (open) => {
  const html = await renderToString(createSSRApp({ render: page(open) }))
  const root = document.createElement('div')
  root.innerHTML = html
  document.body.append(root)
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const app = createSSRApp({ render: page(open) })
  app.mount(root)
  expect(warn).not.toHaveBeenCalled()
  app.unmount()
  warn.mockRestore()
  root.remove()
})
