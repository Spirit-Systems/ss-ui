// @vitest-environment node
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { expect, test } from 'vite-plus/test'
import { SSToastRegion, ssToast } from '../index'
import { toasts } from './toastStore'

test('server render emits no toast markup and keeps no toasts', async () => {
  expect(typeof window).toBe('undefined')
  const Trigger = defineComponent({
    setup() {
      ssToast('Server toast')
      return () => null
    },
  })
  const html = await renderToString(
    createSSRApp({ render: () => h('div', [h(Trigger), h(SSToastRegion, { class: 'x' })]) }),
  )
  expect(html).not.toMatch(/toast|alert/)
  expect(toasts.value).toEqual([])
})
