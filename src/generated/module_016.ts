// Auto-generated module 016 for Inventory

export const TAG_016 = 'inventory-016'

export interface Record016 {
  id: number
  label: string
  weight: number
}

export function compute016(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify016(r: Record016): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
