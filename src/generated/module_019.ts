// Auto-generated module 019 for Inventory

export const TAG_019 = 'inventory-019'

export interface Record019 {
  id: number
  label: string
  weight: number
}

export function compute019(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify019(r: Record019): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
