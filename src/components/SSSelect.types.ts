export type SSSelectVariant =
  | 'neutral'
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'

export type SSSelectSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export interface SSSelectOption {
  label: string
  /** Must not be `''`: Reka reserves it for "nothing selected" and throws. */
  value: string | number
  disabled?: boolean
}
