'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useDeferredValue, useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, Clock, Search, TrendingUp, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { actions, useStore } from '@/lib/store'
import { getBrand, getCategories, search } from '@/lib/data/api'
import { popularQueries } from '@/lib/data/catalog'
import { StockLabel } from '@/components/kit'
import { uah } from '@/lib/format'

export function SearchBox({ className, autoFocus, onNavigate }: { className?: string; autoFocus?: boolean; onNavigate?: () => void }) {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const dq = useDeferredValue(q)
  const history = useStore('history')
  const wrap = useRef<HTMLDivElement>(null)
  const listId = useId()
  const res = search(dq)

  useEffect(() => {
    const h = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const go = (query: string) => {
    const t = query.trim()
    if (!t) return
    actions.pushHistory(t)
    setOpen(false)
    onNavigate?.()
    router.push(`/search?q=${encodeURIComponent(t)}`)
  }
  const close = () => {
    setOpen(false)
    onNavigate?.()
  }

  return (
    <div ref={wrap} className={cn('relative', className)}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          go(q)
        }}
        className={cn('flex h-11 items-center rounded-md border-2 bg-card transition-colors', open ? 'border-primary' : 'border-primary/80')}
      >
        <Search className="ml-3 size-4 shrink-0 text-muted-foreground" aria-hidden />
        <input
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQ(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
          placeholder="Пошук ліків, вітамінів, косметики чи коду товару"
          aria-label="Пошук по магазину"
          aria-expanded={open}
          aria-controls={listId}
          role="combobox"
          className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-sm outline-none placeholder:text-muted-foreground"
        />
        {q && (
          <button type="button" onClick={() => setQ('')} className="grid size-8 place-items-center text-muted-foreground hover:text-foreground" aria-label="Очистити">
            <X className="size-4" />
          </button>
        )}
        <button type="submit" className="mr-0.5 h-[calc(100%-4px)] rounded-[5px] bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          Знайти
        </button>
      </form>

      {open && (
        <div id={listId} className="absolute inset-x-0 top-full z-50 mt-1.5 max-h-[min(70dvh,560px)] overflow-y-auto rounded-lg border border-border bg-card shadow-2xl animate-in fade-in-0 slide-in-from-top-1">
          {!dq.trim() ? (
            <div className="grid gap-5 p-4 md:grid-cols-[1fr_1fr]">
              <div className="flex flex-col gap-4">
                {history.length > 0 && (
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="text-xs font-bold tracking-wide text-muted-foreground uppercase">Ви шукали</h3>
                      <button className="text-xs font-semibold text-lilac hover:underline" onClick={() => actions.clearHistory()}>
                        Очистити
                      </button>
                    </div>
                    <ul className="flex flex-col">
                      {history.map((h) => (
                        <li key={h}>
                          <button onClick={() => go(h)} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-secondary">
                            <Clock className="size-3.5 text-muted-foreground" /> {h}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <h3 className="mb-2 text-xs font-bold tracking-wide text-muted-foreground uppercase">Популярні запити</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {popularQueries.map((p) => (
                      <button key={p} onClick={() => go(p)} className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-semibold hover:border-primary hover:bg-secondary">
                        <TrendingUp className="size-3 text-lilac" /> {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="mb-2 text-xs font-bold tracking-wide text-muted-foreground uppercase">Категорії</h3>
                <ul className="grid grid-cols-2 gap-1.5">
                  {getCategories().map((c) => (
                    <li key={c.slug}>
                      <Link href={`/catalog/${c.slug}`} onClick={close} className="flex items-center gap-2 rounded-md border border-border p-1.5 text-xs font-semibold hover:border-primary/40 hover:bg-secondary">
                        <span className="relative size-8 shrink-0 overflow-hidden rounded bg-muted">
                          <Image src={c.image} alt="" fill sizes="32px" className="object-contain" />
                        </span>
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : res.products.length || res.categories.length || res.brands.length ? (
            <div className="grid md:grid-cols-[220px_1fr]">
              <div className="flex flex-col gap-4 border-b border-border p-4 md:border-r md:border-b-0">
                {res.categories.length > 0 && (
                  <div>
                    <h3 className="mb-1.5 text-xs font-bold tracking-wide text-muted-foreground uppercase">Категорії</h3>
                    <ul>
                      {res.categories.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={close} className="flex flex-col rounded-md px-2 py-1.5 hover:bg-secondary">
                            <span className="text-sm font-semibold">{c.name}</span>
                            <span className="text-[11px] text-muted-foreground">{c.parent}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {res.brands.length > 0 && (
                  <div>
                    <h3 className="mb-1.5 text-xs font-bold tracking-wide text-muted-foreground uppercase">Бренди</h3>
                    <ul className="flex flex-wrap gap-1.5">
                      {res.brands.map((b) => (
                        <li key={b.slug}>
                          <Link href={`/brands/${b.slug}`} onClick={close} className="block rounded-full bg-lilac-soft px-3 py-1 text-xs font-bold text-lilac hover:bg-lilac hover:text-primary-foreground">
                            {b.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {!res.categories.length && !res.brands.length && <p className="text-xs leading-relaxed text-muted-foreground">Підказки категорій з’являться, коли запит співпаде з розділом каталогу.</p>}
              </div>
              <div className="p-2">
                <ul>
                  {res.products.slice(0, 6).map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.slug}`} onClick={() => { actions.pushHistory(dq.trim()); close() }} className="flex items-center gap-3 rounded-md p-2 hover:bg-secondary">
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-md border border-border bg-card">
                          <Image src={p.images[0]} alt="" fill sizes="48px" className="object-contain p-0.5" />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <span className="truncate text-sm font-semibold">{p.name}</span>
                          <span className="flex items-center gap-2 text-[11px] text-muted-foreground">
                            {getBrand(p.brand)?.name} · <StockLabel stock={p.stock} className="text-[11px]" />
                          </span>
                        </span>
                        <span className="flex flex-col items-end">
                          <span className={cn('text-sm font-extrabold tabular-nums', p.oldPrice && 'text-lilac')}>{uah(p.price)}</span>
                          {p.oldPrice && <span className="text-[11px] text-muted-foreground line-through tabular-nums">{uah(p.oldPrice)}</span>}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <button onClick={() => go(q)} className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-md bg-secondary py-2.5 text-sm font-semibold hover:bg-mint-soft">
                  Усі результати ({res.products.length}) <ArrowUpRight className="size-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 p-5">
              <p className="text-sm">
                За запитом <b>«{dq}»</b> нічого не знайдено. Перевірте розкладку або спробуйте:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {popularQueries.slice(0, 5).map((p) => (
                  <button key={p} onClick={() => go(p)} className="rounded-full border border-border px-3 py-1 text-xs font-semibold hover:bg-secondary">
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
