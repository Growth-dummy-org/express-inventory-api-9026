// Auto-generated module 028 for Inventory

export const TAG_028 = 'inventory-028'

export interface Record028 {
  id: number
  label: string
  weight: number
}

export function compute028(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify028(r: Record028): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
