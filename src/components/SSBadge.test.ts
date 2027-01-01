import { mount } from '@vue/test-utils'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { SSBadge, type SSBadgeSize, type SSBadgeVariant } from '../index'

const colours: SSBadgeVariant[] = [
  'neutral',
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
  'error',
]
const sizes: SSBadgeSize[] = ['xs', 'sm', 'md', 'lg', 'xl']

describe('SSBadge', () => {
  test('renders slot content in a badge', () => {
    const wrapper = mount(SSBadge, { slots: { default: 'New' } })
    expect(wrapper.classes()).toEqual(['badge'])
    expect(wrapper.text()).toBe('New')
  })

  test.each(colours.flatMap((variant) => sizes.map((size) => ({ variant, size }))))(
    'maps $variant $size to classes',
    ({ variant, size }) => {
      expect(mount(SSBadge, { props: { variant, size } }).classes().sort()).toEqual(
        ['badge', `badge-${variant}`, `badge-${size}`].sort(),
      )
    },
  )

  test('supports outline and ghost', () => {
    const classes = mount(SSBadge, { props: { outline: true, ghost: true } }).classes()
    expect(classes).toEqual(expect.arrayContaining(['badge-outline', 'badge-ghost']))
  })

  test('falls class and attributes through to the root', () => {
    const wrapper = mount(SSBadge, { attrs: { class: 'ml-2', 'data-x': '1' } })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['badge', 'ml-2']))
    expect(wrapper.attributes('data-x')).toBe('1')
  })

  test('exports option types', () => {
    type Props = InstanceType<typeof SSBadge>['$props']
    expectTypeOf<NonNullable<Props['variant']>>().toEqualTypeOf<SSBadgeVariant>()
    expectTypeOf<NonNullable<Props['size']>>().toEqualTypeOf<SSBadgeSize>()
  })
})
