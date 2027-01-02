// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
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

test.each([false, true])(
  'renders on the server without browser globals (open: %s)',
  async (open) => {
    expect(typeof window).toBe('undefined')
    const html = await renderToString(createSSRApp({ render: page(open) }))
    expect(html).toContain('aria-haspopup="menu"')
    expect(await renderToString(createSSRApp({ render: page(open) }))).toBe(html)
  },
)
