import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { SSButton, type SSButtonSize, type SSButtonVariant } from '../index'

const variants: SSButtonVariant[] = [
  'neutral',
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
  'error',
]
const sizes: SSButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl']

describe('SSButton', () => {
  test('renders a native button with slot content', () => {
    const wrapper = mount(SSButton, { slots: { default: 'Save' } })
    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.classes()).toEqual(['btn'])
    expect(wrapper.text()).toBe('Save')
  })

  const combos = variants.flatMap((variant) =>
    sizes.flatMap((size) =>
      [false, true].flatMap((outline) =>
        [false, true].map((ghost) => ({ variant, size, outline, ghost })),
      ),
    ),
  )

  test.each(combos)('maps $variant $size outline=$outline ghost=$ghost to classes', (props) => {
    const classes = mount(SSButton, { props }).classes()
    const expected = ['btn', `btn-${props.variant}`, `btn-${props.size}`]
    if (props.outline) expected.push('btn-outline')
    if (props.ghost) expected.push('btn-ghost')
    expect(classes.sort()).toEqual(expected.sort())
  })

  test('omits variant and size classes when unset', () => {
    expect(
      mount(SSButton, { props: { outline: true } })
        .classes()
        .sort(),
    ).toEqual(['btn', 'btn-outline'])
  })

  test('falls class and native attributes through to the root', () => {
    const wrapper = mount(SSButton, {
      props: { variant: 'primary' },
      attrs: { class: 'w-full', type: 'submit', disabled: true, 'aria-label': 'Go' },
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['btn', 'btn-primary', 'w-full']))
    expect(wrapper.attributes('type')).toBe('submit')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('aria-label')).toBe('Go')
  })

  test('defaults to type="button"', () => {
    expect(mount(SSButton).attributes('type')).toBe('button')
  })

  test('emits native click events', async () => {
    const wrapper = mount(SSButton)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  test('renders as a link through `as`, keeping classes', () => {
    const wrapper = mount(SSButton, {
      props: { as: 'a', variant: 'primary', size: 'lg', outline: true },
      attrs: { href: '/x' },
      slots: { default: 'Go' },
    })
    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('/x')
    expect(wrapper.attributes('type')).toBeUndefined()
    expect(wrapper.classes().sort()).toEqual(['btn', 'btn-lg', 'btn-outline', 'btn-primary'])
  })

  test('disabled link leaves navigation and the tab order', () => {
    const wrapper = mount(SSButton, {
      props: { as: 'a' },
      attrs: { href: '/x', disabled: true },
    })
    expect(wrapper.attributes('href')).toBeUndefined()
    expect(wrapper.attributes('aria-disabled')).toBe('true')
    expect(wrapper.attributes('tabindex')).toBe('-1')
  })

  test('disabled native button keeps the disabled attribute only', () => {
    const wrapper = mount(SSButton, { attrs: { disabled: true } })
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('aria-disabled')).toBeUndefined()
  })

  test('renders as a component through `as`', () => {
    const Link = defineComponent({
      props: { to: { type: String, required: true } },
      setup:
        (props, { slots }) =>
        () =>
          h('a', { href: props.to }, slots.default?.()),
    })
    const wrapper = mount(SSButton, {
      props: { as: Link, variant: 'accent' },
      attrs: { to: '/y', class: 'extra' },
      slots: { default: 'Go' },
    })
    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('/y')
    expect(wrapper.classes().sort()).toEqual(['btn', 'btn-accent', 'extra'])
  })

  test('link slot receives the same classes and attributes', () => {
    const wrapper = mount(SSButton, {
      props: { variant: 'error', ghost: true },
      attrs: { class: 'extra', 'aria-label': 'Del' },
      slots: {
        link: (props: Record<string, unknown>) => h('a', { href: '/z', ...props }, 'Del'),
      },
    })
    // The slot is the root (a fragment), so Test Utils wraps it; query the link itself.
    const link = wrapper.get('a')
    expect(link.attributes('type')).toBeUndefined()
    expect(link.attributes('aria-label')).toBe('Del')
    expect(link.classes().sort()).toEqual(['btn', 'btn-error', 'btn-ghost', 'extra'])
  })

  test('exported option types match accepted prop values', () => {
    type Props = InstanceType<typeof SSButton>['$props']
    expectTypeOf<NonNullable<Props['variant']>>().toEqualTypeOf<SSButtonVariant>()
    expectTypeOf<NonNullable<Props['size']>>().toEqualTypeOf<SSButtonSize>()
  })
})
