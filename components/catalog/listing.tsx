'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Grid2x2, Grid3x3, List, PackageSearch, Search, SlidersHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { facetKeys, getBrand } from '@/lib/data/api'
import { goods } from '@/lib/format'
import type { Product } from '@/lib/types'
import { Accordion, Btn, Check, Chip, Drawer, Empty, Select } from '@/components/kit'
import { ProductCard, ProductCardSkeleton } from '@/components/product/product-card'

type Filters = {
  brands: string[]
  facets: Record<string, string[]>
  min: string
  max: string
  stock: string[]
  rating: number
  quick: string[]
}
const empty: Filters = { brands: [], facets: {}, min: '', max: '', stock: [], rating: 0, quick: [] }

const sorts = [
  { value: 'popular', label: 'За популярністю' },
  { value: 'cheap', label: 'Від дешевих' },
  { value: 'expensive', label: 'Від дорогих' },
  { value: 'rating', label: 'За рейтингом' },
  { value: 'new', label: 'Новинки' },
  { value: 'discount', label: 'За знижкою' },
]
const quickDefs = [
  { id: 'instock', label: 'В наявності', test: (p: Product) => p.stock === 'in' || p.stock === 'low' },
  { id: 'sale', label: 'Зі знижкою', test: (p: Product) => !!p.oldPrice },
  { id: 'hit', label: 'Хіти', test: (p: Product) => p.badges.includes('hit') },
  { id: 'new', label: 'Новинки', test: (p: Product) => p.badges.includes('new') },
  { id: 'top', label: 'Рейтинг 4.8+', test: (p: Product) => p.rating >= 4.8 },
]
const stockDefs = [
  { id: 'in', label: 'В наявності' },
  { id: 'low', label: 'Закінчується' },
  { id: 'order', label: 'Під замовлення' },
  { id: 'out', label: 'Немає в наявності' },
]

function apply(list: Product[], f: Filters, skip?: string) {
  return list.filter((p) => {
    if (skip !== 'brand' && f.brands.length && !f.brands.includes(p.brand)) return false
    if (f.min && p.price < +f.min) return false
    if (f.max && p.price > +f.max) return false
    if (skip !== 'stock' && f.stock.length && !f.stock.includes(p.stock)) return false
    if (f.rating && p.rating < f.rating) return false
    for (const q of f.quick) if (!quickDefs.find((d) => d.id === q)?.test(p)) return false
    for (const [k, vals] of Object.entries(f.facets)) if (skip !== `f:${k}` && vals.length && !vals.includes(p.attrs[k])) return false
    return true
  })
}

function ListSearch({ items, render, threshold = 6 }: { items: string[]; render: (v: string) => React.ReactNode; threshold?: number }) {
  const [q, setQ] = useState('')
  const [all, setAll] = useState(false)
  const shown = items.filter((i) => i.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="flex flex-col gap-0.5">
      {items.length > threshold && (
        <div className="relative mb-1.5">
          <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Знайти…" aria-label="Пошук у списку" className="h-8 w-full rounded-md border border-input bg-card pr-2 pl-8 text-xs outline-none focus:border-primary" />
        </div>
      )}
      {(all || q ? shown : shown.slice(0, threshold)).map(render)}
      {!q && items.length > threshold && (
        <button onClick={() => setAll((v) => !v)} className="mt-1 w-fit text-xs font-semibold text-lilac hover:underline">
          {all ? 'Згорнути' : `Показати ще ${items.length - threshold}`}
        </button>
      )}
      {q && !shown.length && <p className="py-1 text-xs text-muted-foreground">Нічого не знайдено</p>}
    </div>
  )
}

