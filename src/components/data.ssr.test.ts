// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
import { SSPagination, SSTable } from '../index'

const render = () =>
  renderToString(
    createSSRApp({
      render: () =>
        h('div', [
          h(SSTable, null, {
            header: () => h('tr', [h('th', 'Name')]),
            default: () => h('tr', [h('td', 'Ada')]),
          }),
          h(SSPagination, { page: 1, totalPages: 3, pageHref: (p: number) => `?page=${p}` }),
        ]),
    }),
  )

test('table and pagination render identically on the server without browser globals', async () => {
  expect(typeof window).toBe('undefined')
  const html = await render()
  for (const fragment of ['<table class="table"', 'aria-current="page"', 'href="?page=2"']) {
    expect(html).toContain(fragment)
  }
  expect(await render()).toBe(html)
})
