import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vite-plus/test'
import { defineComponent, h } from 'vue'
import SSPagination from './SSPagination.vue'

const pageHref = (page: number) => `/items?page=${page}`

const render = (props: Record<string, unknown> = {}) =>
  mount(SSPagination, { props: { page: 1, totalPages: 10, pageHref, ...props } })

const texts = (wrapper: ReturnType<typeof render>) => wrapper.findAll('li').map((li) => li.text())

describe('SSPagination', () => {
  test.each([
    [1, 1, ['‹', '1', '›']],
    [4, 7, ['‹', '1', '2', '3', '4', '5', '6', '7', '›']],
    [1, 10, ['‹', '1', '2', '3', '4', '5', '…', '10', '›']],
    [4, 10, ['‹', '1', '2', '3', '4', '5', '…', '10', '›']],
    [5, 10, ['‹', '1', '…', '4', '5', '6', '…', '10', '›']],
    [7, 10, ['‹', '1', '…', '6', '7', '8', '9', '10', '›']],
    [10, 10, ['‹', '1', '…', '6', '7', '8', '9', '10', '›']],
  ])('page %i of %i shows the expected items', (page, totalPages, expected) => {
    expect(texts(render({ page, totalPages }))).toEqual(expected)
  })

  test('widens the window with siblings', () => {
    expect(texts(render({ page: 10, totalPages: 20, siblings: 2 }))).toEqual([
      '‹',
      '1',
      '…',
      '8',
      '9',
      '10',
      '11',
      '12',
      '…',
      '20',
      '›',
    ])
  })

  test('links every item to its page and marks the current one', () => {
    const wrapper = render({ page: 2, totalPages: 3 })
    expect(wrapper.findAll('a').map((a) => a.attributes('href'))).toEqual(
      [1, 1, 2, 3, 3].map(pageHref),
    )
    const current = wrapper.findAll('[aria-current="page"]')
    expect(current).toHaveLength(1)
    expect(current[0]!.text()).toBe('2')
    expect(current[0]!.classes()).toContain('btn-active')
  })

  test.each([
    [1, 'Previous page', 'Next page'],
    [3, 'Next page', 'Previous page'],
  ])('on page %i of 3 disables %s only', (page, disabled, enabled) => {
    const wrapper = render({ page, totalPages: 3 })
    const control = wrapper.get(`[aria-label="${disabled}"]`)
    expect(control.element.tagName).toBe('BUTTON')
    expect(control.attributes('disabled')).toBeDefined()
    expect(control.attributes('href')).toBeUndefined()
    expect(wrapper.get(`[aria-label="${enabled}"]`).element.tagName).toBe('A')
  })

  test.each([
    [0, 1],
    [99, 3],
  ])('clamps page %i to %i', (page, expected) => {
    expect(render({ page, totalPages: 3 }).get('[aria-current]').text()).toBe(String(expected))
  })

  test('is a labelled navigation landmark that takes class and attrs', () => {
    const wrapper = mount(SSPagination, {
      props: { page: 1, totalPages: 2, pageHref },
      attrs: { class: 'mt-4', 'data-testid': 'p' },
    })
    expect(wrapper.element.tagName).toBe('NAV')
    expect(wrapper.attributes('aria-label')).toBe('Pagination')
    // Scrolls rather than overflowing a narrow page; the padding keeps focus rings unclipped.
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['mt-4', 'overflow-x-auto', 'p-1']))
    expect(wrapper.attributes('data-testid')).toBe('p')
    expect(render({ label: 'Results' }).attributes('aria-label')).toBe('Results')
  })

  test.each(['xs', 'sm', 'md', 'lg', 'xl'] as const)('applies size %s to every item', (size) => {
    for (const item of render({ size }).findAll('li > *')) {
      expect(item.classes()).toContain(`btn-${size}`)
    }
  })

  test('renders a custom link component with the page target', () => {
    const Link = defineComponent({
      props: { href: { type: String, required: true } },
      setup:
        (props, { slots }) =>
        () =>
          h('a', { 'data-link': props.href }, slots.default?.()),
    })
    const wrapper = render({ totalPages: 2, as: Link })
    expect(wrapper.findAllComponents(Link).map((c) => c.props('href'))).toEqual(
      [1, 2, 2].map(pageHref),
    )
  })

  test('lets the link slot replace the item element', () => {
    const wrapper = mount(SSPagination, {
      props: { page: 1, totalPages: 2, pageHref },
      slots: {
        link: `<template #link="{ page, text, ...props }"><a v-bind="props" :data-page="page">{{ text }}</a></template>`,
      },
    })
    const next = wrapper.get('[aria-label="Next page"]')
    expect(next.attributes('data-page')).toBe('2')
    expect(next.attributes('href')).toBe(pageHref(2))
    expect(next.classes()).toContain('join-item')
    expect(next.text()).toBe('›')
  })
})
