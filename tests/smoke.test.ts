import { mount } from '@vue/test-utils'
import { expect, test } from 'vite-plus/test'
import Hello from './fixtures/Hello.vue'

test('mounts an SFC with Vue Test Utils', () => {
  const wrapper = mount(Hello, { props: { label: 'Hi' } })
  expect(wrapper.text()).toBe('Hi')
})
