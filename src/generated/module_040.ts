// Auto-generated module 040 for Inventory

export const TAG_040 = 'inventory-040'

export interface Record040 {
  id: number
  label: string
  weight: number
}

export function compute040(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify040(r: Record040): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
