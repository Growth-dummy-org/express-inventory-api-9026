// Auto-generated module 034 for Inventory

export const TAG_034 = 'inventory-034'

export interface Record034 {
  id: number
  label: string
  weight: number
}

export function compute034(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify034(r: Record034): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
