import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test, vi } from 'vite-plus/test'
import {
  SSPopover,
  SSPopoverContent,
  SSPopoverTrigger,
  SSTooltip,
  SSTooltipContent,
  SSTooltipTrigger,
} from '../index'

const pages = {
  popover: (open: boolean) => () =>
    h(SSPopover, { open }, () => [
      h(SSPopoverTrigger, null, () => 'Details'),
      h(SSPopoverContent, null, () => 'Detail'),
    ]),
  tooltip: (open: boolean) => () =>
    h(SSTooltip, { open }, () => [
      h(SSTooltipTrigger, null, () => 'Save'),
      h(SSTooltipContent, null, () => 'Saves your draft'),
    ]),
}

test.each([
  ['popover', false],
  ['popover', true],
  ['tooltip', false],
  ['tooltip', true],
] as const)('%s hydrates without mismatch warnings (open: %s)', async (name, open) => {
  const html = await renderToString(createSSRApp({ render: pages[name](open) }))
  const root = document.createElement('div')
  root.innerHTML = html
  document.body.append(root)
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const app = createSSRApp({ render: pages[name](open) })
  app.mount(root)
  expect(warn).not.toHaveBeenCalled()
  app.unmount()
  warn.mockRestore()
  root.remove()
})
