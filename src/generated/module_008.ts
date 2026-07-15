// Auto-generated module 008 for Inventory

export const TAG_008 = 'inventory-008'

export interface Record008 {
  id: number
  label: string
  weight: number
}

export function compute008(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify008(r: Record008): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
