'use client'

import { useState } from 'react'
import { Check as CheckIcon, Tag, X } from 'lucide-react'
import { actions } from '@/lib/store'
import { promoCodes } from '@/lib/data/catalog'
import { uah } from '@/lib/format'
import type { useCart } from '@/lib/cart'
import { Btn } from '@/components/kit'

type Cart = ReturnType<typeof useCart>

export function PromoInput({ cart }: { cart: Cart }) {
  const [v, setV] = useState('')
  const [err, setErr] = useState('')
  if (cart.promo && cart.code)
    return (
      <div className="flex items-center justify-between gap-2 rounded-md bg-mint-soft px-3 py-2 text-sm">
        <span className="flex items-center gap-2 font-semibold text-primary"><CheckIcon className="size-4" /> {cart.promo} · {cart.code.label}</span>
        <button onClick={() => actions.setPromo(null)} aria-label="Видалити промокод" className="text-muted-foreground hover:text-foreground"><X className="size-4" /></button>
      </div>
    )
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const code = v.trim().toUpperCase()
        const c = promoCodes[code]
        if (!c) return setErr('Промокод не знайдено або термін дії закінчився')
        if (c.min && cart.subtotal < c.min) return setErr(`Діє для замовлень від ${uah(c.min)}`)
        setErr('')
        actions.setPromo(code)
        actions.toast({ title: 'Промокод застосовано', text: c.label, tone: 'ok' })
      }}
      className="flex flex-col gap-1"
    >
      <div className="flex gap-2">
        <label htmlFor="promo" className="sr-only">Промокод</label>
        <div className="relative flex-1">
          <Tag className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input id="promo" value={v} onChange={(e) => setV(e.target.value)} placeholder="Промокод" className="h-10 w-full rounded-md border border-input bg-card pr-3 pl-9 text-sm uppercase outline-none placeholder:normal-case focus:border-primary" aria-invalid={!!err} />
        </div>
        <Btn type="submit" variant="outline">Застосувати</Btn>
      </div>
      {err ? <p className="text-xs text-destructive">{err}</p> : <p className="text-[11px] text-muted-foreground">Спробуйте LIKORA10, WELCOME150 або FREESHIP</p>}
    </form>
  )
}

export function Totals({ cart, shipping, bonuses = 0 }: { cart: Cart; shipping?: number | null; bonuses?: number }) {
  const ship = cart.freeShip ? 0 : shipping ?? null
  const total = Math.max(0, cart.subtotal - cart.promoDiscount - bonuses + (ship ?? 0))
  return (
    <dl className="flex flex-col gap-2 text-sm">
      <div className="flex justify-between"><dt className="text-muted-foreground">Товари ({cart.count})</dt><dd className="tabular-nums">{uah(cart.subtotal + cart.saved)}</dd></div>
      {cart.saved > 0 && <div className="flex justify-between text-lilac"><dt>Знижка</dt><dd className="tabular-nums">−{uah(cart.saved)}</dd></div>}
      {cart.promoDiscount > 0 && <div className="flex justify-between text-lilac"><dt>Промокод</dt><dd className="tabular-nums">−{uah(cart.promoDiscount)}</dd></div>}
      {bonuses > 0 && <div className="flex justify-between text-lilac"><dt>Бонуси</dt><dd className="tabular-nums">−{uah(bonuses)}</dd></div>}
      <div className="flex justify-between"><dt className="text-muted-foreground">Доставка</dt><dd className="tabular-nums">{ship === 0 ? <span className="font-semibold text-primary">Безкоштовно</span> : ship == null ? 'за тарифами перевізника' : uah(ship)}</dd></div>
      <div className="mt-1 flex items-baseline justify-between border-t border-border pt-3">
        <dt className="font-bold">До сплати</dt>
        <dd className="text-2xl font-extrabold tracking-tight tabular-nums">{uah(total)}</dd>
      </div>
      <p className="text-right text-xs text-primary">+{Math.round(total * 0.05)} бонусів після отримання</p>
    </dl>
  )
}
