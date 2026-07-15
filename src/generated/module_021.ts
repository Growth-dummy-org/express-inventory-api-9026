// Auto-generated module 021 for Inventory

export const TAG_021 = 'inventory-021'

export interface Record021 {
  id: number
  label: string
  weight: number
}

export function compute021(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify021(r: Record021): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
