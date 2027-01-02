import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, expectTypeOf, test, vi } from 'vite-plus/test'
import { defineComponent, h } from 'vue'
import {
  SSDropdownMenu,
  SSDropdownMenuContent,
  SSDropdownMenuItem,
  SSDropdownMenuTrigger,
  type SSDropdownMenuAlign,
  type SSDropdownMenuSide,
  type SSDropdownMenuSize,
} from '../index'

const sizes: SSDropdownMenuSize[] = ['xs', 'sm', 'md', 'lg', 'xl']

enableAutoUnmount(afterEach)

const settle = async () => {
  await flushPromises()
  await new Promise((resolve) => setTimeout(resolve, 20))
}

const mountMenu = async ({
  root = {} as Record<string, unknown>,
  content = {} as Record<string, unknown>,
  onSelect = vi.fn(),
  onDisabled = vi.fn(),
} = {}) => {
  const page = defineComponent({
    render: () =>
      h(SSDropdownMenu, root, () => [
        h(SSDropdownMenuTrigger, { variant: 'primary' }, () => 'Actions'),
        h(SSDropdownMenuContent, content, () => [
          h(SSDropdownMenuItem, { onSelect }, () => 'Edit'),
          h(SSDropdownMenuItem, { disabled: true, onSelect: onDisabled }, () => 'Archive'),
          h(SSDropdownMenuItem, { as: 'a', href: '#docs' }, () => 'Docs'),
        ]),
      ]),
  })
  const wrapper = mount(page, { attachTo: document.body })
  await settle()
  return wrapper
}

const trigger = () => document.querySelector('button[aria-haspopup="menu"]') as HTMLButtonElement
const menu = () => document.querySelector('[role="menu"]')
const items = () => Array.from(document.querySelectorAll<HTMLElement>('[role="menuitem"]'))
const item = (text: string) => items().find((el) => el.textContent?.trim() === text)!

const press = async (key: string) => {
  document.activeElement!.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
  )
  await settle()
}

const openWithKeyboard = async (key = 'Enter') => {
  trigger().focus()
  await press(key)
}

