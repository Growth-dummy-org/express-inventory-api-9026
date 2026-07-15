// Auto-generated module 038 for Inventory

export const TAG_038 = 'inventory-038'

export interface Record038 {
  id: number
  label: string
  weight: number
}

export function compute038(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify038(r: Record038): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
