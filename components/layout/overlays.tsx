'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, Heart, Home, Info, LayoutGrid, ShoppingBag, Trash2, Truck, User, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { actions, useStore } from '@/lib/store'
import { FREE_SHIPPING, useCart } from '@/lib/cart'
import { defaultOptions, getBrand, getProductById, resolveVariant, discount } from '@/lib/data/api'
import { uah, goods } from '@/lib/format'
import { Badges, Btn, Drawer, Empty, Modal, Price, Qty, Stars, StockLabel, btn } from '@/components/kit'
import { VariantPicker } from '@/components/product/variant-picker'
import { addWithToast, useProductActions } from '@/components/product/product-card'

export function Toaster() {
  const toasts = useStore('toasts')
  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-20 z-[70] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:items-end" aria-live="polite">
      {toasts.map((t) => {
        const Icon = t.tone === 'err' ? AlertCircle : t.tone === 'ok' ? CheckCircle2 : Info
        return (
          <div key={t.id} role="status" className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-lg border border-border bg-card p-2.5 pr-2 shadow-xl animate-in fade-in-0 slide-in-from-bottom-2">
            {t.image ? (
              <span className="relative size-11 shrink-0 overflow-hidden rounded-md border border-border">
                <Image src={t.image} alt="" fill sizes="44px" className="object-contain" />
              </span>
            ) : (
              <Icon className={cn('size-5 shrink-0', t.tone === 'err' ? 'text-destructive' : 'text-lilac')} />
            )}
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center gap-1.5 text-sm font-bold">
                {t.image && <Icon className={cn('size-3.5', t.tone === 'ok' ? 'text-mint' : t.tone === 'err' ? 'text-destructive' : 'text-lilac')} />}
                {t.title}
              </span>
              {t.text && <span className="truncate text-xs text-muted-foreground">{t.text}</span>}
            </div>
            {t.href && (
              <Link href={t.href} onClick={() => actions.dismissToast(t.id)} className="shrink-0 rounded-md bg-secondary px-2.5 py-1.5 text-xs font-bold hover:bg-mint-soft">
                Перейти
              </Link>
            )}
            <button onClick={() => actions.dismissToast(t.id)} className="grid size-7 shrink-0 place-items-center text-muted-foreground hover:text-foreground" aria-label="Закрити">
              <X className="size-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export function FreeShipBar({ subtotal }: { subtotal: number }) {
  const left = FREE_SHIPPING - subtotal
  const pct = Math.min(100, (subtotal / FREE_SHIPPING) * 100)
  return (
    <div className="flex flex-col gap-1.5 rounded-md bg-mint-soft p-3">
      <p className="flex items-center gap-2 text-xs font-semibold">
        <Truck className="size-4 text-primary" />
        {left > 0 ? <>До безкоштовної доставки ще <b className="tabular-nums">{uah(left)}</b></> : 'Доставка Новою поштою — безкоштовно'}
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-card" aria-hidden>
        <div className="h-full rounded-full bg-mint transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export function MiniCart() {
  const open = useStore('miniCart')
  const { lines, count, subtotal, saved } = useCart()
  const close = () => actions.openMiniCart(false)
  return (
    <Drawer
      open={open}
      onClose={close}
      title={count ? `Кошик · ${goods(count)}` : 'Кошик'}
      footer={
        lines.length ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted-foreground">Разом{saved > 0 && <span className="ml-2 text-lilac">економія {uah(saved)}</span>}</span>
              <span className="text-xl font-extrabold tabular-nums">{uah(subtotal)}</span>
            </div>
            <Link href="/cart" onClick={close} className={cn(btn('primary', 'lg'), 'w-full')}>
              Оформити замовлення
            </Link>
            <button onClick={close} className="text-sm font-semibold text-muted-foreground hover:text-foreground">
              Продовжити покупки
            </button>
          </div>
        ) : undefined
      }
    >
      {lines.length ? (
        <div className="flex flex-col gap-3 p-4">
          <FreeShipBar subtotal={subtotal} />
          <ul className="flex flex-col divide-y divide-border">
            {lines.map((l) => (
              <li key={l.key} className="flex gap-3 py-3">
                <Link href={`/product/${l.product.slug}`} onClick={close} className="relative size-16 shrink-0 overflow-hidden rounded-md border border-border">
                  <Image src={l.image} alt="" fill sizes="64px" className="object-contain p-1" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <Link href={`/product/${l.product.slug}`} onClick={close} className="line-clamp-2 text-sm leading-snug font-semibold hover:text-lilac">
                    {l.product.name}
                  </Link>
                  {l.labels.length > 0 && <span className="text-xs text-muted-foreground">{l.labels.join(' · ')}</span>}
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <Qty size="sm" value={l.qty} min={0} onChange={(q) => actions.setQty(l.key, q)} />
                    <span className="text-sm font-extrabold tabular-nums">{uah(l.price * l.qty)}</span>
                  </div>
                </div>
                <button onClick={() => actions.removeLine(l.key)} className="grid size-7 place-items-center self-start text-muted-foreground hover:text-destructive" aria-label={`Видалити ${l.product.name}`}>
                  <Trash2 className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="p-4">
          <Empty icon={<ShoppingBag />} title="Кошик порожній" text="Додайте товари з каталогу — вони збережуться навіть після перезавантаження сторінки." action={<Link href="/catalog" onClick={close} className={btn('primary')}>До каталогу</Link>} />
        </div>
      )}
    </Drawer>
  )
}

export function QuickView() {
  const id = useStore('quickView')
  const p = id ? getProductById(id) : undefined
  const [opts, setOpts] = useState<Record<string, string>>({})
  const [qty, setQty] = useState(1)
  useEffect(() => {
    if (p) {
      setOpts(defaultOptions(p))
      setQty(1)
    }
  }, [p])
  const close = () => actions.openQuickView(null)
  const pa = useProductActions(p ?? ({ id: '', name: '', images: [''] } as never))
  if (!p) return <Modal open={false} onClose={close} title="">{null}</Modal>
  const v = resolveVariant(p, { ...defaultOptions(p), ...opts })
  return (
    <Modal open={!!p} onClose={close} title="Швидкий перегляд" wide>
      <div className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
        <div className="relative aspect-square overflow-hidden rounded-lg border border-border bg-card">
          <Image src={v.image} alt={p.name} fill sizes="480px" className="object-contain p-4" />
          <Badges badges={p.badges} discount={discount(v)} className="absolute top-3 left-3" />
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] text-muted-foreground">{getBrand(p.brand)?.name} · Код {p.code} · Арт. {p.sku}</span>
            <h3 className="text-xl leading-tight font-extrabold text-balance">{p.name}</h3>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <Stars value={p.rating} /> {p.rating} · {p.reviews} відгуків
            </span>
          </div>
          <VariantPicker product={p} value={{ ...defaultOptions(p), ...opts }} onChange={setOpts} />
          <StockLabel stock={v.stock} />
          <Price price={v.price} oldPrice={v.oldPrice} size="lg" />
          <div className="flex gap-2">
            <Qty value={qty} onChange={setQty} size="lg" />
            <Btn size="lg" className="flex-1" disabled={v.stock === 'out'} onClick={() => { addWithToast(p, { ...defaultOptions(p), ...opts }, qty); close() }}>
              <ShoppingBag /> {v.stock === 'out' ? 'Немає в наявності' : 'Додати в кошик'}
            </Btn>
            <Btn size="icon" variant="outline" className="size-12" onClick={pa.toggleFav} aria-pressed={pa.isFav} aria-label="В обране">
              <Heart className={cn(pa.isFav && 'fill-lilac text-lilac')} />
            </Btn>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-border pt-3 text-xs">
            {p.specs.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="text-muted-foreground">{s.label}</dt>
                <dd className="font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
          <Link href={`/product/${p.slug}`} onClick={close} className="text-sm font-bold text-lilac hover:underline">
            Детальніше про товар →
          </Link>
        </div>
      </div>
    </Modal>
  )
}

export function BottomNav() {
  const pathname = usePathname()
  const { count } = useCart()
  const fav = useStore('fav')
  const user = useStore('user')
  const items = [
    { href: '/', label: 'Головна', icon: Home },
    { href: '/catalog', label: 'Каталог', icon: LayoutGrid },
    { href: '/favorites', label: 'Обране', icon: Heart, n: fav.length },
    { href: '/cart', label: 'Кошик', icon: ShoppingBag, n: count },
    { href: user ? '/account' : '/account/login', label: 'Кабінет', icon: User },
  ]
  if (pathname.startsWith('/product/') || pathname === '/cart') return null
  return (
    <nav aria-label="Нижня навігація" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <ul className="grid grid-cols-5">
        {items.map((it) => {
          const active = it.href === '/' ? pathname === '/' : pathname.startsWith(it.href)
          return (
            <li key={it.label}>
              <Link href={it.href} className={cn('flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold', active ? 'text-primary' : 'text-muted-foreground')} aria-current={active ? 'page' : undefined}>
                <span className="relative">
                  <it.icon className={cn('size-5', active && 'text-lilac')} />
                  {it.n ? <span className="absolute -top-1 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-lilac px-1 text-[9px] font-bold text-primary-foreground">{it.n}</span> : null}
                </span>
                {it.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function ProductMini({ id }: { id: string }) {
  const p = getProductById(id)
  if (!p) return null
  return (
    <Link href={`/product/${p.slug}`} className="flex items-center gap-2 text-sm">
      <span className="relative size-10 overflow-hidden rounded border border-border">
        <Image src={p.images[0]} alt="" fill sizes="40px" className="object-contain" />
      </span>
      <span className="line-clamp-1 font-semibold">{p.name}</span>
    </Link>
  )
}
