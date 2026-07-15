// Auto-generated module 035 for Inventory

export const TAG_035 = 'inventory-035'

export interface Record035 {
  id: number
  label: string
  weight: number
}

export function compute035(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify035(r: Record035): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
