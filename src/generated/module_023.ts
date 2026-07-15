// Auto-generated module 023 for Inventory

export const TAG_023 = 'inventory-023'

export interface Record023 {
  id: number
  label: string
  weight: number
}

export function compute023(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify023(r: Record023): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
