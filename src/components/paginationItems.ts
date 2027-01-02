export type PaginationItem = number | 'start-gap' | 'end-gap'

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i)

/** The item count stays constant across pages so the control does not shift under the pointer. */
export function paginationItems(page: number, total: number, siblings: number): PaginationItem[] {
  if (total <= siblings * 2 + 5) return range(1, total)
  const edge = siblings * 2 + 3
  if (page <= siblings + 3) return [...range(1, edge), 'end-gap', total]
  if (page >= total - siblings - 2) return [1, 'start-gap', ...range(total - edge + 1, total)]
  return [1, 'start-gap', ...range(page - siblings, page + siblings), 'end-gap', total]
}
