// Auto-generated module 010 for Inventory

export const TAG_010 = 'inventory-010'

export interface Record010 {
  id: number
  label: string
  weight: number
}

export function compute010(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify010(r: Record010): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
