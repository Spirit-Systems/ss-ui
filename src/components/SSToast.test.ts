import { enableAutoUnmount, mount } from '@vue/test-utils'
import { createSSRApp, defineComponent, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vite-plus/test'
import { SSToastRegion, ssDismissToast, ssToast, type SSToastVariant } from '../index'
import { toasts } from './toastStore'

enableAutoUnmount(afterEach)
beforeEach(() => {
  vi.useFakeTimers()
  toasts.value = []
})
afterEach(() => {
  vi.useRealTimers()
})

async function mountRegion() {
  const wrapper = mount(SSToastRegion)
  await nextTick()
  return wrapper
}

const items = (wrapper: Awaited<ReturnType<typeof mountRegion>>) => wrapper.findAll('.alert')

describe('SSToastRegion', () => {
  test('shows a toast triggered from another component', async () => {
    const region = await mountRegion()
    const trigger = mount(
      defineComponent({
        setup: () => () => h('button', { onClick: () => ssToast('Saved') }),
      }),
    )
    await trigger.trigger('click')
    expect(region.classes()).toContain('toast')
    expect(items(region).map((item) => item.find('[data-message]').text())).toEqual(['Saved'])
  })

  test('shows toasts triggered before it mounted', async () => {
    ssToast('Early')
    const region = await mountRegion()
    expect(region.text()).toContain('Early')
  })

  test.each(['info', 'success', 'warning', 'error'] as SSToastVariant[])(
    'maps %s to its alert colour',
    async (variant) => {
      const region = await mountRegion()
      ssToast('Message', { variant })
      await nextTick()
      expect(items(region)[0]!.classes()).toContain(`alert-${variant}`)
      expect(items(region)[0]!.find('[aria-hidden="true"]').text()).not.toBe('')
    },
  )

  test('announces politely, except errors', async () => {
    const region = await mountRegion()
    expect(region.attributes('aria-live')).toBe('polite')
    ssToast('Fine', { variant: 'success' })
    ssToast('Broken', { variant: 'error' })
    await nextTick()
    expect(items(region).map((item) => item.attributes('role'))).toEqual([undefined, 'alert'])
  })

  test('stacks toasts in order and keeps the newest five', async () => {
    const region = await mountRegion()
    for (let n = 1; n <= 6; n++) ssToast(`Toast ${n}`)
    await nextTick()
    expect(items(region).map((item) => item.find('[data-message]').text())).toEqual(
      [2, 3, 4, 5, 6].map((n) => `Toast ${n}`),
    )
  })

  test('keeps unread errors when newer toasts overflow the cap', async () => {
    const region = await mountRegion()
    ssToast('Broken', { variant: 'error' })
    for (let n = 1; n <= 5; n++) ssToast(`Toast ${n}`)
    await nextTick()
    expect(items(region).map((item) => item.find('[data-message]').text())).toEqual([
      'Broken',
      ...[2, 3, 4, 5].map((n) => `Toast ${n}`),
    ])
  })

  test('pauses auto-dismiss while hovered or focused', async () => {
    const region = await mountRegion()
    ssToast('Held', { duration: 100 })
    await nextTick()
    const item = items(region)[0]!

    await item.trigger('pointerenter')
    await item.trigger('focusin')
    await item.trigger('pointerleave')
    await vi.advanceTimersByTimeAsync(1000)
    expect(region.text()).toContain('Held')

    await item.trigger('focusout')
    await vi.advanceTimersByTimeAsync(100)
    expect(region.text()).not.toContain('Held')
  })

  test('does not overflow the timer on a huge duration', async () => {
    const region = await mountRegion()
    ssToast('Long', { duration: Number.MAX_SAFE_INTEGER })
    await vi.advanceTimersByTimeAsync(60_000)
    expect(region.text()).toContain('Long')
  })

  test('auto-dismisses after the default or given duration, and never for 0', async () => {
    const region = await mountRegion()
    ssToast('Default')
    ssToast('Short', { duration: 100 })
    ssToast('Sticky', { duration: 0 })
    await nextTick()

    await vi.advanceTimersByTimeAsync(100)
    expect(region.text()).not.toContain('Short')
    await vi.advanceTimersByTimeAsync(4899)
    expect(region.text()).toContain('Default')
    await vi.advanceTimersByTimeAsync(1)
    expect(region.text()).not.toContain('Default')
    await vi.advanceTimersByTimeAsync(60_000)
    expect(region.text()).toContain('Sticky')
  })

  test('dismisses manually by button or id', async () => {
    const region = await mountRegion()
    ssToast('First')
    const second = ssToast('Second')
    await nextTick()

    await region.find('button[aria-label="Dismiss: First"]').trigger('click')
    expect(region.text()).not.toContain('First')
    ssDismissToast(second)
    await nextTick()
    expect(items(region)).toHaveLength(0)
  })

  test('clears its timers on unmount', async () => {
    const region = await mountRegion()
    ssToast('Pending')
    await nextTick()
    region.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  test('falls class and attributes through to the root', async () => {
    const wrapper = mount(SSToastRegion, { attrs: { class: 'toast-top', 'data-x': '1' } })
    await nextTick()
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['toast', 'toast-top']))
    expect(wrapper.attributes('data-x')).toBe('1')
  })

  test('hydrates server markup without warnings', async () => {
    const page = () => h('main', [h(SSToastRegion, { class: 'toast-top' })])
    const root = document.createElement('div')
    root.innerHTML = await renderToString(createSSRApp({ render: page }))
    document.body.append(root)
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const app = createSSRApp({ render: page })
    app.mount(root)
    await nextTick()
    expect(warn).not.toHaveBeenCalled()
    expect(root.querySelector('.toast.toast-top')).not.toBeNull()
    app.unmount()
    warn.mockRestore()
    root.remove()
  })
})
