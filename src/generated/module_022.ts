// Auto-generated module 022 for Inventory

export const TAG_022 = 'inventory-022'

export interface Record022 {
  id: number
  label: string
  weight: number
}

export function compute022(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify022(r: Record022): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
