// Auto-generated module 009 for Inventory

export const TAG_009 = 'inventory-009'

export interface Record009 {
  id: number
  label: string
  weight: number
}

export function compute009(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify009(r: Record009): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
