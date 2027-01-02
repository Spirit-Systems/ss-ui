import type { InjectionKey } from 'vue'
import type { SSTabsSize, SSTabsVariant } from './SSTabs.types'

export interface TabsContext {
  variant: () => SSTabsVariant | undefined
  size: () => SSTabsSize | undefined
}

export const tabsKey: InjectionKey<TabsContext> = Symbol('ss-tabs')
