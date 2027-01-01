import { mount } from '@vue/test-utils'
import { describe, expect, expectTypeOf, test } from 'vite-plus/test'
import { SSLoading, type SSLoadingSize, type SSLoadingType } from '../index'

describe('SSLoading', () => {
  test('defaults to a labelled spinner', () => {
    const wrapper = mount(SSLoading)
    expect(wrapper.classes().sort()).toEqual(['loading', 'loading-spinner'])
    expect(wrapper.attributes('role')).toBe('status')
    expect(wrapper.attributes('aria-label')).toBe('Loading')
  })

  test.each(
    (['spinner', 'dots', 'ring', 'ball', 'bars', 'infinity'] as SSLoadingType[]).flatMap((type) =>
      (['xs', 'sm', 'md', 'lg', 'xl'] as SSLoadingSize[]).map((size) => ({ type, size })),
    ),
  )('maps $type $size to classes', ({ type, size }) => {
    expect(mount(SSLoading, { props: { type, size } }).classes().sort()).toEqual(
      ['loading', `loading-${type}`, `loading-${size}`].sort(),
    )
  })

  test('label and attributes can be overridden', () => {
    const wrapper = mount(SSLoading, {
      attrs: { 'aria-label': 'Saving', class: 'mx-2', 'data-x': '1' },
    })
    expect(wrapper.attributes('aria-label')).toBe('Saving')
    expect(wrapper.classes()).toContain('mx-2')
    expect(wrapper.attributes('data-x')).toBe('1')
  })

  test('exports option types', () => {
    type Props = InstanceType<typeof SSLoading>['$props']
    expectTypeOf<NonNullable<Props['type']>>().toEqualTypeOf<SSLoadingType>()
    expectTypeOf<NonNullable<Props['size']>>().toEqualTypeOf<SSLoadingSize>()
  })
})
