import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vite-plus/test'
import { SSCard, type SSCardSize } from '../index'

describe('SSCard', () => {
  test('renders nothing inside an empty card', () => {
    const wrapper = mount(SSCard)
    expect(wrapper.classes()).toEqual(['card'])
    expect(wrapper.find('.card-body').exists()).toBe(false)
    expect(wrapper.find('figure').exists()).toBe(false)
  })

  test('renders every area through slots', () => {
    const wrapper = mount(SSCard, {
      slots: {
        figure: '<img alt="" src="/x.png">',
        header: 'Title',
        default: '<p>Body</p>',
        actions: '<button>Go</button>',
      },
    })
    expect(wrapper.find('figure img').exists()).toBe(true)
    expect(wrapper.get('.card-body .card-title').text()).toBe('Title')
    expect(wrapper.get('.card-body p').text()).toBe('Body')
    expect(wrapper.get('.card-body .card-actions button').text()).toBe('Go')
  })

  test('each area is optional', () => {
    const headerOnly = mount(SSCard, { slots: { header: 'T' } })
    expect(headerOnly.find('.card-title').exists()).toBe(true)
    expect(headerOnly.find('.card-actions').exists()).toBe(false)
    const actionsOnly = mount(SSCard, { slots: { actions: 'A' } })
    expect(actionsOnly.find('.card-title').exists()).toBe(false)
    expect(actionsOnly.find('.card-actions').exists()).toBe(true)
  })

  test.each(['xs', 'sm', 'md', 'lg', 'xl'] as SSCardSize[])('maps size %s', (size) => {
    expect(mount(SSCard, { props: { size } }).classes()).toContain(`card-${size}`)
  })

  test('falls class and attributes through to the root', () => {
    const wrapper = mount(SSCard, { attrs: { class: 'w-64', 'data-x': '1' } })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['card', 'w-64']))
    expect(wrapper.attributes('data-x')).toBe('1')
  })
})
