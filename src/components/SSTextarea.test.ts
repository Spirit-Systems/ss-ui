import { mount } from '@vue/test-utils'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { SSTextarea, type SSTextareaSize, type SSTextareaVariant } from '../index'

const variants: SSTextareaVariant[] = [
  'neutral',
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
  'error',
]
const sizes: SSTextareaSize[] = ['xs', 'sm', 'md', 'lg', 'xl']

describe('SSTextarea', () => {
  test('renders a native textarea', () => {
    const wrapper = mount(SSTextarea)
    expect(wrapper.element.tagName).toBe('TEXTAREA')
    expect(wrapper.classes()).toEqual(['textarea'])
  })

  test.each(variants.flatMap((variant) => sizes.map((size) => ({ variant, size }))))(
    'maps $variant $size to classes',
    ({ variant, size }) => {
      const classes = mount(SSTextarea, { props: { variant, size } }).classes()
      expect(classes.sort()).toEqual(['textarea', `textarea-${size}`, `textarea-${variant}`].sort())
    },
  )

  test('round-trips v-model', async () => {
    const wrapper = mount(SSTextarea, {
      props: {
        modelValue: 'a',
        'onUpdate:modelValue': (value: string | undefined) =>
          wrapper.setProps({ modelValue: value }),
      },
    })
    expect((wrapper.element as HTMLTextAreaElement).value).toBe('a')
    await wrapper.setValue('b')
    expect(wrapper.emitted('update:modelValue')).toEqual([['b']])
    expect((wrapper.element as HTMLTextAreaElement).value).toBe('b')
  })

  test('falls class and native attributes through to the textarea', () => {
    const wrapper = mount(SSTextarea, {
      attrs: { class: 'w-full', placeholder: 'Notes', disabled: true, required: true, rows: 5 },
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['textarea', 'w-full']))
    expect(wrapper.attributes('placeholder')).toBe('Notes')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('required')).toBeDefined()
    expect(wrapper.attributes('rows')).toBe('5')
  })

  test('uses error styling when marked invalid', () => {
    expect(mount(SSTextarea, { attrs: { 'aria-invalid': 'true' } }).classes()).toContain(
      'textarea-error',
    )
  })

  test('exported option types match accepted prop values', () => {
    type Props = InstanceType<typeof SSTextarea>['$props']
    expectTypeOf<NonNullable<Props['variant']>>().toEqualTypeOf<SSTextareaVariant>()
    expectTypeOf<NonNullable<Props['size']>>().toEqualTypeOf<SSTextareaSize>()
  })
})
