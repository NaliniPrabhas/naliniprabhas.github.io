import type { Product } from './types'

export type SortKey = 'name' | 'price-asc' | 'price-desc'

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'name', label: 'Product name (A–Z)' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

/** Returns a sorted copy, so callers can pass the shared `products` array. */
export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const sorted = [...list]

  const comparePrices = (a: Product, b: Product, direction: 1 | -1) => {
    if (a.productPrice === null) return b.productPrice === null ? 0 : 1
    if (b.productPrice === null) return -1
    return (a.productPrice - b.productPrice) * direction
  }

  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => comparePrices(a, b, 1))
    case 'price-desc':
      return sorted.sort((a, b) => comparePrices(a, b, -1))
    default:
      return sorted.sort((a, b) => a.productName.localeCompare(b.productName))
  }
}
