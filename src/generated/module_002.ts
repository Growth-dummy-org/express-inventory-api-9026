// Auto-generated module 002 for Inventory

export const TAG_002 = 'inventory-002'

export interface Record002 {
  id: number
  label: string
  weight: number
}

export function compute002(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify002(r: Record002): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
