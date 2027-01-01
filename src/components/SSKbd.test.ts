import { mount } from '@vue/test-utils'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { SSKbd, type SSKbdSize } from '../index'

describe('SSKbd', () => {
  test('renders content in a kbd element', () => {
    const wrapper = mount(SSKbd, { slots: { default: 'Ctrl' } })
    expect(wrapper.element.tagName).toBe('KBD')
    expect(wrapper.classes()).toEqual(['kbd'])
    expect(wrapper.text()).toBe('Ctrl')
  })

  test.each(['xs', 'sm', 'md', 'lg', 'xl'] as SSKbdSize[])('maps size %s', (size) => {
    expect(mount(SSKbd, { props: { size } }).classes().sort()).toEqual(['kbd', `kbd-${size}`])
  })

  test('falls class and attributes through to the root', () => {
    const wrapper = mount(SSKbd, { attrs: { class: 'mx-1', 'data-x': '1' } })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['kbd', 'mx-1']))
    expect(wrapper.attributes('data-x')).toBe('1')
  })

  test('exports option types', () => {
    type Props = InstanceType<typeof SSKbd>['$props']
    expectTypeOf<NonNullable<Props['size']>>().toEqualTypeOf<SSKbdSize>()
  })
})
