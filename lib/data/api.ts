/**
 * Data access layer. Every UI component reads catalog data through these
 * functions, so swapping the demo arrays for real backend calls only touches this file.
 */
import { brands, categories } from './catalog'
import { posts, promotions } from './content'
import { products } from './products'
import type { Badge, Product, Stock } from '@/lib/types'

export const getProducts = () => products
export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const getProductById = (id: string) => products.find((p) => p.id === id)
export const getCategories = () => categories
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)
export const getSub = (cat: string, sub: string) => getCategory(cat)?.subs.find((s) => s.slug === sub)
export const getBrands = () => brands
export const getBrand = (slug: string) => brands.find((b) => b.slug === slug)
export const getPromotions = () => promotions
export const getPromotion = (slug: string) => promotions.find((p) => p.slug === slug)
export const getPosts = () => posts
export const getPost = (slug: string) => posts.find((p) => p.slug === slug)

export const byCategory = (cat: string, sub?: string) => products.filter((p) => p.category === cat && (!sub || p.sub === sub))
export const byBrand = (brand: string) => products.filter((p) => p.brand === brand)
export const byBadge = (b: Badge) => products.filter((p) => p.badges.includes(b))
export const bySlugs = (slugs: string[]) => slugs.map(getProduct).filter(Boolean) as Product[]

export const bestsellers = () => [...products].filter((p) => p.stock !== 'out').sort((a, b) => b.popularity - a.popularity).slice(0, 12)
export const newArrivals = () => [...products].sort((a, b) => b.addedAt.localeCompare(a.addedAt)).slice(0, 12)
export const onSale = () => products.filter((p) => p.oldPrice)

export const similar = (p: Product, limit = 8) =>
  products.filter((x) => x.id !== p.id && x.sub === p.sub).concat(products.filter((x) => x.id !== p.id && x.category === p.category && x.sub !== p.sub)).slice(0, limit)

export const companions = (p: Product, limit = 8) => {
  const map: Record<string, string[]> = {
    medtekhnika: ['vitaminy', 'gigiena'],
    vitaminy: ['vitaminy', 'liky'],
    dermokosmetyka: ['dermokosmetyka', 'gigiena'],
    liky: ['liky', 'vitaminy'],
    'mama-i-dytyna': ['mama-i-dytyna', 'medtekhnika'],
    gigiena: ['gigiena', 'dermokosmetyka'],
  }
  const cats = map[p.category] ?? []
  return products.filter((x) => x.id !== p.id && x.sub !== p.sub && cats.includes(x.category)).slice(0, limit)
}

export const discount = (p: { price: number; oldPrice?: number }) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0)

export function resolveVariant(p: Product, options: Record<string, string>) {
  let price = p.price
  let stock: Stock = p.stock
  let image = p.images[0]
  const labels: string[] = []
  for (const g of p.variants ?? []) {
    const o = g.options.find((x) => x.id === options[g.id]) ?? g.options[0]
    if (!o) continue
    price += o.delta ?? 0
    if (o.stock) stock = o.stock
    if (o.image) image = o.image
    labels.push(o.label)
  }
  const ratio = p.oldPrice ? p.oldPrice / p.price : 0
  const oldPrice = ratio ? Math.round((price * ratio) / 10) * 10 - 1 : undefined
  return { price, oldPrice: p.oldPrice && price === p.price ? p.oldPrice : oldPrice, stock, image, labels }
}

export const defaultOptions = (p: Product) =>
  Object.fromEntries((p.variants ?? []).map((g) => [g.id, (g.options.find((o) => o.stock !== 'out') ?? g.options[0]).id]))

const norm = (s: string) => s.toLowerCase().replace(/[’'ʼ]/g, '').replace(/ё/g, 'е').trim()
const translit: Record<string, string> = { vitamin: 'вітамін', omega: 'омега', d3: 'd3', spf: 'spf', tonometr: 'тонометр', magnii: 'магній' }

export function search(q: string) {
  const query = norm(q)
  if (!query) return { products: [] as Product[], categories: [], brands: [] }
  const terms = query.split(/\s+/).map((t) => translit[t] ?? t).map((t) => t.replace(/д3/g, 'd3').replace(/^вітамін$/, 'вітамін'))
  const hay = (p: Product) => {
    const b = getBrand(p.brand)?.name ?? ''
    const c = getCategory(p.category)
    const s = c?.subs.find((x) => x.slug === p.sub)?.name ?? ''
    return norm(`${p.name} ${b} ${c?.name} ${s} ${Object.values(p.attrs).join(' ')} ${p.code} ${p.sku}`).replace(/д3/g, 'd3')
  }
  const fuzzy = (h: string, t: string) => h.includes(t) || (t.length > 4 && h.includes(t.slice(0, -1))) || (t.length > 5 && h.includes(t.slice(0, -2)))
  const found = products.filter((p) => terms.every((t) => fuzzy(hay(p), t))).sort((a, b) => b.popularity - a.popularity)
  const cats = categories.flatMap((c) => [
    ...(norm(c.name).includes(query) ? [{ href: `/catalog/${c.slug}`, name: c.name, parent: 'Категорія' }] : []),
    ...c.subs.filter((s) => terms.some((t) => fuzzy(norm(s.name), t))).map((s) => ({ href: `/catalog/${c.slug}/${s.slug}`, name: s.name, parent: c.name })),
  ])
  const brs = brands.filter((b) => terms.some((t) => norm(b.name).includes(t)))
  return { products: found, categories: cats.slice(0, 5), brands: brs }
}

export const facetKeys = ['Форма випуску', 'Вік', 'Тип', 'Тип шкіри', 'Склад', 'Рецепт', 'Гарантія']
