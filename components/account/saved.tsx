'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { GitCompareArrows, Heart, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { actions, useStore } from '@/lib/store'
import { defaultOptions, getCategory, getProductById } from '@/lib/data/api'
import type { Product } from '@/lib/types'
import { Btn, btn, Chip, Empty, Price, Stars, Switch } from '@/components/kit'
import { ProductGrid, RecentRail } from '@/components/product/collections'

const resolve = (ids: string[]) => ids.map(getProductById).filter(Boolean) as Product[]

export function Favorites() {
  const list = resolve(useStore('fav'))
  if (!list.length)
    return <Empty icon={<Heart />} title="Список обраного порожній" text="Натискайте сердечко на картці товару, щоб зберегти його тут." action={<Link href="/catalog" className={btn('primary', 'lg')}>До каталогу</Link>} />
  const inStock = list.filter((p) => p.stock !== 'out')
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm text-muted-foreground">{list.length} товарів</p>
        <Btn
          className="ml-auto"
          onClick={() => {
            inStock.forEach((p) => actions.addToCart(p.id, defaultOptions(p), 1))
            actions.toast({ title: `Додано в кошик: ${inStock.length}`, href: '/cart', tone: 'ok' })
          }}
          disabled={!inStock.length}
        >
          Усе в кошик
        </Btn>
      </div>
      <ProductGrid products={list} />
      <RecentRail />
    </div>
  )
}

export function Compare() {
  const all = resolve(useStore('compare'))
  const cats = [...new Set(all.map((p) => p.category))]
  const [cat, setCat] = useState<string | null>(null)
  const [diff, setDiff] = useState(false)
  if (!all.length)
    return <Empty icon={<GitCompareArrows />} title="Немає товарів для порівняння" text="Додайте до 4 товарів однієї категорії, натиснувши іконку порівняння на картці." action={<Link href="/catalog/medtekhnika" className={btn('primary', 'lg')}>Порівняти медтехніку</Link>} />
  const active = cat && cats.includes(cat) ? cat : cats[0]
  const list = all.filter((p) => p.category === active)
  const labels = [...new Set(list.flatMap((p) => p.specs.map((s) => s.label)))]
  const rows = labels
    .map((l) => ({ l, vals: list.map((p) => p.specs.find((s) => s.label === l)?.value ?? '—') }))
    .filter((r) => !diff || new Set(r.vals).size > 1)
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {cats.map((c) => (
          <Chip key={c} active={c === active} onClick={() => setCat(c)}>{getCategory(c)?.name} · {all.filter((p) => p.category === c).length}</Chip>
        ))}
        <div className="ml-auto flex items-center gap-4">
          <div className="w-56"><Switch checked={diff} onChange={setDiff} label="Лише відмінності" /></div>
          <button onClick={actions.clearCompare} className="text-xs font-semibold text-muted-foreground hover:text-destructive">Очистити</button>
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr>
              <th scope="col" className="w-44 p-3 text-left align-bottom text-xs font-semibold text-muted-foreground">Товар</th>
              {list.map((p) => (
                <th key={p.id} scope="col" className="relative w-56 border-l border-border p-3 text-left align-top font-normal">
                  <button onClick={() => actions.toggleCompare(p.id)} aria-label={`Прибрати ${p.name}`} className="absolute top-2 right-2 grid size-7 place-items-center rounded-full hover:bg-secondary"><X className="size-4" /></button>
                  <Link href={`/product/${p.slug}`} className="relative mb-2 block aspect-square w-24 overflow-hidden rounded-md bg-background"><Image src={p.images[0]} alt="" fill sizes="96px" className="object-contain p-1" /></Link>
                  <Link href={`/product/${p.slug}`} className="line-clamp-2 text-sm leading-snug font-bold hover:text-lilac">{p.name}</Link>
                  <Stars value={p.rating} className="my-1.5" />
                  <Price price={p.price} oldPrice={p.oldPrice} size="md" />
                  <Btn size="sm" className="mt-2 w-full" disabled={p.stock === 'out'} onClick={() => { actions.addToCart(p.id, defaultOptions(p), 1); actions.toast({ title: 'Додано в кошик', text: p.name, image: p.images[0], tone: 'ok' }) }}>У кошик</Btn>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.l} className={cn(i % 2 === 0 && 'bg-secondary/50')}>
                <th scope="row" className="p-3 text-left text-xs font-semibold text-muted-foreground">{r.l}</th>
                {r.vals.map((v, k) => <td key={k} className="border-l border-border p-3 font-semibold">{v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
