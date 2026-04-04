import { products } from '../data/products'

export function getProductById(id) {
  return products.find((p) => p.id === id) ?? null
}

export function getProductsByIds(ids) {
  const map = new Map(products.map((p) => [p.id, p]))
  return ids.map((id) => map.get(id)).filter(Boolean)
}

export function matchesQuery(product, query) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const hay = `${product.title} ${product.brand} ${product.tags?.join(' ')}`.toLowerCase()
  return hay.includes(q)
}

