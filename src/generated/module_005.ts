// Auto-generated module 005 for Inventory

export const TAG_005 = 'inventory-005'

export interface Record005 {
  id: number
  label: string
  weight: number
}

export function compute005(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify005(r: Record005): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