function FilterPanel({ base, f, setF }: { base: Product[]; f: Filters; setF: (f: Filters) => void }) {
  const brandCounts = useMemo(() => {
    const m = new Map<string, number>()
    apply(base, f, 'brand').forEach((p) => m.set(p.brand, (m.get(p.brand) ?? 0) + 1))
    return m
  }, [base, f])
  const allBrands = [...new Set(base.map((p) => p.brand))]
  const prices = base.map((p) => p.price)
  const lo = Math.min(...prices)
  const hi = Math.max(...prices)
  const facets = facetKeys
    .map((k) => {
      const values = [...new Set(base.map((p) => p.attrs[k]).filter(Boolean))]
      const counts = new Map<string, number>()
      apply(base, f, `f:${k}`).forEach((p) => p.attrs[k] && counts.set(p.attrs[k], (counts.get(p.attrs[k]) ?? 0) + 1))
      return { k, values, counts }
    })
    .filter((x) => x.values.length > 1)
  const stockCounts = new Map<string, number>()
  apply(base, f, 'stock').forEach((p) => stockCounts.set(p.stock, (stockCounts.get(p.stock) ?? 0) + 1))
  const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

  return (
    <div className="flex flex-col">
      <Accordion title="Ціна, ₴" defaultOpen>
        <div className="flex items-center gap-2">
          <input inputMode="numeric" value={f.min} onChange={(e) => setF({ ...f, min: e.target.value.replace(/\D/g, '') })} placeholder={`від ${lo}`} aria-label="Мінімальна ціна" className="h-9 w-full min-w-0 rounded-md border border-input bg-card px-2.5 text-sm tabular-nums outline-none focus:border-primary" />
          <span className="text-muted-foreground">—</span>
          <input inputMode="numeric" value={f.max} onChange={(e) => setF({ ...f, max: e.target.value.replace(/\D/g, '') })} placeholder={`до ${hi}`} aria-label="Максимальна ціна" className="h-9 w-full min-w-0 rounded-md border border-input bg-card px-2.5 text-sm tabular-nums outline-none focus:border-primary" />
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {[[0, 200], [200, 500], [500, 1000], [1000, 99999]].map(([a, b]) => (
            <button key={a} onClick={() => setF({ ...f, min: a ? String(a) : '', max: b < 99999 ? String(b) : '' })} className="rounded-sm border border-border px-2 py-1 text-[11px] font-semibold hover:border-primary">
              {b < 99999 ? `${a}–${b}` : `від ${a}`}
            </button>
          ))}
        </div>
      </Accordion>
      <Accordion title="Виробник" defaultOpen meta={f.brands.length ? <span className="rounded-full bg-lilac px-1.5 text-[10px] font-bold text-primary-foreground">{f.brands.length}</span> : null}>
        <ListSearch
          items={allBrands}
          threshold={5}
          render={(b) => (
            <Check key={b} checked={f.brands.includes(b)} onChange={() => setF({ ...f, brands: toggle(f.brands, b) })} count={brandCounts.get(b) ?? 0} disabled={!brandCounts.get(b) && !f.brands.includes(b)}>
              {getBrand(b)?.name}
            </Check>
          )}
        />
      </Accordion>
      <Accordion title="Наявність" defaultOpen>
        {stockDefs.filter((s) => base.some((p) => p.stock === s.id)).map((s) => (
          <Check key={s.id} checked={f.stock.includes(s.id)} onChange={() => setF({ ...f, stock: toggle(f.stock, s.id) })} count={stockCounts.get(s.id) ?? 0}>
            {s.label}
          </Check>
        ))}
      </Accordion>
      <Accordion title="Рейтинг">
        {[4.8, 4.5, 4].map((r) => (
          <Check key={r} type="radio" name="rating" checked={f.rating === r} onChange={() => setF({ ...f, rating: f.rating === r ? 0 : r })} count={apply(base, { ...f, rating: r }).length}>
            від {r} ★
          </Check>
        ))}
        {f.rating > 0 && <button onClick={() => setF({ ...f, rating: 0 })} className="mt-1 text-xs font-semibold text-lilac">Скинути</button>}
      </Accordion>
      {facets.map(({ k, values, counts }) => (
        <Accordion key={k} title={k} defaultOpen={k === 'Форма випуску'} meta={f.facets[k]?.length ? <span className="rounded-full bg-lilac px-1.5 text-[10px] font-bold text-primary-foreground">{f.facets[k].length}</span> : null}>
          <ListSearch
            items={values}
            render={(v) => (
              <Check key={v} checked={!!f.facets[k]?.includes(v)} onChange={() => setF({ ...f, facets: { ...f.facets, [k]: toggle(f.facets[k] ?? [], v) } })} count={counts.get(v) ?? 0} disabled={!counts.get(v) && !f.facets[k]?.includes(v)}>
                {v}
              </Check>
            )}
          />
        </Accordion>
      ))}
    </div>
  )
}

const PAGE = 12

