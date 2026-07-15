// Auto-generated module 001 for Inventory

export const TAG_001 = 'inventory-001'

export interface Record001 {
  id: number
  label: string
  weight: number
}

export function compute001(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify001(r: Record001): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
