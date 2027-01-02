import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, expectTypeOf, test, vi } from 'vite-plus/test'
import { defineComponent, h } from 'vue'
import {
  SSTooltip,
  SSTooltipContent,
  SSTooltipTrigger,
  type SSTooltipAlign,
  type SSTooltipSide,
  type SSTooltipVariant,
} from '../index'

enableAutoUnmount(afterEach)

// Reka loads the tooltip content as an async component.
const settle = async () => {
  await flushPromises()
  await new Promise((resolve) => setTimeout(resolve, 50))
}

const mountTooltip = async ({
  root = {} as Record<string, unknown>,
  trigger: triggerProps = {} as Record<string, unknown>,
  content = {} as Record<string, unknown>,
} = {}) => {
  const page = defineComponent({
    render: () =>
      h(SSTooltip, { delayDuration: 0, ...root }, () => [
        h(SSTooltipTrigger, triggerProps, () => 'Save'),
        h(SSTooltipContent, content, () => 'Saves your draft'),
      ]),
  })
  const wrapper = mount(page, { attachTo: document.body })
  await settle()
  return wrapper
}

const trigger = () => document.querySelector('button, a') as HTMLElement
const tooltip = () => document.querySelector('[role="tooltip"]')
const content = () => document.querySelector('[data-side]') as HTMLElement | null

const pointer = async (type: string) => {
  const event = new MouseEvent(type, { bubbles: true })
  Object.defineProperty(event, 'pointerType', { value: 'mouse' })
  trigger().dispatchEvent(event)
  await settle()
}

const focus = async () => {
  trigger().focus()
  await settle()
}

describe('SSTooltip', () => {
  test('shows on hover and hides on leave', async () => {
    await mountTooltip()
    expect(tooltip()).toBeNull()
    await pointer('pointermove')
    expect(tooltip()).not.toBeNull()
    await pointer('pointerleave')
    // Reka closes once the pointer moves outside the grace area between trigger and content.
    document.body.dispatchEvent(
      new MouseEvent('pointermove', { bubbles: true, clientX: 500, clientY: 500 }),
    )
    await settle()
    expect(tooltip()).toBeNull()
  })

  test('stays open while the pointer is over the content', async () => {
    await mountTooltip()
    await pointer('pointermove')
    await pointer('pointerleave')
    content()!.dispatchEvent(
      new MouseEvent('pointermove', { bubbles: true, clientX: 500, clientY: 500 }),
    )
    await settle()
    expect(tooltip()).not.toBeNull()
  })

  test("waits for Reka's default delay before opening", async () => {
    await mountTooltip({ root: { delayDuration: undefined } })
    await pointer('pointermove')
    expect(tooltip()).toBeNull()
    await new Promise((resolve) => setTimeout(resolve, 750))
    expect(tooltip()).not.toBeNull()
  })

  test.each(
    (['top', 'right', 'bottom', 'left'] as const).flatMap((side) =>
      (['start', 'center', 'end'] as const).map((align) => [side, align] as const),
    ),
  )('places the content at %s %s', async (side, align) => {
    await mountTooltip({ root: { open: true }, content: { side, align } })
    expect(content()!.getAttribute('data-side')).toBe(side)
    expect(content()!.getAttribute('data-align')).toBe(align)
  })

  test('styles the trigger with the button modifiers', async () => {
    await mountTooltip({ trigger: { size: 'lg', outline: true, ghost: true } })
    expect(Array.from(trigger().classList)).toEqual(
      expect.arrayContaining(['btn-lg', 'btn-outline', 'btn-ghost']),
    )
  })

  test('shows on keyboard focus and hides on blur', async () => {
    await mountTooltip()
    await focus()
    expect(tooltip()).not.toBeNull()
    trigger().blur()
    await settle()
    expect(tooltip()).toBeNull()
  })

  test('hides on Escape', async () => {
    await mountTooltip()
    await focus()
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    )
    await settle()
    expect(tooltip()).toBeNull()
  })

  test('links the trigger to the tooltip text', async () => {
    await mountTooltip()
    await focus()
    const id = trigger().getAttribute('aria-describedby')!
    expect(document.getElementById(id)!.textContent).toContain('Saves your draft')
  })

  test('supports v-model:open', async () => {
    const onUpdate = vi.fn()
    await mountTooltip({ root: { open: true, 'onUpdate:open': onUpdate } })
    expect(tooltip()).not.toBeNull()
    trigger().click()
    await settle()
    expect(onUpdate).toHaveBeenCalledWith(false)
  })

  test('places the content by side and align', async () => {
    expectTypeOf<SSTooltipSide>().toEqualTypeOf<'top' | 'right' | 'bottom' | 'left'>()
    expectTypeOf<SSTooltipAlign>().toEqualTypeOf<'start' | 'center' | 'end'>()
    await mountTooltip({ root: { open: true } })
    expect(content()!.getAttribute('data-side')).toBe('top')
    expect(content()!.getAttribute('data-align')).toBe('center')
    document.body.innerHTML = ''
    await mountTooltip({ root: { open: true }, content: { side: 'left', align: 'start' } })
    expect(content()!.getAttribute('data-side')).toBe('left')
    expect(content()!.getAttribute('data-align')).toBe('start')
  })

  test('styles every variant with daisyUI colour classes', async () => {
    const variants: Record<SSTooltipVariant, string> = {
      neutral: 'bg-neutral',
      primary: 'bg-primary',
      secondary: 'bg-secondary',
      accent: 'bg-accent',
      info: 'bg-info',
      success: 'bg-success',
      warning: 'bg-warning',
      error: 'bg-error',
    }
    for (const [variant, expected] of Object.entries(variants)) {
      const wrapper = await mountTooltip({ root: { open: true }, content: { variant } })
      expect(content()!.classList.contains(expected)).toBe(true)
      wrapper.unmount()
    }
  })

  test('class and attrs reach the root of each part', async () => {
    await mountTooltip({
      root: { open: true, class: 'mt-4', 'data-testid': 'root' },
      trigger: { class: 'w-40', 'data-testid': 'trigger', variant: 'primary' },
      content: { class: 'font-bold', 'data-testid': 'content' },
    })
    const root = document.querySelector('[data-testid="root"]')!
    expect(root.classList.contains('mt-4')).toBe(true)
    expect(root.contains(trigger())).toBe(true)
    expect(trigger().dataset.testid).toBe('trigger')
    expect(trigger().className).toContain('btn btn-primary')
    expect(trigger().classList.contains('w-40')).toBe(true)
    expect(content()!.dataset.testid).toBe('content')
    expect(content()!.classList.contains('font-bold')).toBe(true)
  })

  test('renders the trigger as a consumer element', async () => {
    await mountTooltip({ trigger: { as: 'a', href: '#save' } })
    expect(trigger().tagName).toBe('A')
    expect(trigger().getAttribute('href')).toBe('#save')
    await focus()
    expect(tooltip()).not.toBeNull()
  })
})
