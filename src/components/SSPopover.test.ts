import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, expectTypeOf, test, vi } from 'vite-plus/test'
import { defineComponent, h, ref } from 'vue'
import {
  SSPopover,
  SSPopoverContent,
  SSPopoverTrigger,
  type SSPopoverAlign,
  type SSPopoverSide,
} from '../index'

enableAutoUnmount(afterEach)

const settle = async () => {
  await flushPromises()
  await new Promise((resolve) => setTimeout(resolve, 20))
}

const mountPopover = async ({
  root = {} as Record<string, unknown>,
  trigger: triggerProps = {} as Record<string, unknown>,
  content = {} as Record<string, unknown>,
} = {}) => {
  const page = defineComponent({
    render: () =>
      h(SSPopover, root, () => [
        h(SSPopoverTrigger, triggerProps, () => 'Details'),
        h(SSPopoverContent, content, () => [h('button', { id: 'inside' }, 'Inside')]),
      ]),
  })
  const wrapper = mount(page, { attachTo: document.body })
  await settle()
  return wrapper
}

const trigger = () => document.querySelector('[aria-haspopup="dialog"]') as HTMLElement
const dialog = () => document.querySelector('[role="dialog"]') as HTMLElement | null

const open = async () => {
  trigger().focus()
  trigger().click()
  await settle()
}

describe('SSPopover', () => {
  test('opens and closes from the trigger on click', async () => {
    await mountPopover()
    expect(dialog()).toBeNull()
    expect(trigger().getAttribute('aria-expanded')).toBe('false')
    await open()
    expect(dialog()).not.toBeNull()
    expect(trigger().getAttribute('aria-expanded')).toBe('true')
    expect(trigger().getAttribute('aria-controls')).toBe(dialog()!.id)
    trigger().click()
    await settle()
    expect(dialog()).toBeNull()
  })

  test('names the dialog by its trigger', async () => {
    await mountPopover()
    await open()
    expect(dialog()!.getAttribute('aria-labelledby')).toBe(trigger().id)
  })

  test('moves focus into the content and returns it on Escape', async () => {
    await mountPopover()
    await open()
    expect(document.activeElement!.id).toBe('inside')
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    )
    await settle()
    expect(dialog()).toBeNull()
    expect(document.activeElement).toBe(trigger())
  })

  test('returns focus when closed from v-model', async () => {
    const isOpen = ref(false)
    mount(
      defineComponent({
        render: () =>
          h(
            SSPopover,
            { open: isOpen.value, 'onUpdate:open': (v: boolean) => (isOpen.value = v) },
            () => [
              h(SSPopoverTrigger, null, () => 'Details'),
              h(SSPopoverContent, null, () => [h('button', { id: 'inside' }, 'Inside')]),
            ],
          ),
      }),
      { attachTo: document.body },
    )
    await settle()
    await open()
    expect(isOpen.value).toBe(true)
    isOpen.value = false
    await settle()
    expect(dialog()).toBeNull()
    expect(document.activeElement).toBe(trigger())
  })

  test('closes on outside click', async () => {
    await mountPopover()
    const outside = document.body.appendChild(document.createElement('div'))
    await open()
    outside.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true }))
    outside.click()
    await settle()
    expect(dialog()).toBeNull()
    outside.remove()
  })

  test('supports v-model:open', async () => {
    const onUpdate = vi.fn()
    await mountPopover({ root: { open: true, 'onUpdate:open': onUpdate } })
    expect(dialog()).not.toBeNull()
    trigger().click()
    await settle()
    expect(onUpdate).toHaveBeenCalledWith(false)
  })

  test('places the content by side and align', async () => {
    expectTypeOf<SSPopoverSide>().toEqualTypeOf<'top' | 'right' | 'bottom' | 'left'>()
    expectTypeOf<SSPopoverAlign>().toEqualTypeOf<'start' | 'center' | 'end'>()
    await mountPopover({ root: { open: true } })
    expect(dialog()!.getAttribute('data-side')).toBe('bottom')
    expect(dialog()!.getAttribute('data-align')).toBe('center')
    document.body.innerHTML = ''
    await mountPopover({ root: { open: true }, content: { side: 'right', align: 'end' } })
    expect(dialog()!.getAttribute('data-side')).toBe('right')
    expect(dialog()!.getAttribute('data-align')).toBe('end')
  })

  test('class and attrs reach the root of each part', async () => {
    await mountPopover({
      root: { open: true, class: 'mt-4', 'data-testid': 'root' },
      trigger: { class: 'w-40', 'data-testid': 'trigger', variant: 'primary' },
      content: { class: 'w-52', 'data-testid': 'content' },
    })
    const root = document.querySelector('[data-testid="root"]')!
    expect(root.classList.contains('mt-4')).toBe(true)
    expect(root.contains(trigger())).toBe(true)
    expect(trigger().dataset.testid).toBe('trigger')
    expect(trigger().className).toContain('btn btn-primary')
    expect(trigger().classList.contains('w-40')).toBe(true)
    expect(dialog()!.dataset.testid).toBe('content')
    expect(dialog()!.classList.contains('w-52')).toBe(true)
    expect(dialog()!.classList.contains('bg-base-100')).toBe(true)
  })

  test('renders the trigger as a consumer element', async () => {
    await mountPopover({ trigger: { as: 'a', href: '#more' } })
    expect(trigger().tagName).toBe('A')
    expect(trigger().getAttribute('href')).toBe('#more')
    await open()
    expect(dialog()).not.toBeNull()
  })

  test.each([{}, { as: 'a', href: '#more' }])('a disabled trigger does not open %o', async (as) => {
    await mountPopover({ trigger: { ...as, disabled: true } })
    // Clicked through a child: jsdom drops `click()` on a disabled button itself.
    trigger().appendChild(document.createElement('span')).click()
    await settle()
    expect(dialog()).toBeNull()
  })

  test('opens again once the trigger is re-enabled', async () => {
    const disabled = ref(true)
    mount(
      defineComponent({
        render: () =>
          h(SSPopover, null, () => [
            h(SSPopoverTrigger, { as: 'a', href: '#more', disabled: disabled.value }, () => 'More'),
            h(SSPopoverContent, null, () => 'Detail'),
          ]),
      }),
      { attachTo: document.body },
    )
    await settle()
    disabled.value = false
    await settle()
    await open()
    expect(dialog()).not.toBeNull()
  })

  test.each(
    (['top', 'right', 'bottom', 'left'] as const).flatMap((side) =>
      (['start', 'center', 'end'] as const).map((align) => [side, align] as const),
    ),
  )('places the content at %s %s', async (side, align) => {
    await mountPopover({ root: { open: true }, content: { side, align } })
    expect(dialog()!.getAttribute('data-side')).toBe(side)
    expect(dialog()!.getAttribute('data-align')).toBe(align)
  })

  test('styles the trigger with the button modifiers', async () => {
    await mountPopover({ trigger: { size: 'lg', outline: true, ghost: true } })
    expect(Array.from(trigger().classList)).toEqual(
      expect.arrayContaining(['btn-lg', 'btn-outline', 'btn-ghost']),
    )
  })
})
