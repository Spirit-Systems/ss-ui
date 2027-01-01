import { mount } from '@vue/test-utils'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { SSInput, type SSInputSize, type SSInputVariant } from '../index'

const variants: SSInputVariant[] = [
  'neutral',
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
  'error',
]
const sizes: SSInputSize[] = ['xs', 'sm', 'md', 'lg', 'xl']

describe('SSInput', () => {
  test('renders a native input', () => {
    const wrapper = mount(SSInput)
    expect(wrapper.element.tagName).toBe('INPUT')
    expect(wrapper.classes()).toEqual(['input'])
  })

  test.each(variants.flatMap((variant) => sizes.map((size) => ({ variant, size }))))(
    'maps $variant $size to classes',
    ({ variant, size }) => {
      const classes = mount(SSInput, { props: { variant, size } }).classes()
      expect(classes.sort()).toEqual(['input', `input-${size}`, `input-${variant}`].sort())
    },
  )

  test('round-trips v-model', async () => {
    const wrapper = mount(SSInput, {
      props: {
        modelValue: 'a',
        'onUpdate:modelValue': (value: string | number | undefined) =>
          wrapper.setProps({ modelValue: value }),
      },
    })
    expect((wrapper.element as HTMLInputElement).value).toBe('a')
    await wrapper.setValue('b')
    expect(wrapper.emitted('update:modelValue')).toEqual([['b']])
    expect((wrapper.element as HTMLInputElement).value).toBe('b')
  })

  test('falls class and native attributes through to the input', () => {
    const wrapper = mount(SSInput, {
      attrs: {
        class: 'w-full',
        type: 'email',
        placeholder: 'you@x.com',
        disabled: true,
        required: true,
      },
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['input', 'w-full']))
    expect(wrapper.attributes('type')).toBe('email')
    expect(wrapper.attributes('placeholder')).toBe('you@x.com')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('required')).toBeDefined()
  })

  test('uses error styling when marked invalid', () => {
    expect(mount(SSInput, { attrs: { 'aria-invalid': 'true' } }).classes()).toContain('input-error')
  })

  test('an explicit variant wins over invalid styling', () => {
    const classes = mount(SSInput, {
      props: { variant: 'warning' },
      attrs: { 'aria-invalid': 'true' },
    }).classes()
    expect(classes).toContain('input-warning')
    expect(classes).not.toContain('input-error')
  })

  test('exported option types match accepted prop values', () => {
    type Props = InstanceType<typeof SSInput>['$props']
    expectTypeOf<NonNullable<Props['variant']>>().toEqualTypeOf<SSInputVariant>()
    expectTypeOf<NonNullable<Props['size']>>().toEqualTypeOf<SSInputSize>()
  })
})
