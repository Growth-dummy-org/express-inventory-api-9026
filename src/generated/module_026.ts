// Auto-generated module 026 for Inventory

export const TAG_026 = 'inventory-026'

export interface Record026 {
  id: number
  label: string
  weight: number
}

export function compute026(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify026(r: Record026): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
