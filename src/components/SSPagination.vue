<script setup lang="ts">
import { computed, type Component } from 'vue'
import { paginationItems } from './paginationItems'
import type { SSPaginationSize } from './SSPagination.types'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const sizeClasses: Record<SSPaginationSize, string> = {
  xs: 'btn-xs',
  sm: 'btn-sm',
  md: 'btn-md',
  lg: 'btn-lg',
  xl: 'btn-xl',
}

const props = withDefaults(
  defineProps<{
    page: number
    totalPages: number
    /** Must return a scheme-validated URL: the component does not sanitise it. */
    pageHref: (page: number) => string
    /** Numbered items shown either side of the current page. */
    siblings?: number
    size?: SSPaginationSize
    label?: string
    /** Developer-controlled only: never bind user input here. */
    as?: string | Component
  }>(),
  { siblings: 1, label: 'Pagination', as: 'a' },
)

const total = computed(() => Math.max(1, Math.floor(props.totalPages) || 1))
const current = computed(() => Math.min(total.value, Math.max(1, Math.floor(props.page) || 1)))
const itemClass = computed(() => ['join-item btn', props.size && sizeClasses[props.size]])

function link(page: number, text: string, name: string) {
  const active = page === current.value
  return {
    page,
    text,
    bind: {
      href: props.pageHref(page),
      class: [...itemClass.value, active && 'btn-active'],
      'aria-label': name,
      'aria-current': active ? ('page' as const) : undefined,
    },
  }
}

// `bind` is absent for gaps and unavailable prev/next, which must not be links.
const items = computed(() => {
  const page = current.value
  const siblings = Math.max(0, Math.floor(props.siblings) || 0)
  const numbers = paginationItems(page, total.value, siblings).map((item) =>
    typeof item === 'number'
      ? { key: item, ...link(item, String(item), `Page ${item}`) }
      : { key: item, text: '…', bind: undefined, name: undefined },
  )
  const step = (key: string, target: number, text: string, name: string) =>
    target >= 1 && target <= total.value
      ? { key, ...link(target, text, name) }
      : { key, text, bind: undefined, name }

  return [
    step('previous', page - 1, '‹', 'Previous page'),
    ...numbers,
    step('next', page + 1, '›', 'Next page'),
  ]
})
</script>

<template>
  <nav :aria-label="label" class="max-w-full overflow-x-auto p-1">
    <ul class="join">
      <li v-for="item in items" :key="item.key">
        <template v-if="item.bind">
          <slot
            v-if="$slots.link"
            name="link"
            v-bind="item.bind"
            :page="item.page"
            :text="item.text"
          />
          <component :is="as" v-else v-bind="item.bind">{{ item.text }}</component>
        </template>
        <button
          v-else-if="item.name"
          type="button"
          disabled
          :class="itemClass"
          :aria-label="item.name"
        >
          {{ item.text }}
        </button>
        <span v-else :class="[...itemClass, 'btn-disabled']">{{ item.text }}</span>
      </li>
    </ul>
  </nav>
</template>
