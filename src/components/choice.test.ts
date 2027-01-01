import { mount } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import {
  SSCheckbox,
  SSFormField,
  SSRadio,
  SSToggle,
  type SSCheckboxSize,
  type SSCheckboxVariant,
  type SSRadioSize,
  type SSRadioVariant,
  type SSToggleSize,
  type SSToggleVariant,
} from '../index'

const variants = [
  'neutral',
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
  'error',
] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const controls = [
  { name: 'SSCheckbox', component: SSCheckbox, base: 'checkbox', type: 'checkbox' },
  { name: 'SSRadio', component: SSRadio, base: 'radio', type: 'radio' },
  { name: 'SSToggle', component: SSToggle, base: 'toggle', type: 'checkbox' },
] as const

describe.each(controls)('$name', ({ component, base, type }) => {
  test('renders a native input', () => {
    const wrapper = mount(component)
    expect(wrapper.element.tagName).toBe('INPUT')
    expect(wrapper.attributes('type')).toBe(type)
    expect(wrapper.classes()).toEqual([base])
  })

  test.each(variants.flatMap((variant) => sizes.map((size) => ({ variant, size }))))(
    'maps $variant $size to classes',
    ({ variant, size }) => {
      const classes = mount(component, { props: { variant, size } }).classes()
      expect(classes.sort()).toEqual([base, `${base}-${size}`, `${base}-${variant}`].sort())
    },
  )

  test('falls class and native attributes through to the input', () => {
    const wrapper = mount(component, { attrs: { class: 'mt-2', disabled: true, name: 'x' } })
    expect(wrapper.classes()).toEqual(expect.arrayContaining([base, 'mt-2']))
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('name')).toBe('x')
  })

  test('uses error styling when marked invalid', () => {
    expect(mount(component, { attrs: { 'aria-invalid': 'true' } }).classes()).toContain(
      `${base}-error`,
    )
  })

  test('an explicit variant wins over invalid styling', () => {
    const classes = mount(component, {
      props: { variant: 'warning' },
      attrs: { 'aria-invalid': 'true' },
    }).classes()
    expect(classes).toContain(`${base}-warning`)
    expect(classes).not.toContain(`${base}-error`)
  })

  test('is labelled, described and marked invalid inside SSFormField', () => {
    const wrapper = mount(SSFormField, {
      props: { label: 'Choice', hint: 'Pick wisely', error: 'Required' },
      slots: { default: (f: Record<string, unknown>) => h(component as typeof SSCheckbox, f) },
    })
    const input = wrapper.find('input')
    const label = wrapper.find('label')
    expect(label.text()).toBe('Choice')
    expect(label.attributes('for')).toBe(input.attributes('id'))
    expect(input.attributes('aria-invalid')).toBe('true')
    const described = input.attributes('aria-describedby')!.split(' ')
    const text = described.map((id) => wrapper.find(`[id="${id}"]`).text())
    expect(text).toEqual(['Pick wisely', 'Required'])
  })
})

describe.each<{ name: string; component: typeof SSCheckbox }>([
  { name: 'SSCheckbox', component: SSCheckbox },
  { name: 'SSToggle', component: SSToggle as unknown as typeof SSCheckbox },
])('$name v-model', ({ component }) => {
  test('round-trips a boolean', async () => {
    const wrapper = mount(component, {
      props: {
        modelValue: false,
        'onUpdate:modelValue': (value: boolean | undefined) =>
          wrapper.setProps({ modelValue: value }),
      },
    })
    const el = wrapper.element as HTMLInputElement
    expect(el.checked).toBe(false)
    await wrapper.find('input').setValue(true)
    expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    expect(el.checked).toBe(true)
    await wrapper.find('input').setValue(false)
    expect(wrapper.emitted('update:modelValue')).toEqual([[true], [false]])
  })

  test('reflects an externally set value', async () => {
    const wrapper = mount(component, { props: { modelValue: true } })
    expect((wrapper.element as HTMLInputElement).checked).toBe(true)
    await wrapper.setProps({ modelValue: false })
    expect((wrapper.element as HTMLInputElement).checked).toBe(false)
  })
})

test('SSToggle is announced as a switch', () => {
  expect(mount(SSToggle).attributes('role')).toBe('switch')
})

describe('SSRadio group', () => {
  const Group = defineComponent({
    components: { SSRadio },
    setup: () => ({ picked: ref('a') }),
    template: `
      <div>
        <SSRadio v-model="picked" name="g" value="a" />
        <SSRadio v-model="picked" name="g" value="b" />
        <SSRadio v-model="picked" name="g" value="c" />
        <output>{{ picked }}</output>
      </div>`,
  })

  test('checks the option matching the bound value', () => {
    const checked = mount(Group)
      .findAll('input')
      .map((i) => (i.element as HTMLInputElement).checked)
    expect(checked).toEqual([true, false, false])
  })

  test('choosing one updates the value and deselects the others', async () => {
    const wrapper = mount(Group, { attachTo: document.body })
    await wrapper.findAll('input')[2]!.setValue(true)
    expect(wrapper.find('output').text()).toBe('c')
    const checked = wrapper.findAll('input').map((i) => (i.element as HTMLInputElement).checked)
    expect(checked).toEqual([false, false, true])
    wrapper.unmount()
  })

  test('emits the chosen value', async () => {
    const wrapper = mount(SSRadio, { props: { modelValue: 'a' }, attrs: { value: 'b' } })
    await wrapper.find('input').setValue(true)
    expect(wrapper.emitted('update:modelValue')).toEqual([['b']])
  })
})

test('exported option types match accepted prop values', () => {
  type C = InstanceType<typeof SSCheckbox>['$props']
  type R = InstanceType<typeof SSRadio>['$props']
  type T = InstanceType<typeof SSToggle>['$props']
  expectTypeOf<NonNullable<C['variant']>>().toEqualTypeOf<SSCheckboxVariant>()
  expectTypeOf<NonNullable<C['size']>>().toEqualTypeOf<SSCheckboxSize>()
  expectTypeOf<NonNullable<R['variant']>>().toEqualTypeOf<SSRadioVariant>()
  expectTypeOf<NonNullable<R['size']>>().toEqualTypeOf<SSRadioSize>()
  expectTypeOf<NonNullable<T['variant']>>().toEqualTypeOf<SSToggleVariant>()
  expectTypeOf<NonNullable<T['size']>>().toEqualTypeOf<SSToggleSize>()
})
