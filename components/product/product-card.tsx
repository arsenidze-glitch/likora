'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { BarChart3, Bell, Eye, Heart, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { actions, lineKey, useStore } from '@/lib/store'
import { defaultOptions, discount, getBrand, resolveVariant } from '@/lib/data/api'
import { reviewsWord } from '@/lib/format'
import type { Product } from '@/lib/types'
import { Badges, Btn, Price, Qty, Stars, StockLabel } from '@/components/kit'

export function useProductActions(p: Product) {
  const fav = useStore('fav')
  const compare = useStore('compare')
  return {
    isFav: fav.includes(p.id),
    isCompare: compare.includes(p.id),
    toggleFav: () => {
      const on = actions.toggleFav(p.id)
      actions.toast({ title: on ? 'Додано в обране' : 'Видалено з обраного', text: p.name, image: p.images[0], href: on ? '/favorites' : undefined, tone: 'info' })
    },
    toggleCompare: () => {
      const on = actions.toggleCompare(p.id)
      if (on === null) return actions.toast({ title: 'Ліміт порівняння', text: 'Можна порівнювати до 8 товарів', tone: 'err' })
      actions.toast({ title: on ? 'Додано до порівняння' : 'Видалено з порівняння', text: p.name, image: p.images[0], href: on ? '/compare' : undefined, tone: 'info' })
    },
  }
}

export function addWithToast(p: Product, options: Record<string, string>, qty = 1) {
  actions.addToCart(p.id, options, qty)
  actions.toast({ title: 'Товар додано в кошик', text: p.name, image: p.images[0], href: '/cart', tone: 'ok' })
}

type Layout = 'grid' | 'list' | 'compact'

