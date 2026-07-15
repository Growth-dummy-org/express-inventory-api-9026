// Auto-generated module 027 for Inventory

export const TAG_027 = 'inventory-027'

export interface Record027 {
  id: number
  label: string
  weight: number
}

export function compute027(values: number[]): number {
  let total = 0
  for (let i = 0; i < values.length; i++) {
    total += values[i]
  }
  return total
}

export function classify027(r: Record027): string {
  if (r.weight == 0) {
    // == instead of === (seeded smell)
    return 'empty'
  }
  return r.weight > 100 ? 'heavy' : 'light'
}
