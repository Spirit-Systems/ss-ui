import { mount } from '@vue/test-utils'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { SSAlert, type SSAlertVariant } from '../index'

describe('SSAlert', () => {
  test.each(['info', 'success', 'warning', 'error'] as SSAlertVariant[])(
    'maps %s and exposes role=alert',
    (variant) => {
      const wrapper = mount(SSAlert, { props: { variant }, slots: { default: 'Saved' } })
      expect(wrapper.classes().sort()).toEqual(['alert', `alert-${variant}`])
      expect(wrapper.attributes('role')).toBe('alert')
      expect(wrapper.text()).toBe('Saved')
    },
  )

  test('renders the optional icon slot', () => {
    const wrapper = mount(SSAlert, {
      slots: { icon: '<i data-icon />', default: 'Hi' },
    })
    expect(wrapper.find('[data-icon]').exists()).toBe(true)
  })

  test('falls class, attributes and a role override through', () => {
    const wrapper = mount(SSAlert, {
      attrs: { class: 'mb-4', role: 'status', 'data-x': '1' },
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['alert', 'mb-4']))
    expect(wrapper.attributes('role')).toBe('status')
    expect(wrapper.attributes('data-x')).toBe('1')
  })

  test('exports option types', () => {
    type Props = InstanceType<typeof SSAlert>['$props']
    expectTypeOf<NonNullable<Props['variant']>>().toEqualTypeOf<SSAlertVariant>()
  })
})