export function Listing({ products: base, title }: { products: Product[]; title: string }) {
  const [f, setF] = useState<Filters>(empty)
  const [sort, setSort] = useState('popular')
  const [view, setView] = useState<'grid' | 'dense' | 'list'>('grid')
  const [page, setPage] = useState(1)
  const [extra, setExtra] = useState(0)
  const [loading, setLoading] = useState(false)
  const [drawer, setDrawer] = useState<null | 'filters' | 'sort'>(null)

  const update = (nf: Filters) => {
    setF(nf)
    setPage(1)
    setExtra(0)
    setLoading(true)
  }
  useEffect(() => {
    if (!loading) return
    const t = setTimeout(() => setLoading(false), 280)
    return () => clearTimeout(t)
  }, [loading])

  const result = useMemo(() => {
    const r = apply(base, f)
    const s = [...r]
    if (sort === 'cheap') s.sort((a, b) => a.price - b.price)
    if (sort === 'expensive') s.sort((a, b) => b.price - a.price)
    if (sort === 'rating') s.sort((a, b) => b.rating - a.rating)
    if (sort === 'new') s.sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    if (sort === 'discount') s.sort((a, b) => (b.oldPrice ? 1 - b.price / b.oldPrice : 0) - (a.oldPrice ? 1 - a.price / a.oldPrice : 0))
    if (sort === 'popular') s.sort((a, b) => (a.stock === 'out' ? 1 : 0) - (b.stock === 'out' ? 1 : 0) || b.popularity - a.popularity)
    return s
  }, [base, f, sort])

  const pages = Math.max(1, Math.ceil(result.length / PAGE))
  const start = (page - 1) * PAGE
  const shown = result.slice(start, start + PAGE * (1 + extra))
  const lastPage = page + extra

  const chips: { label: string; remove: () => void }[] = [
    ...f.quick.map((q) => ({ label: quickDefs.find((d) => d.id === q)!.label, remove: () => update({ ...f, quick: f.quick.filter((x) => x !== q) }) })),
    ...f.brands.map((b) => ({ label: getBrand(b)?.name ?? b, remove: () => update({ ...f, brands: f.brands.filter((x) => x !== b) }) })),
    ...f.stock.map((s) => ({ label: stockDefs.find((d) => d.id === s)!.label, remove: () => update({ ...f, stock: f.stock.filter((x) => x !== s) }) })),
    ...Object.entries(f.facets).flatMap(([k, vs]) => vs.map((v) => ({ label: `${k}: ${v}`, remove: () => update({ ...f, facets: { ...f.facets, [k]: vs.filter((x) => x !== v) } }) }))),
    ...(f.min || f.max ? [{ label: `Ціна: ${f.min || 0}–${f.max || '∞'} ₴`, remove: () => update({ ...f, min: '', max: '' }) }] : []),
    ...(f.rating ? [{ label: `Рейтинг від ${f.rating}`, remove: () => update({ ...f, rating: 0 }) }] : []),
  ]

  const scrollTop = () => document.getElementById('listing-top')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div id="listing-top" className="grid gap-5 lg:grid-cols-[260px_1fr] xl:grid-cols-[280px_1fr]">
      <aside className="hidden lg:block" aria-label="Фільтри">
        <div className="sticky top-32 max-h-[calc(100dvh-9rem)] overflow-y-auto rounded-xl border border-border bg-card px-4 pb-2">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card py-3">
            <h2 className="flex items-center gap-2 text-sm font-extrabold"><SlidersHorizontal className="size-4" /> Фільтри</h2>
            {chips.length > 0 && <button onClick={() => update(empty)} className="text-xs font-semibold text-lilac hover:underline">Скинути все</button>}
          </div>
          <FilterPanel base={base} f={f} setF={update} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-col gap-3">
        <div className="scrollbar-none -mx-3 flex gap-1.5 overflow-x-auto px-3 lg:mx-0 lg:flex-wrap lg:px-0">
          {quickDefs.map((q) => (
            <Chip key={q.id} active={f.quick.includes(q.id)} onClick={() => update({ ...f, quick: f.quick.includes(q.id) ? f.quick.filter((x) => x !== q.id) : [...f.quick, q.id] })}>
              {q.label}
              <span className="font-mono text-[10px] opacity-60">{apply(base, { ...f, quick: [...new Set([...f.quick, q.id])] }).length}</span>
            </Chip>
          ))}
        </div>

        <div className="sticky top-[104px] z-20 -mx-3 flex items-center gap-2 border-y border-border bg-background/95 px-3 py-2 backdrop-blur lg:static lg:mx-0 lg:rounded-lg lg:border lg:bg-card lg:px-3">
          <Btn variant="outline" size="sm" className="lg:hidden" onClick={() => setDrawer('filters')}>
            <SlidersHorizontal /> Фільтри{chips.length ? ` · ${chips.length}` : ''}
          </Btn>
          <Btn variant="outline" size="sm" className="sm:hidden" onClick={() => setDrawer('sort')}>
            {sorts.find((s) => s.value === sort)?.label}
          </Btn>
          <p className="hidden text-sm text-muted-foreground lg:block" aria-live="polite">
            Знайдено <b className="text-foreground">{goods(result.length)}</b>
          </p>
          <div className="ml-auto flex items-center gap-2">
            <Select aria-label="Сортування" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); setExtra(0) }} options={sorts} className="hidden w-48 sm:flex [&_select]:h-9" />
            <div className="flex rounded-md border border-input bg-card p-0.5" role="group" aria-label="Вигляд">
              {([['grid', Grid2x2, 'Плитка'], ['dense', Grid3x3, 'Щільна плитка'], ['list', List, 'Список']] as const).map(([v, Icon, l]) => (
                <button key={v} onClick={() => setView(v)} aria-pressed={view === v} aria-label={l} className={cn('grid size-8 place-items-center rounded-[5px] transition-colors', view === v ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground', v === 'dense' && 'hidden xl:grid')}>
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {chips.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Обрані фільтри">
            {chips.map((c) => (
              <button key={c.label} onClick={c.remove} className="inline-flex h-7 items-center gap-1 rounded-full bg-lilac-soft pr-2 pl-3 text-xs font-semibold text-lilac hover:bg-lilac hover:text-primary-foreground">
                {c.label} <X className="size-3" aria-label="видалити" />
              </button>
            ))}
            <button onClick={() => update(empty)} className="px-2 text-xs font-semibold text-muted-foreground underline-offset-2 hover:underline">
              Скинути всі
            </button>
          </div>
        )}

        <p className="text-xs text-muted-foreground lg:hidden" aria-live="polite">{goods(result.length)}</p>

        {loading ? (
          <div className={cn('grid grid-cols-2 gap-2 sm:grid-cols-3', view === 'dense' ? 'xl:grid-cols-5 2xl:grid-cols-6' : 'xl:grid-cols-4 2xl:grid-cols-5')}>
            {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        ) : result.length === 0 ? (
          <Empty icon={<PackageSearch />} title="Немає товарів за цими фільтрами" text="Спробуйте прибрати частину фільтрів або розширити діапазон ціни." action={<Btn onClick={() => update(empty)}>Скинути фільтри</Btn>} />
        ) : view === 'list' ? (
          <div className="flex flex-col gap-2">
            {shown.map((p) => <ProductCard key={p.id} product={p} layout="list" />)}
          </div>
        ) : (
          <div className={cn('grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5', view === 'dense' ? 'xl:grid-cols-5 2xl:grid-cols-6' : 'xl:grid-cols-4 2xl:grid-cols-5')}>
            {shown.map((p, i) => <ProductCard key={p.id} product={p} layout={view === 'dense' ? 'compact' : 'grid'} priority={i < 4} />)}
          </div>
        )}

        {!loading && result.length > PAGE && (
          <div className="mt-3 flex flex-col items-center gap-3">
            {lastPage < pages && (
              <Btn variant="outline" size="lg" className="w-full max-w-sm" onClick={() => setExtra((e) => e + 1)}>
                Показати ще {Math.min(PAGE, result.length - start - shown.length)}
              </Btn>
            )}
            <nav aria-label="Сторінки" className="flex items-center gap-1">
              <button disabled={page === 1} onClick={() => { setPage(page - 1); setExtra(0); scrollTop() }} className="grid size-9 place-items-center rounded-md border border-border bg-card disabled:opacity-40" aria-label="Попередня сторінка">
                <ChevronLeft className="size-4" />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => {
                const active = n >= page && n <= lastPage
                return (
                  <button key={n} onClick={() => { setPage(n); setExtra(0); scrollTop() }} aria-current={active ? 'page' : undefined} className={cn('size-9 rounded-md text-sm font-bold tabular-nums', active ? 'bg-primary text-primary-foreground' : 'border border-border bg-card hover:border-primary')}>
                    {n}
                  </button>
                )
              })}
              <button disabled={lastPage >= pages} onClick={() => { setPage(lastPage + 1); setExtra(0); scrollTop() }} className="grid size-9 place-items-center rounded-md border border-border bg-card disabled:opacity-40" aria-label="Наступна сторінка">
                <ChevronRight className="size-4" />
              </button>
            </nav>
          </div>
        )}
      </div>

      <Drawer open={drawer === 'filters'} onClose={() => setDrawer(null)} title="Фільтри" side="bottom" footer={
        <div className="flex gap-2">
          <Btn variant="outline" className="flex-1" onClick={() => update(empty)}>Скинути</Btn>
          <Btn className="flex-[2]" onClick={() => setDrawer(null)}>Показати {goods(result.length)}</Btn>
        </div>
      }>
        <div className="px-4">
          <FilterPanel base={base} f={f} setF={update} />
        </div>
      </Drawer>
      <Drawer open={drawer === 'sort'} onClose={() => setDrawer(null)} title="Сортування" side="bottom">
        <div className="flex flex-col p-4">
          {sorts.map((s) => (
            <Check key={s.value} type="radio" name="sort-m" checked={sort === s.value} onChange={() => { setSort(s.value); setDrawer(null) }}>
              <span className="py-1.5 font-semibold">{s.label}</span>
            </Check>
          ))}
        </div>
      </Drawer>
      <span className="sr-only">{title}</span>
    </div>
  )
}
