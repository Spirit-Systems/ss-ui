import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeAll, describe, expect, expectTypeOf, test, vi } from 'vite-plus/test'
import { defineComponent, h, ref } from 'vue'
import {
  SSFormField,
  SSSelect,
  type SSSelectOption,
  type SSSelectSize,
  type SSSelectVariant,
} from '../index'

const variants: SSSelectVariant[] = [
  'neutral',
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
  'error',
]
const sizes: SSSelectSize[] = ['xs', 'sm', 'md', 'lg', 'xl']

const options: SSSelectOption[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana', disabled: true },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Damson', value: 'damson' },
]

enableAutoUnmount(afterEach)

// jsdom implements neither, and Reka calls both.
beforeAll(() => {
  Element.prototype.hasPointerCapture = () => false
  Element.prototype.scrollIntoView = () => {}
})

const settle = async () => {
  await flushPromises()
  await new Promise((resolve) => setTimeout(resolve, 20))
}

const mountSelect = async ({
  select = {} as Record<string, unknown>,
  field = { label: 'Fruit' } as Record<string, unknown>,
  initial = undefined as string | number | undefined,
} = {}) => {
  const value = ref(initial)
  const onUpdate = vi.fn((next: string | number | undefined) => (value.value = next))
  const page = defineComponent({
    render: () =>
      h(SSFormField, field, {
        default: (control: Record<string, unknown>) =>
          h(SSSelect, {
            ...control,
            options,
            modelValue: value.value,
            'onUpdate:modelValue': onUpdate,
            ...select,
          }),
      }),
  })
  const wrapper = mount(page, { attachTo: document.body })
  await settle()
  return { wrapper, value, onUpdate }
}

const trigger = () => document.querySelector('[role="combobox"]') as HTMLButtonElement
const listbox = () => document.querySelector('[role="listbox"]')
const option = (text: string) =>
  Array.from(document.querySelectorAll<HTMLElement>('[role="option"]')).find(
    (el) => el.textContent?.trim() === text,
  )!
const describedText = () =>
  (trigger().getAttribute('aria-describedby') ?? '')
    .split(' ')
    .filter(Boolean)
    .map((id) => document.getElementById(id)?.textContent)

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

const pointer = (el: Element, type: string) =>
  el.dispatchEvent(new MouseEvent(type, { button: 0, bubbles: true, cancelable: true }))

