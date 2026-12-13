import type { Stock } from './types'

export const uah = (v: number) => `${new Intl.NumberFormat('uk-UA').format(Math.round(v))} ₴`
export const date = (iso: string) => new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso))
export const shortDate = (iso: string) => new Intl.DateTimeFormat('uk-UA', { day: '2-digit', month: '2-digit' }).format(new Date(iso))

export const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return one
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few
  return many
}
export const goods = (n: number) => `${n} ${plural(n, 'товар', 'товари', 'товарів')}`
export const reviewsWord = (n: number) => `${n} ${plural(n, 'відгук', 'відгуки', 'відгуків')}`

export const stockMeta: Record<Stock, { label: string; tone: string; dot: string }> = {
  in: { label: 'В наявності', tone: 'text-primary', dot: 'bg-mint' },
  low: { label: 'Закінчується', tone: 'text-lilac', dot: 'bg-lilac' },
  order: { label: 'Під замовлення · 2–3 дні', tone: 'text-muted-foreground', dot: 'bg-muted-foreground' },
  out: { label: 'Немає в наявності', tone: 'text-muted-foreground', dot: 'bg-border' },
}
