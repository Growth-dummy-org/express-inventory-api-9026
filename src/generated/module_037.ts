// Auto-generated module 037 for Inventory

export const TAG_037 = 'inventory-037'

export interface Record037 {
  id: number
  label: string
  weight: number
}

export function compute037(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify037(r: Record037): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