describe('SSSelect', () => {
  test('is labelled by SSFormField and shows the placeholder', async () => {
    await mountSelect({ select: { placeholder: 'Pick one' } })
    expect(document.querySelector('label')!.htmlFor).toBe(trigger().id)
    expect(trigger().textContent).toBe('Pick one')
    expect(trigger().type).toBe('button')
    expect(trigger().getAttribute('aria-invalid')).toBeNull()
    expect(trigger().getAttribute('aria-describedby')).toBeNull()
  })

  test('links hint and error, marks invalid and announces the error', async () => {
    await mountSelect({ field: { label: 'Fruit', hint: 'Any will do', error: 'Required' } })
    expect(describedText()).toEqual(['Any will do', 'Required'])
    expect(trigger().getAttribute('aria-invalid')).toBe('true')
    expect(document.querySelector('[role="alert"]')!.textContent).toBe('Required')
    expect(trigger().classList.contains('select-error')).toBe(true)
  })

  test('names the listbox after the trigger', async () => {
    await mountSelect()
    await openWithKeyboard()
    expect(listbox()!.getAttribute('aria-labelledby')).toBe(trigger().id)
    expect(trigger().getAttribute('aria-controls')).toBe(listbox()!.id)
  })

  test('opens and selects with the mouse', async () => {
    const { value, onUpdate } = await mountSelect()
    pointer(trigger(), 'pointerdown')
    await settle()
    expect(trigger().getAttribute('aria-expanded')).toBe('true')
    // Reka swallows the release belonging to the opening click.
    pointer(trigger(), 'pointerup')
    await settle()
    pointer(option('Cherry'), 'pointerup')
    await settle()
    expect(onUpdate).toHaveBeenCalledExactlyOnceWith('cherry')
    expect(value.value).toBe('cherry')
    expect(trigger().textContent).toBe('Cherry')
    expect(listbox()).toBeNull()
  })

  test('arrow, Home and End move between enabled options, Enter selects', async () => {
    const { onUpdate } = await mountSelect()
    await openWithKeyboard('ArrowDown')
    expect(document.activeElement).toBe(option('Apple'))
    await press('ArrowDown')
    expect(document.activeElement).toBe(option('Cherry'))
    await press('End')
    expect(document.activeElement).toBe(option('Damson'))
    await press('Home')
    expect(document.activeElement).toBe(option('Apple'))
    await press('End')
    await press('ArrowUp')
    await press('Enter')
    expect(onUpdate).toHaveBeenCalledExactlyOnceWith('cherry')
    expect(listbox()).toBeNull()
    expect(document.activeElement).toBe(trigger())
  })

  test('Escape closes without selecting and returns focus', async () => {
    const { onUpdate } = await mountSelect()
    await openWithKeyboard()
    await press('ArrowDown')
    await press('Escape')
    expect(listbox()).toBeNull()
    expect(document.activeElement).toBe(trigger())
    expect(onUpdate).not.toHaveBeenCalled()
  })

  test('follows the model from the parent, including back to empty', async () => {
    const { value } = await mountSelect({ initial: 'apple', select: { placeholder: 'Pick' } })
    expect(trigger().textContent).toBe('Apple')
    value.value = 'damson'
    await settle()
    expect(trigger().textContent).toBe('Damson')
    await openWithKeyboard()
    expect(option('Damson').getAttribute('aria-selected')).toBe('true')
    await press('Escape')
    value.value = undefined
    await settle()
    expect(trigger().textContent).toBe('Pick')
  })

  test('supports numeric values, including 0', async () => {
    const onUpdate = vi.fn()
    mount(SSSelect, {
      attachTo: document.body,
      props: {
        options: [
          { label: 'Zero', value: 0 },
          { label: 'One', value: 1 },
        ],
        modelValue: 0,
        'onUpdate:modelValue': onUpdate,
      },
    })
    await settle()
    expect(trigger().textContent).toBe('Zero')
    await openWithKeyboard()
    await press('ArrowDown')
    await press('Enter')
    expect(onUpdate).toHaveBeenCalledExactlyOnceWith(1)
  })

  test('a disabled select cannot be opened', async () => {
    await mountSelect({ select: { disabled: true } })
    expect(trigger().disabled).toBe(true)
    await openWithKeyboard()
    pointer(trigger(), 'pointerdown')
    await settle()
    expect(listbox()).toBeNull()
  })

  test('disabled options cannot be selected', async () => {
    const { onUpdate } = await mountSelect()
    await openWithKeyboard()
    expect(option('Banana').getAttribute('aria-disabled')).toBe('true')
    pointer(option('Banana'), 'pointerup')
    await settle()
    expect(onUpdate).not.toHaveBeenCalled()
    expect(listbox()).not.toBeNull()
  })

  test('exposes the required state', async () => {
    await mountSelect({ select: { required: true } })
    expect(trigger().getAttribute('aria-required')).toBe('true')
  })

  test('submits its value with a surrounding form', async () => {
    const form = defineComponent({
      render: () => h('form', [h(SSSelect, { options, name: 'fruit', modelValue: 'cherry' })]),
    })
    mount(form, { attachTo: document.body })
    await settle()
    expect(new FormData(document.querySelector('form')!).get('fruit')).toBe('cherry')
  })

  test('class and attrs fall through to the trigger', async () => {
    await mountSelect({ select: { class: 'w-52', 'data-testid': 'fruit' } })
    expect(trigger().dataset.testid).toBe('fruit')
    expect(trigger().classList.contains('select')).toBe(true)
    expect(trigger().classList.contains('w-52')).toBe(true)
  })

  test('portals the list into an enclosing dialog', async () => {
    const page = defineComponent({
      render: () => h('dialog', { open: true }, [h(SSSelect, { options })]),
    })
    mount(page, { attachTo: document.body })
    await settle()
    await openWithKeyboard()
    expect(listbox()!.closest('dialog')).not.toBeNull()
  })

  test.each(variants)('maps variant %s to its daisyUI class', async (variant) => {
    await mountSelect({ select: { variant } })
    expect(trigger().classList.contains(`select-${variant}`)).toBe(true)
  })

  test.each(sizes)('maps size %s to the trigger and list', async (size) => {
    await mountSelect({ select: { size } })
    expect(trigger().classList.contains(`select-${size}`)).toBe(true)
    await openWithKeyboard()
    expect(listbox()!.querySelector('ul')!.classList.contains(`menu-${size}`)).toBe(true)
  })

  test('exports the option unions', () => {
    expectTypeOf<SSSelectSize>().toEqualTypeOf<'xs' | 'sm' | 'md' | 'lg' | 'xl'>()
    expectTypeOf<SSSelectOption['value']>().toEqualTypeOf<string | number>()
  })
})
