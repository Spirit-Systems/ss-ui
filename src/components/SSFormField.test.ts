import { mount } from '@vue/test-utils'
import { h } from 'vue'
import { describe, expect, test } from 'vite-plus/test'
import { SSFormField, SSInput } from '../index'

function mountField(props: Record<string, unknown>) {
  return mount(SSFormField, {
    props,
    slots: { default: (field: Record<string, unknown>) => h(SSInput, field) },
  })
}

function describedText(wrapper: ReturnType<typeof mountField>) {
  const input = wrapper.get('input').element
  const ids = (input.getAttribute('aria-describedby') ?? '').split(' ').filter(Boolean)
  return ids.map((id) => wrapper.element.querySelector(`[id="${id}"]`)?.textContent)
}

describe('SSFormField', () => {
  test('associates the label with the control', () => {
    const wrapper = mountField({ label: 'Email' })
    const label = wrapper.get('label')
    expect(label.text()).toBe('Email')
    expect(label.attributes('for')).toBe(wrapper.get('input').attributes('id'))
  })

  test('omits label, hint and error when unset', () => {
    const wrapper = mountField({})
    expect(wrapper.find('label').exists()).toBe(false)
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(wrapper.get('input').attributes('aria-describedby')).toBeUndefined()
    expect(wrapper.get('input').attributes('aria-invalid')).toBeUndefined()
  })

  test('links the hint to the control', () => {
    const wrapper = mountField({ hint: 'Use your work address' })
    expect(wrapper.text()).toContain('Use your work address')
    expect(describedText(wrapper)).toEqual(['Use your work address'])
  })

  test('announces the error, marks the control invalid and links it', () => {
    const wrapper = mountField({ error: 'Required' })
    expect(wrapper.get('[role="alert"]').text()).toBe('Required')
    expect(wrapper.get('input').attributes('aria-invalid')).toBe('true')
    expect(describedText(wrapper)).toEqual(['Required'])
  })

  test('shows hint and error together, both linked', () => {
    const wrapper = mountField({ hint: 'Hint', error: 'Bad' })
    expect(describedText(wrapper)).toEqual(['Hint', 'Bad'])
  })

  test('gives each field distinct control IDs', () => {
    const field = (label: string) =>
      h(SSFormField, { label }, { default: (f: Record<string, unknown>) => h(SSInput, f) })
    const wrapper = mount({ render: () => h('div', [field('A'), field('B')]) })
    const [a, b] = wrapper.findAll('input')
    expect(a!.attributes('id')).not.toBe(b!.attributes('id'))
  })
})
