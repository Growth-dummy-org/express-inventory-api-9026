// Auto-generated module 036 for Inventory

export const TAG_036 = 'inventory-036'

export interface Record036 {
  id: number
  label: string
  weight: number
}

export function compute036(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify036(r: Record036): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
