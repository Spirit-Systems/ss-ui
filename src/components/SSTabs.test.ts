import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { defineComponent, h, ref } from 'vue'
import {
  SSTab,
  SSTabPanel,
  SSTabs,
  SSTabsList,
  type SSTabsSize,
  type SSTabsVariant,
} from '../index'

const variants: SSTabsVariant[] = ['box', 'border', 'lift']
const sizes: SSTabsSize[] = ['xs', 'sm', 'md', 'lg', 'xl']

const harness = (props: Record<string, unknown> = {}, initial = 'a') =>
  defineComponent({
    setup() {
      const model = ref(initial)
      return () =>
        h('div', [
          h(
            SSTabs,
            {
              modelValue: model.value,
              'onUpdate:modelValue': (v: string | undefined) => (model.value = v ?? ''),
              ...props,
            },
            () => [
              h(SSTabsList, null, () => [
                h(SSTab, { value: 'a' }, () => 'Tab A'),
                h(SSTab, { value: 'b' }, () => 'Tab B'),
                h(SSTab, { value: 'c' }, () => 'Tab C'),
              ]),
              h(SSTabPanel, { value: 'a' }, () => 'Panel A'),
              h(SSTabPanel, { value: 'b' }, () => 'Panel B'),
              h(SSTabPanel, { value: 'c' }, () => 'Panel C'),
            ],
          ),
          h('output', model.value),
        ])
    },
  })

const mountTabs = (props?: Record<string, unknown>, initial?: string) =>
  mount(harness(props, initial), { attachTo: document.body })

describe('SSTabs', () => {
  test('renders tabs and shows only the selected panel', () => {
    const wrapper = mountTabs()
    expect(wrapper.findAll('[role="tab"]').map((t) => t.text())).toEqual([
      'Tab A',
      'Tab B',
      'Tab C',
    ])
    expect(wrapper.text()).toContain('Panel A')
    expect(wrapper.text()).not.toContain('Panel B')
    wrapper.unmount()
  })

  test('switches panel on click and updates the model', async () => {
    const wrapper = mountTabs()
    // Reka selects on mousedown, not click.
    await wrapper.findAll('[role="tab"]')[1]!.trigger('mousedown', { button: 0 })
    expect(wrapper.find('output').text()).toBe('b')
    expect(wrapper.text()).toContain('Panel B')
    expect(wrapper.text()).not.toContain('Panel A')
    wrapper.unmount()
  })

  test('external model changes update the visible tab', async () => {
    const wrapper = mount(SSTabs, {
      props: { modelValue: 'a' },
      slots: {
        default: () => [
          h(SSTabsList, null, () => [
            h(SSTab, { value: 'a' }, () => 'A'),
            h(SSTab, { value: 'b' }, () => 'B'),
          ]),
          h(SSTabPanel, { value: 'a' }, () => 'Panel A'),
          h(SSTabPanel, { value: 'b' }, () => 'Panel B'),
        ],
      },
    })
    await wrapper.setProps({ modelValue: 'b' })
    await flushPromises()
    expect(wrapper.text()).toContain('Panel B')
    expect(wrapper.findAll('[role="tab"]')[1]!.attributes('aria-selected')).toBe('true')
    wrapper.unmount()
  })

  test('arrow, Home and End keys move between tabs', async () => {
    const wrapper = mountTabs()
    await flushPromises()
    const tabs = () => wrapper.findAll('[role="tab"]')
    const press = async (from: number, key: string) => {
      ;(tabs()[from]!.element as HTMLElement).focus()
      await tabs()[from]!.trigger('keydown', { key })
      await flushPromises()
    }
    await press(0, 'ArrowRight')
    expect(document.activeElement).toBe(tabs()[1]!.element)
    await press(1, 'End')
    expect(document.activeElement).toBe(tabs()[2]!.element)
    await press(2, 'Home')
    expect(document.activeElement).toBe(tabs()[0]!.element)
    wrapper.unmount()
  })

  test('exposes tablist, tab and tabpanel roles with relationships', async () => {
    const wrapper = mountTabs()
    await flushPromises()
    const list = wrapper.find('[role="tablist"]')
    const tab = wrapper.find('[role="tab"]')
    const panel = wrapper.find('[role="tabpanel"]')
    expect(list.exists()).toBe(true)
    expect(tab.attributes('aria-controls')).toBe(panel.attributes('id'))
    expect(panel.attributes('aria-labelledby')).toBe(tab.attributes('id'))
    wrapper.unmount()
  })

  test('disabled tab cannot be selected', async () => {
    const wrapper = mount(
      () =>
        h(SSTabs, { modelValue: 'a' }, () => [
          h(SSTabsList, null, () => [
            h(SSTab, { value: 'a' }, () => 'A'),
            h(SSTab, { value: 'b', disabled: true }, () => 'B'),
          ]),
        ]),
      { attachTo: document.body },
    )
    await flushPromises()
    const disabled = wrapper.findAll('[role="tab"]')[1]!
    expect(disabled.attributes('disabled')).toBeDefined()
    await disabled.trigger('mousedown', { button: 0 })
    expect(wrapper.findAll('[role="tab"]')[0]!.attributes('aria-selected')).toBe('true')
    wrapper.unmount()
  })

  test.each(variants.flatMap((variant) => sizes.map((size) => ({ variant, size }))))(
    'maps $variant $size to daisyUI classes',
    ({ variant, size }) => {
      const wrapper = mountTabs({ variant, size })
      expect(wrapper.find('[role="tablist"]').classes().sort()).toEqual(
        ['tabs', `tabs-${variant}`, `tabs-${size}`].sort(),
      )
      expect(wrapper.find('[role="tab"]').classes()).toContain('tab')
      wrapper.unmount()
    },
  )

  test('falls class and attributes through to the root', () => {
    const wrapper = mount(SSTabs, {
      props: { modelValue: 'a' },
      attrs: { class: 'mt-2', 'data-x': '1' },
    })
    expect(wrapper.classes()).toContain('mt-2')
    expect(wrapper.attributes('data-x')).toBe('1')
  })

  test('exports option types', () => {
    type Props = InstanceType<typeof SSTabs>['$props']
    expectTypeOf<NonNullable<Props['variant']>>().toEqualTypeOf<SSTabsVariant>()
    expectTypeOf<NonNullable<Props['size']>>().toEqualTypeOf<SSTabsSize>()
  })
})
