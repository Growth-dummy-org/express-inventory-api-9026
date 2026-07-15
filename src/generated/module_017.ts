// Auto-generated module 017 for Inventory

export const TAG_017 = 'inventory-017'

export interface Record017 {
  id: number
  label: string
  weight: number
}

export function compute017(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify017(r: Record017): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
