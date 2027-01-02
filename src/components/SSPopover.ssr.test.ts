// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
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
] as const)('%s renders on the server with stable output (open: %s)', async (name, open) => {
  expect(typeof window).toBe('undefined')
  const render = () => renderToString(createSSRApp({ render: pages[name](open) }))
  const html = await render()
  expect(html).toContain('<button')
  expect(html.includes('aria-haspopup="dialog"')).toBe(name === 'popover')
  expect(await render()).toBe(html)
})
