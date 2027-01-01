import { mount } from '@vue/test-utils'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { h, nextTick } from 'vue'
import { SSAccordion, SSAccordionItem, type SSAccordionIndicator } from '../index'

const accordion = (props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) =>
  mount(SSAccordion, {
    props,
    attrs,
    slots: {
      default: () => [
        h(SSAccordionItem, { title: 'One' }, () => 'First body'),
        h(SSAccordionItem, { title: 'Two' }, () => 'Second body'),
      ],
    },
  })

describe('SSAccordion', () => {
  test('renders native details and summary items', () => {
    const wrapper = accordion()
    const items = wrapper.findAll('details')
    expect(items).toHaveLength(2)
    expect(items[0]!.classes()).toContain('collapse')
    expect(items[0]!.find('summary').text()).toBe('One')
    expect(items[0]!.find('.collapse-content').text()).toBe('First body')
    expect(items[0]!.attributes('open')).toBeUndefined()
  })

  test('items expand and collapse and emit update:modelValue', async () => {
    const wrapper = mount(SSAccordionItem, { props: { title: 'T' }, slots: { default: 'Body' } })
    const details = wrapper.find('details').element
    details.open = true
    details.dispatchEvent(new Event('toggle'))
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([true])
    details.open = false
    details.dispatchEvent(new Event('toggle'))
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([false])
  })

  test('modelValue controls the open attribute', async () => {
    const wrapper = mount(SSAccordionItem, { props: { title: 'T', modelValue: true } })
    expect(wrapper.find('details').attributes('open')).toBeDefined()
    await wrapper.setProps({ modelValue: false })
    expect(wrapper.find('details').attributes('open')).toBeUndefined()
  })

  test('exclusive groups items by a shared details name', () => {
    const names = accordion({ exclusive: true })
      .findAll('details')
      .map((d) => d.attributes('name'))
    expect(names[0]).toBeTruthy()
    expect(names[0]).toBe(names[1])
    const open = accordion().findAll('details')
    expect(open[0]!.attributes('name')).toBeUndefined()
  })

  test('indicator maps to a collapse modifier', () => {
    const wrapper = accordion({ indicator: 'plus' })
    expect(wrapper.find('details').classes()).toContain('collapse-plus')
  })

  test('title slot overrides the title prop', () => {
    const wrapper = mount(SSAccordionItem, { slots: { title: '<b>Rich</b>' } })
    expect(wrapper.find('summary b').text()).toBe('Rich')
  })

  test('falls class and attributes through on both roots', () => {
    const wrapper = accordion({}, { class: 'mt-4', 'data-x': '1' })
    expect(wrapper.classes()).toContain('mt-4')
    expect(wrapper.attributes('data-x')).toBe('1')
    const item = mount(SSAccordionItem, { attrs: { class: 'mb-2', 'data-y': '2' } })
    expect(item.classes()).toEqual(expect.arrayContaining(['collapse', 'mb-2']))
    expect(item.attributes('data-y')).toBe('2')
  })

  test('exports option types', () => {
    type Props = InstanceType<typeof SSAccordion>['$props']
    expectTypeOf<NonNullable<Props['indicator']>>().toEqualTypeOf<SSAccordionIndicator>()
  })
})
