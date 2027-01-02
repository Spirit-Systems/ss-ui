import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vite-plus/test'
import SSTable from './SSTable.vue'

const slots = {
  header: '<tr><th>Name</th></tr>',
  default: '<tr><td>Ada</td></tr>',
}

describe('SSTable', () => {
  test('places slot content in a daisyUI table inside a scroll wrapper', () => {
    const wrapper = mount(SSTable, { slots })
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.classes()).toContain('overflow-x-auto')
    expect(wrapper.attributes('tabindex')).toBe('0')
    expect(wrapper.get('table').classes()).toEqual(['table'])
    expect(wrapper.get('thead th').text()).toBe('Name')
    expect(wrapper.get('tbody td').text()).toBe('Ada')
    expect(wrapper.find('caption').exists()).toBe(false)
  })

  test.each(['xs', 'sm', 'md', 'lg', 'xl'] as const)('applies size %s', (size) => {
    const wrapper = mount(SSTable, { props: { size }, slots })
    expect(wrapper.get('table').classes()).toContain(`table-${size}`)
  })

  test('applies zebra and pinning modifiers', () => {
    const wrapper = mount(SSTable, { props: { zebra: true, pinRows: true, pinCols: true }, slots })
    expect(wrapper.get('table').classes()).toEqual([
      'table',
      'table-zebra',
      'table-pin-rows',
      'table-pin-cols',
    ])
  })

  test('passes class and attrs to the root', () => {
    const wrapper = mount(SSTable, { attrs: { class: 'max-h-96', 'data-testid': 't' }, slots })
    expect(wrapper.classes()).toContain('max-h-96')
    expect(wrapper.attributes('data-testid')).toBe('t')
  })

  test('renders a caption and omits an unused header', () => {
    const wrapper = mount(SSTable, { slots: { caption: 'People', default: slots.default } })
    expect(wrapper.get('caption').text()).toBe('People')
    expect(wrapper.find('thead').exists()).toBe(false)
  })
})