export function ProductCard({ product: p, layout = 'grid', priority, className }: { product: Product; layout?: Layout; priority?: boolean; className?: string }) {
  const [opts, setOpts] = useState(() => defaultOptions(p))
  const v = resolveVariant(p, opts)
  const cart = useStore('cart')
  const line = cart.find((l) => l.key === lineKey(p.id, opts))
  const { isFav, isCompare, toggleFav, toggleCompare } = useProductActions(p)
  const brand = getBrand(p.brand)
  const d = discount({ price: v.price, oldPrice: v.oldPrice })
  const out = v.stock === 'out'
  const firstGroup = p.variants?.[0]
  const href = `/product/${p.slug}`

  const media = (
    <div className={cn('group/media relative overflow-hidden rounded-md bg-card', layout === 'list' ? 'aspect-square w-32 shrink-0 sm:w-44' : 'aspect-square')}>
      <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0">
        <Image src={v.image} alt="" fill sizes="(min-width:1280px) 240px, (min-width:768px) 30vw, 45vw" priority={priority} className={cn('object-contain p-2 transition-all duration-500 group-hover/media:scale-[1.04]', p.images[1] && 'group-hover/media:opacity-0', out && 'opacity-50 grayscale')} />
        {p.images[1] && <Image src={p.images[1]} alt="" fill sizes="(min-width:1280px) 240px, 45vw" className="object-cover opacity-0 transition-opacity duration-500 group-hover/media:opacity-100" />}
      </Link>
      <Badges badges={p.badges} discount={d} className="pointer-events-none absolute top-1.5 left-1.5 max-w-[80%]" />
      {layout !== 'compact' && (
        <button
          type="button"
          onClick={() => actions.openQuickView(p.id)}
          className="absolute inset-x-2 bottom-2 hidden h-8 translate-y-2 items-center justify-center gap-1.5 rounded-md bg-primary/90 text-xs font-semibold text-primary-foreground opacity-0 backdrop-blur transition-all group-hover/media:translate-y-0 group-hover/media:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 md:flex"
        >
          <Eye className="size-3.5" /> Швидкий перегляд
        </button>
      )}
      {p.images[1] && (
        <span className="pointer-events-none absolute right-2 bottom-2 flex gap-1 md:group-hover/media:hidden" aria-hidden>
          <span className="h-1 w-3 rounded-full bg-primary/70" />
          <span className="h-1 w-1.5 rounded-full bg-primary/25" />
        </span>
      )}
    </div>
  )

  const iconBtns = (
    <div className="flex items-center gap-0.5">
      <button type="button" onClick={toggleCompare} aria-pressed={isCompare} aria-label={isCompare ? 'Прибрати з порівняння' : 'Додати до порівняння'} className={cn('grid size-7 place-items-center rounded-md transition-colors hover:bg-secondary', isCompare ? 'text-lilac' : 'text-muted-foreground')}>
        <BarChart3 className="size-4" />
      </button>
      <button type="button" onClick={toggleFav} aria-pressed={isFav} aria-label={isFav ? 'Прибрати з обраного' : 'Додати в обране'} className={cn('grid size-7 place-items-center rounded-md transition-colors hover:bg-secondary', isFav ? 'text-lilac' : 'text-muted-foreground')}>
        <Heart className="size-4" fill={isFav ? 'currentColor' : 'none'} />
      </button>
    </div>
  )

  const buy = out ? (
    <Btn variant="outline" size="sm" className="h-9 w-full" onClick={() => actions.toast({ title: 'Повідомимо про надходження', text: p.name, tone: 'info' })}>
      <Bell /> Повідомити
    </Btn>
  ) : line ? (
    <div className="flex w-full items-center gap-1.5">
      <Qty size="sm" value={line.qty} min={0} onChange={(q) => actions.setQty(line.key, q)} className="h-9 flex-1 justify-between" />
      <Link href="/cart" className="grid h-9 shrink-0 place-items-center rounded-md bg-mint px-2.5 text-xs font-bold text-accent-foreground" aria-label="Перейти в кошик">
        <ShoppingBag className="size-4" />
      </Link>
    </div>
  ) : (
    <Btn size="sm" variant={v.stock === 'order' ? 'outline' : 'primary'} className="h-9 w-full" onClick={() => addWithToast(p, opts)}>
      <ShoppingBag /> {v.stock === 'order' ? 'Замовити' : 'Купити'}
    </Btn>
  )

  const variantPicker = firstGroup && layout !== 'compact' && (
    <div className="flex flex-wrap gap-1" role="radiogroup" aria-label={firstGroup.name}>
      {firstGroup.options.slice(0, 3).map((o) => {
        const active = opts[firstGroup.id] === o.id
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setOpts((s) => ({ ...s, [firstGroup.id]: o.id }))}
            className={cn(
              'h-6 max-w-full truncate rounded-sm border px-1.5 text-[11px] font-semibold transition-colors',
              active ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-foreground hover:border-primary/50',
              o.stock === 'out' && 'line-through opacity-50',
            )}
          >
            {o.label.split(' · ')[0]}
          </button>
        )
      })}
      {firstGroup.options.length > 3 && <span className="px-1 text-[11px] leading-6 text-muted-foreground">+{firstGroup.options.length - 3}</span>}
    </div>
  )

  if (layout === 'list') {
    return (
      <article className={cn('flex gap-3 rounded-lg border border-border bg-card p-3 transition-shadow hover:shadow-md sm:gap-5', className)}>
        {media}
        <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:gap-6">
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <span>{brand?.name}</span>·<span>Код {p.code}</span>
            </div>
            <h3 className="text-sm leading-snug font-bold md:text-base">
              <Link href={href} className="hover:text-lilac">
                {p.name}
              </Link>
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Stars value={p.rating} /> {p.rating} · {reviewsWord(p.reviews)}
            </div>
            <dl className="hidden grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-xs sm:grid">
              {p.specs.slice(0, 4).map((s) => (
                <div key={s.label} className="contents">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="font-medium">{s.value}</dd>
                </div>
              ))}
            </dl>
            {variantPicker}
          </div>
          <div className="flex shrink-0 flex-col gap-2 md:w-52">
            <div className="flex items-start justify-between">
              <StockLabel stock={v.stock} />
              {iconBtns}
            </div>
            <Price price={v.price} oldPrice={v.oldPrice} size="lg" />
            {buy}
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className={cn('group relative flex h-full flex-col rounded-lg border border-border bg-card transition-[box-shadow,border-color] hover:border-primary/25 hover:shadow-[0_8px_28px_-12px_rgb(35_63_82/0.28)]', className)}>
      <div className="flex items-center gap-2 border-b border-dashed border-border py-1 pr-1 pl-2.5">
        <span className="font-mono text-[10px] tracking-wider text-muted-foreground">№{p.code}</span>
        <span className="label-strip h-3 flex-1 opacity-70" aria-hidden />
        {iconBtns}
      </div>
      <div className="p-2 pb-0">{media}</div>
      <div className={cn('flex flex-1 flex-col gap-1.5 p-2.5 pt-2', layout === 'compact' && 'gap-1')}>
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="truncate font-bold tracking-wide text-lilac uppercase">{brand?.name}</span>
          <span className="flex shrink-0 items-center gap-1 text-muted-foreground">
            <Stars value={p.rating} size={10} />
            <span className="tabular-nums">{p.reviews}</span>
          </span>
        </div>
        <h3 className="line-clamp-2 min-h-[2.6em] text-[13px] leading-[1.3] font-semibold">
          <Link href={href} className="after:absolute after:inset-0 after:z-0 hover:text-lilac focus-visible:outline-none">
            {p.name}
          </Link>
        </h3>
        {layout !== 'compact' && (
          <ul className="flex flex-col gap-0.5 text-[11px] leading-snug text-muted-foreground">
            {p.specs.slice(0, 2).map((s) => (
              <li key={s.label} className="truncate">
                {s.label}: <span className="text-foreground">{s.value}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="relative z-10">{variantPicker}</div>
        <div className="relative z-10 mt-auto flex flex-col gap-2 pt-1">
          <StockLabel stock={v.stock} className="text-[11px]" />
          <Price price={v.price} oldPrice={v.oldPrice} size={layout === 'compact' ? 'sm' : 'md'} />
          {buy}
        </div>
      </div>
    </article>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-2.5">
      <div className="skeleton aspect-square rounded-md" />
      <div className="skeleton h-3 w-1/3 rounded" />
      <div className="skeleton h-4 w-full rounded" />
      <div className="skeleton h-4 w-2/3 rounded" />
      <div className="skeleton mt-3 h-5 w-1/2 rounded" />
      <div className="skeleton h-9 w-full rounded-md" />
    </div>
  )
}
