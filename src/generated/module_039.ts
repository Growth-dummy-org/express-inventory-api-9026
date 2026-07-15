// Auto-generated module 039 for Inventory

export const TAG_039 = 'inventory-039'

export interface Record039 {
  id: number
  label: string
  weight: number
}

export function compute039(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify039(r: Record039): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
