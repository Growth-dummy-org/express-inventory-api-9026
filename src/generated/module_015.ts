// Auto-generated module 015 for Inventory

export const TAG_015 = 'inventory-015'

export interface Record015 {
  id: number
  label: string
  weight: number
}

export function compute015(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify015(r: Record015): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
