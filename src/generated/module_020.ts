// Auto-generated module 020 for Inventory

export const TAG_020 = 'inventory-020'

export interface Record020 {
  id: number
  label: string
  weight: number
}

export function compute020(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify020(r: Record020): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
