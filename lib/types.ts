export type Stock = 'in' | 'low' | 'order' | 'out'
export type Badge = 'hit' | 'new' | 'sale' | 'rx' | 'eco' | 'gift'

export type VariantOption = {
  id: string
  label: string
  delta?: number
  stock?: Stock
  image?: string
  hint?: string
}

export type VariantGroup = {
  id: string
  name: string
  display: 'buttons' | 'cards' | 'select'
  options: VariantOption[]
}

export type Spec = { label: string; value: string }

export type Product = {
  id: string
  slug: string
  name: string
  brand: string
  category: string
  sub: string
  sku: string
  code: string
  images: string[]
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  stock: Stock
  badges: Badge[]
  specs: Spec[]
  attrs: Record<string, string>
  description: string[]
  variants?: VariantGroup[]
  video?: boolean
  popularity: number
  addedAt: string
}

export type SubCategory = { slug: string; name: string; image: string; links: string[] }
export type Category = {
  slug: string
  name: string
  short: string
  icon: string
  image: string
  tone: 'mint' | 'lilac' | 'navy' | 'grey'
  subs: SubCategory[]
  seo: string
}

export type Brand = {
  slug: string
  name: string
  country: string
  founded: number
  tagline: string
  about: string
  focus: string
}

export type Promotion = {
  slug: string
  title: string
  subtitle: string
  image: string
  tone: 'mint' | 'lilac' | 'navy'
  until: string
  discount: string
  conditions: string[]
  productFilter: { category?: string; brand?: string; badge?: Badge }
}

export type Post = {
  slug: string
  title: string
  excerpt: string
  image: string
  category: string
  date: string
  readMin: number
  author: string
  body: { h?: string; p: string }[]
  related: string[]
}

export type Review = {
  id: string
  author: string
  city: string
  rating: number
  date: string
  text: string
  pros?: string
  cons?: string
  photos?: string[]
  helpful: number
  verified: boolean
}

export type CartLine = {
  key: string
  productId: string
  options: Record<string, string>
  qty: number
}

export type OrderStatus = 'new' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
export type Order = {
  id: string
  date: string
  status: OrderStatus
  total: number
  delivery: string
  payment: string
  address: string
  ttn?: string
  lines: { productId: string; qty: number; price: number; options?: Record<string, string> }[]
  timeline: { label: string; date?: string; done: boolean }[]
}
