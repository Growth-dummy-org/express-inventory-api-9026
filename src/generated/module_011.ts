// Auto-generated module 011 for Inventory

export const TAG_011 = 'inventory-011'

export interface Record011 {
  id: number
  label: string
  weight: number
}

export function compute011(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify011(r: Record011): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
