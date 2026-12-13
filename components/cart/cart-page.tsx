'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { actions } from '@/lib/store'
import { useCart } from '@/lib/cart'
import { companions, getProducts } from '@/lib/data/api'
import { goods } from '@/lib/format'
import { btn, Empty, Price, Qty, StockLabel } from '@/components/kit'
import { FreeShipBar } from '@/components/layout/overlays'
import { ProductRail, RecentRail } from '@/components/product/collections'
import { PromoInput, Totals } from './summary'

export function CartPage() {
  const cart = useCart()
  if (!cart.lines.length)
    return (
      <div className="flex flex-col gap-8">
        <Empty icon={<ShoppingBag />} title="Кошик порожній" text="Додайте товари з каталогу — ми збережемо їх, навіть якщо ви закриєте вкладку." action={<Link href="/catalog" className={btn('primary', 'lg')}>Перейти до каталогу</Link>} />
        <ProductRail products={getProducts().filter((p) => p.badges.includes('hit'))} title="Можливо, вам знадобиться" />
        <RecentRail />
      </div>
    )
  const ids = new Set(cart.lines.map((l) => l.product.id))
  const extra = [...new Map(cart.lines.flatMap((l) => companions(l.product, 6)).filter((p) => !ids.has(p.id)).map((p) => [p.id, p])).values()]
  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{goods(cart.count)}</p>
            <button onClick={() => { actions.clearCart(); actions.toast({ title: 'Кошик очищено', tone: 'info' }) }} className="text-xs font-semibold text-muted-foreground hover:text-destructive">Очистити кошик</button>
          </div>
          <FreeShipBar subtotal={cart.subtotal} />
          <ul className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
            {cart.lines.map((l) => (
              <li key={l.key} className="grid grid-cols-[80px_1fr] gap-3 p-3 sm:grid-cols-[96px_1fr_auto] sm:gap-4 sm:p-4">
                <Link href={`/product/${l.product.slug}`} className="relative aspect-square overflow-hidden rounded-md bg-background">
                  <Image src={l.image} alt="" fill sizes="96px" className="object-contain p-1.5" />
                </Link>
                <div className="flex min-w-0 flex-col gap-1">
                  <Link href={`/product/${l.product.slug}`} className="line-clamp-2 text-sm leading-snug font-bold hover:text-lilac">{l.product.name}</Link>
                  {l.labels.length > 0 && <p className="text-xs text-muted-foreground">{l.labels.join(' · ')}</p>}
                  <StockLabel stock={l.stock} />
                  <div className="mt-auto flex gap-3 pt-1">
                    <button onClick={() => { actions.toggleFav(l.product.id); actions.removeLine(l.key) }} className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-lilac"><Heart className="size-3.5" /> Відкласти</button>
                    <button onClick={() => actions.removeLine(l.key)} className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-destructive"><Trash2 className="size-3.5" /> Видалити</button>
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:flex-col sm:items-end">
                  <Qty value={l.qty} onChange={(q) => actions.setQty(l.key, q)} size="sm" />
                  <div className="text-right">
                    <Price price={l.price * l.qty} oldPrice={l.oldPrice ? l.oldPrice * l.qty : undefined} size="md" className="justify-end" />
                    {l.qty > 1 && <p className="text-[11px] text-muted-foreground">{l.price} ₴ / шт.</p>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <aside className="flex h-fit flex-col gap-4 rounded-xl border border-border bg-card p-4 lg:sticky lg:top-32">
          <h2 className="text-lg font-extrabold">Ваше замовлення</h2>
          <PromoInput cart={cart} />
          <Totals cart={cart} />
          <Link href="/checkout" className={btn('primary', 'lg')}>Оформити замовлення</Link>
          <p className="text-center text-[11px] leading-relaxed text-muted-foreground">Реєстрація не обов’язкова. Оплата карткою, Apple Pay або при отриманні.</p>
        </aside>
      </div>
      {extra.length > 0 && <ProductRail products={extra} title="Не забудьте додати" kicker="Часто купують разом" />}
    </div>
  )
}
