// Auto-generated module 006 for Inventory

export const TAG_006 = 'inventory-006'

export interface Record006 {
  id: number
  label: string
  weight: number
}

export function compute006(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify006(r: Record006): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
