import { shallowRef } from 'vue'
import type { SSToastOptions } from './SSToast.types'

export interface Toast extends SSToastOptions {
  id: number
  message: string
  duration: number
}

const MAX_TOASTS = 5
const DEFAULT_DURATION = 5000
// setTimeout overflows above this and fires at once.
const MAX_DURATION = 2 ** 31 - 1

export const toasts = shallowRef<Toast[]>([])
let nextId = 0

/**
 * Shows a toast in `SSToastRegion` and returns its id. Past five, the oldest non-error is dropped first.
 * Does nothing on the server, where module state is shared between requests.
 */
export function ssToast(message: string, options: SSToastOptions = {}): number {
  const id = ++nextId
  if (typeof window === 'undefined') return id
  const duration = Math.min(options.duration ?? DEFAULT_DURATION, MAX_DURATION)
  const kept = [...toasts.value]
  if (kept.length >= MAX_TOASTS) {
    const oldestNonError = kept.findIndex((toast) => toast.variant !== 'error')
    kept.splice(Math.max(oldestNonError, 0), 1)
  }
  toasts.value = [...kept, { ...options, id, message, duration }]
  return id
}

export function ssDismissToast(id: number): void {
  toasts.value = toasts.value.filter((toast) => toast.id !== id)
}
