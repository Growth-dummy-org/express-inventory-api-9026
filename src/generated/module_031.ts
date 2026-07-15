// Auto-generated module 031 for Inventory

export const TAG_031 = 'inventory-031'

export interface Record031 {
  id: number
  label: string
  weight: number
}

export function compute031(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify031(r: Record031): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
