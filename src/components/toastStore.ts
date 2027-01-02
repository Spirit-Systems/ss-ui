import { shallowRef } from 'vue'
import type { SSToastOptions } from './SSToast.types'

export interface Toast extends SSToastOptions {
  id: number
  message: string
  duration: number
}

const MAX_TOASTS = 5
const DEFAULT_DURATION = 5000

export const toasts = shallowRef<Toast[]>([])
let nextId = 0

/**
 * Shows a toast in `SSToastRegion` and returns its id. Only the newest five are kept.
 * Does nothing on the server, where module state is shared between requests.
 */
export function ssToast(message: string, options: SSToastOptions = {}): number {
  const id = ++nextId
  if (typeof window === 'undefined') return id
  const toast = { ...options, id, message, duration: options.duration ?? DEFAULT_DURATION }
  toasts.value = [...toasts.value, toast].slice(-MAX_TOASTS)
  return id
}

export function ssDismissToast(id: number): void {
  toasts.value = toasts.value.filter((toast) => toast.id !== id)
}
