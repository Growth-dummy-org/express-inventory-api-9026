// Auto-generated module 012 for Inventory

export const TAG_012 = 'inventory-012'

export interface Record012 {
  id: number
  label: string
  weight: number
}

export function compute012(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify012(r: Record012): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
