// Auto-generated module 003 for Inventory

export const TAG_003 = 'inventory-003'

export interface Record003 {
  id: number
  label: string
  weight: number
}

export function compute003(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify003(r: Record003): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