describe('SSDropdownMenu', () => {
  test('opens and closes from the trigger with the mouse', async () => {
    await mountMenu()
    expect(menu()).toBeNull()
    expect(trigger().getAttribute('aria-expanded')).toBe('false')
    trigger().click()
    await settle()
    expect(menu()).not.toBeNull()
    expect(trigger().getAttribute('aria-expanded')).toBe('true')
    trigger().click()
    await settle()
    expect(menu()).toBeNull()
  })

  test('labels the menu by its trigger', async () => {
    await mountMenu()
    await openWithKeyboard()
    expect(menu()!.getAttribute('aria-labelledby')).toBe(trigger().id)
    expect(trigger().getAttribute('aria-controls')).toBe(menu()!.id)
  })

  test.each(['Enter', ' ', 'ArrowDown'])(
    'opens with %j and focuses the first item',
    async (key) => {
      await mountMenu()
      await openWithKeyboard(key)
      expect(document.activeElement).toBe(item('Edit'))
    },
  )

  test('arrow keys skip disabled items', async () => {
    await mountMenu()
    await openWithKeyboard()
    await press('ArrowDown')
    expect(document.activeElement).toBe(item('Docs'))
    await press('ArrowUp')
    expect(document.activeElement).toBe(item('Edit'))
  })

  test.each(['Enter', ' '])(
    '%j selects the item, closes and returns focus to the trigger',
    async (key) => {
      const onSelect = vi.fn()
      await mountMenu({ onSelect })
      await openWithKeyboard()
      await press(key)
      expect(onSelect).toHaveBeenCalledTimes(1)
      expect(menu()).toBeNull()
      expect(document.activeElement).toBe(trigger())
    },
  )

  test('clicking an item selects it and closes the menu', async () => {
    const onSelect = vi.fn()
    await mountMenu({ onSelect })
    await openWithKeyboard()
    item('Edit').click()
    await settle()
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(menu()).toBeNull()
  })

  test('a select handler can keep the menu open', async () => {
    await mountMenu({ onSelect: vi.fn((event: Event) => event.preventDefault()) })
    await openWithKeyboard()
    item('Edit').click()
    await settle()
    expect(menu()).not.toBeNull()
  })

  test('disabled items cannot be selected', async () => {
    const onDisabled = vi.fn()
    await mountMenu({ onDisabled })
    await openWithKeyboard()
    const disabled = item('Archive')
    expect(disabled.getAttribute('aria-disabled')).toBe('true')
    expect(disabled.parentElement!.className).toContain('menu-disabled')
    disabled.click()
    await settle()
    expect(onDisabled).not.toHaveBeenCalled()
    expect(menu()).not.toBeNull()
  })

  test('Escape closes and returns focus to the trigger', async () => {
    await mountMenu()
    await openWithKeyboard()
    await press('Escape')
    expect(menu()).toBeNull()
    expect(document.activeElement).toBe(trigger())
  })

  test('does not swallow Tab, and closes once focus leaves', async () => {
    await mountMenu()
    const outside = document.body.appendChild(document.createElement('button'))
    await openWithKeyboard()
    const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true })
    document.activeElement!.dispatchEvent(tab)
    expect(tab.defaultPrevented).toBe(false)
    outside.focus()
    await settle()
    expect(menu()).toBeNull()
    expect(document.activeElement).toBe(outside)
    outside.remove()
  })

  test('supports v-model:open', async () => {
    const onUpdate = vi.fn()
    await mountMenu({ root: { open: true, 'onUpdate:open': onUpdate } })
    expect(menu()).not.toBeNull()
    item('Edit').click()
    await settle()
    expect(onUpdate).toHaveBeenCalledWith(false)
  })

  test('class and attrs fall through to the root element', async () => {
    await mountMenu({ root: { class: 'mt-4', 'data-testid': 'actions' } })
    const root = document.querySelector('[data-testid="actions"]') as HTMLElement
    expect(root.classList.contains('dropdown')).toBe(true)
    expect(root.classList.contains('mt-4')).toBe(true)
    expect(root.dataset.testid).toBe('actions')
    expect(root.contains(trigger())).toBe(true)
  })

  test('styles the trigger, menu and every size with daisyUI classes', async () => {
    for (const size of sizes) {
      const wrapper = await mountMenu({ root: { open: true }, content: { size, class: 'w-52' } })
      expect(trigger().className).toContain('btn btn-primary')
      expect(menu()!.tagName).toBe('UL')
      expect(Array.from(menu()!.classList)).toEqual(
        expect.arrayContaining(['menu', `menu-${size}`, 'w-52']),
      )
      wrapper.unmount()
    }
  })

  test('positions the menu by side and align', async () => {
    expectTypeOf<SSDropdownMenuSide>().toEqualTypeOf<'top' | 'right' | 'bottom' | 'left'>()
    expectTypeOf<SSDropdownMenuAlign>().toEqualTypeOf<'start' | 'center' | 'end'>()
    await mountMenu({ root: { open: true }, content: { side: 'right', align: 'end' } })
    expect(menu()!.getAttribute('data-side')).toBe('right')
    expect(menu()!.getAttribute('data-align')).toBe('end')
  })

  test('renders link items with `as`, and drops the href when disabled', async () => {
    const wrapper = mount(
      defineComponent({
        render: () =>
          h(SSDropdownMenu, { open: true }, () => [
            h(SSDropdownMenuTrigger, null, () => 'Go'),
            h(SSDropdownMenuContent, null, () => [
              h(SSDropdownMenuItem, { as: 'a', href: '#on' }, () => 'On'),
              h(SSDropdownMenuItem, { as: 'a', href: '#off', disabled: true }, () => 'Off'),
            ]),
          ]),
      }),
      { attachTo: document.body },
    )
    await settle()
    expect(item('On').tagName).toBe('A')
    expect(item('On').getAttribute('href')).toBe('#on')
    expect(item('On').hasAttribute('type')).toBe(false)
    expect(item('Off').hasAttribute('href')).toBe(false)
    wrapper.unmount()
  })

  test('the link slot replaces the element and keeps menu behaviour', async () => {
    const onSelect = vi.fn()
    const link = (id: string) => ({
      link: (props: Record<string, unknown>) => h('a', { ...props, href: `#${id}` }, id),
    })
    mount(
      defineComponent({
        render: () =>
          h(SSDropdownMenu, { open: true }, () => [
            h(SSDropdownMenuTrigger, null, () => 'Go'),
            h(SSDropdownMenuContent, null, () => [
              h(SSDropdownMenuItem, { disabled: true }, link('off')),
              h(SSDropdownMenuItem, { class: 'font-bold', onSelect }, link('on')),
            ]),
          ]),
      }),
      { attachTo: document.body },
    )
    await settle()
    expect(item('on').tagName).toBe('A')
    expect(item('on').className).toContain('font-bold')
    const blocked = new MouseEvent('click', { bubbles: true, cancelable: true })
    item('off').dispatchEvent(blocked)
    expect(blocked.defaultPrevented).toBe(true)
    item('on').click()
    await settle()
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(menu()).toBeNull()
  })

  test('a disabled trigger does not open the menu', async () => {
    mount(
      defineComponent({
        render: () =>
          h(SSDropdownMenu, null, () => [
            h(SSDropdownMenuTrigger, { disabled: true }, () => 'Go'),
            h(SSDropdownMenuContent, null, () => [h(SSDropdownMenuItem, null, () => 'Edit')]),
          ]),
      }),
      { attachTo: document.body },
    )
    await settle()
    expect(trigger().disabled).toBe(true)
    await openWithKeyboard()
    expect(menu()).toBeNull()
  })
})
