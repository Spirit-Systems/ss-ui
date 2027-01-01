import { mount } from '@vue/test-utils'
import { beforeAll, describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { nextTick } from 'vue'
import { SSModal, type SSModalPlacement } from '../index'

// jsdom has no modal dialog support; emulate the parts of the platform we rely on.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    if (!this.hasAttribute('open')) return
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
})

describe('SSModal', () => {
  test('renders a closed native dialog with title and body slots', () => {
    const wrapper = mount(SSModal, { slots: { title: 'Hello', default: 'Body' } })
    const dialog = wrapper.find('dialog')
    expect(dialog.classes()).toContain('modal')
    expect(dialog.attributes('open')).toBeUndefined()
    expect(wrapper.find('.modal-box h3').text()).toBe('Hello')
    expect(dialog.attributes('aria-labelledby')).toBe(wrapper.find('h3').attributes('id'))
    expect(wrapper.text()).toContain('Body')
  })

  test('opens and closes from modelValue', async () => {
    const wrapper = mount(SSModal, { props: { modelValue: false } })
    await wrapper.setProps({ modelValue: true })
    expect(wrapper.find('dialog').attributes('open')).toBeDefined()
    await wrapper.setProps({ modelValue: false })
    expect(wrapper.find('dialog').attributes('open')).toBeUndefined()
  })

  test('opens on mount when modelValue is true', () => {
    const wrapper = mount(SSModal, { props: { modelValue: true } })
    expect(wrapper.find('dialog').attributes('open')).toBeDefined()
  })

  test('emits update:modelValue and close when closed natively (Escape)', async () => {
    const wrapper = mount(SSModal, { props: { modelValue: true } })
    wrapper.find('dialog').element.dispatchEvent(new Event('close'))
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([false])
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  test('exposed open and close drive the dialog', async () => {
    const wrapper = mount(SSModal)
    wrapper.vm.open()
    expect(wrapper.find('dialog').attributes('open')).toBeDefined()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([true])
    wrapper.vm.close()
    expect(wrapper.find('dialog').attributes('open')).toBeUndefined()
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  test('backdrop click closes by default and can be disabled', async () => {
    const wrapper = mount(SSModal, { props: { modelValue: true } })
    await wrapper.find('.modal-box').trigger('click')
    expect(wrapper.find('dialog').attributes('open')).toBeDefined()
    await wrapper.find('dialog').trigger('mousedown')
    await wrapper.find('dialog').trigger('click')
    expect(wrapper.find('dialog').attributes('open')).toBeUndefined()

    const locked = mount(SSModal, { props: { modelValue: true, closeOnBackdrop: false } })
    await locked.find('dialog').trigger('mousedown')
    await locked.find('dialog').trigger('click')
    expect(locked.find('dialog').attributes('open')).toBeDefined()
  })

  test('a drag from the box to the backdrop does not close', async () => {
    const wrapper = mount(SSModal, { props: { modelValue: true } })
    await wrapper.find('.modal-box').trigger('mousedown')
    await wrapper.find('dialog').trigger('click')
    expect(wrapper.find('dialog').attributes('open')).toBeDefined()
  })

  test('renders the actions slot', () => {
    const wrapper = mount(SSModal, { slots: { actions: '<button>OK</button>' } })
    expect(wrapper.find('.modal-action button').text()).toBe('OK')
  })

  test('maps placement and falls class and attributes through', () => {
    const wrapper = mount(SSModal, {
      props: { placement: 'bottom' },
      attrs: { class: 'extra', 'data-x': '1' },
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['modal', 'modal-bottom', 'extra']))
    expect(wrapper.attributes('data-x')).toBe('1')
  })

  test('exports option types', () => {
    type Props = InstanceType<typeof SSModal>['$props']
    expectTypeOf<NonNullable<Props['placement']>>().toEqualTypeOf<SSModalPlacement>()
  })
})
