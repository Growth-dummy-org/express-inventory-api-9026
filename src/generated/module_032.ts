// Auto-generated module 032 for Inventory

export const TAG_032 = 'inventory-032'

export interface Record032 {
  id: number
  label: string
  weight: number
}

export function compute032(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify032(r: Record032): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
