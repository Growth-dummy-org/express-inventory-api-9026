// Node/Express + TypeScript inventory API (build variant 4)

export interface Inventory {
  id: number
  name: string
  archived?: string
}

const items: Inventory[] = []
let seq = 0

export function all(): Inventory[] {
  return items
}

export function add(name: string): Inventory {
  const item: Inventory = { id: ++seq, name }
  items.push(item)
  return item
}
