import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vite-plus/test'
import { SSSkeleton } from '../index'

describe('SSSkeleton', () => {
  test('is a decorative skeleton', () => {
    const wrapper = mount(SSSkeleton)
    expect(wrapper.classes()).toEqual(['skeleton'])
    expect(wrapper.attributes('aria-hidden')).toBe('true')
  })

  test('falls class and attributes through to the root', () => {
    const wrapper = mount(SSSkeleton, { attrs: { class: 'h-8 w-32', 'data-x': '1' } })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['skeleton', 'h-8', 'w-32']))
    expect(wrapper.attributes('data-x')).toBe('1')
  })
})
