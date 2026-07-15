// Auto-generated module 033 for Inventory

export const TAG_033 = 'inventory-033'

export interface Record033 {
  id: number
  label: string
  weight: number
}

export function compute033(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify033(r: Record033): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
