'use client'

import { useStore } from '@/lib/store'
import { getProductById, getProducts } from '@/lib/data/api'
import { ProductRail } from '@/components/product/collections'

export function PersonalRail({ title = 'Рекомендуємо саме вам' }: { title?: string }) {
  const recent = useStore('recent')
  const fav = useStore('fav')
  const seen = [...recent, ...fav].map(getProductById).filter(Boolean)
  const cats = new Set(seen.map((p) => p!.category))
  const exclude = new Set([...recent, ...fav])
  const all = getProducts()
  const items = (cats.size ? all.filter((p) => cats.has(p.category) && !exclude.has(p.id)) : [...all].sort((a, b) => b.rating - a.rating)).filter((p) => p.stock !== 'out').slice(0, 12)
  return <ProductRail products={items} title={title} kicker={cats.size ? 'На основі ваших переглядів' : 'Найвищі оцінки'} />
}
