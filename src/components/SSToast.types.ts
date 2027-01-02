import type { SSAlertVariant } from './SSAlert.types'

export type SSToastVariant = SSAlertVariant

export interface SSToastOptions {
  variant?: SSToastVariant
  /** Milliseconds before auto-dismiss; `0` keeps the toast until dismissed. */
  duration?: number
}
