/**
 * Slot props SSFormField hands to its control. Bind them with `v-bind` on any
 * control (SSInput, SSTextarea, a future Select) to wire label, hint and error.
 */
export interface SSFormFieldControlProps {
  id: string
  'aria-describedby': string | undefined
  'aria-invalid': 'true' | undefined
}
