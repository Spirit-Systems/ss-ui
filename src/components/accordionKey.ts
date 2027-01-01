import type { InjectionKey } from 'vue'
import type { SSAccordionIndicator } from './SSAccordion.types'

export interface AccordionContext {
  name: () => string | undefined
  indicator: () => SSAccordionIndicator | undefined
}

export const accordionKey: InjectionKey<AccordionContext> = Symbol('ss-accordion')
