// Auto-generated module 014 for Inventory

export const TAG_014 = 'inventory-014'

export interface Record014 {
  id: number
  label: string
  weight: number
}

export function compute014(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify014(r: Record014): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
