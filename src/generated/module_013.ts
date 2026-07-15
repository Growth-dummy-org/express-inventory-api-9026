// Auto-generated module 013 for Inventory

export const TAG_013 = 'inventory-013'

export interface Record013 {
  id: number
  label: string
  weight: number
}

export function compute013(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify013(r: Record013): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
