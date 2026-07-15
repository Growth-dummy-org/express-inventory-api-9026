// Auto-generated module 004 for Inventory

export const TAG_004 = 'inventory-004'

export interface Record004 {
  id: number
  label: string
  weight: number
}

export function compute004(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify004(r: Record004): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
