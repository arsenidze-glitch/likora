'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Bell, Coins, GitCompareArrows, Heart, MapPin, Share2, ShieldCheck, Store, Truck, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { actions, useStore } from '@/lib/store'
import { defaultOptions, discount, getBrand, resolveVariant } from '@/lib/data/api'
import { uah } from '@/lib/format'
import type { Product } from '@/lib/types'
import { Badges, Btn, Field, Modal, Price, Qty, Stars, StockLabel } from '@/components/kit'
import { Gallery } from './gallery'
import { VariantPicker } from './variant-picker'
import { Questions, Reviews } from './reviews'

const tabs = ['Опис', 'Характеристики', 'Відгуки', 'Питання', 'Доставка і оплата'] as const

export function ProductView({ product: p }: { product: Product }) {
  const [opts, setOpts] = useState(() => defaultOptions(p))
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState<(typeof tabs)[number]>('Опис')
  const [oneClick, setOneClick] = useState(false)
  const [notify, setNotify] = useState(false)
  const fav = useStore('fav').includes(p.id)
  const cmp = useStore('compare').includes(p.id)
  const city = useStore('city')
  const v = resolveVariant(p, opts)
  const brand = getBrand(p.brand)
  const off = discount(v)
  const canBuy = v.stock !== 'out'
  const images = v.image !== p.images[0] ? [v.image, ...p.images.filter((i) => i !== v.image)] : p.images

  useEffect(() => actions.pushRecent(p.id), [p.id])

  const add = () => {
    actions.addToCart(p.id, opts, qty)
    actions.toast({ title: 'Додано в кошик', text: p.name, image: v.image, href: '/cart', tone: 'ok' })
  }
  const share = async () => {
    const url = window.location.href
    if (navigator.share) await navigator.share({ title: p.name, url }).catch(() => {})
    else {
      await navigator.clipboard.writeText(url)
      actions.toast({ title: 'Посилання скопійовано', tone: 'info' })
    }
  }
  const openTab = (t: (typeof tabs)[number]) => {
    setTab(t)
    document.getElementById('product-tabs')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_300px]">
        <Gallery images={images} name={p.name} video={p.video}>
          <Badges badges={p.badges} discount={off} className="absolute top-3 left-3" />
        </Gallery>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            {brand && <Link href={`/brands/${brand.slug}`} className="w-fit font-mono text-xs font-semibold tracking-wider text-lilac uppercase hover:underline">{brand.name}</Link>}
            <h1 className="text-2xl leading-tight font-extrabold tracking-tight text-balance md:text-3xl">{p.name}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <button onClick={() => openTab('Відгуки')} className="flex items-center gap-1.5 hover:text-foreground">
                <Stars value={p.rating} /> <b className="text-foreground">{p.rating.toFixed(1)}</b> · {p.reviews} відгуків
              </button>
              <button onClick={() => openTab('Питання')} className="hover:text-foreground">3 питання</button>
              <span className="font-mono">Код: {p.code}</span>
            </div>
          </div>

          <VariantPicker product={p} value={opts} onChange={setOpts} />

          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 rounded-lg bg-card p-3 text-xs ring-1 ring-border">
            {p.specs.slice(0, 6).map((s) => (
              <li key={s.label} className="flex flex-col">
                <span className="text-muted-foreground">{s.label}</span>
                <span className="font-semibold">{s.value}</span>
              </li>
            ))}
          </ul>
          <button onClick={() => openTab('Характеристики')} className="-mt-2 w-fit text-xs font-semibold text-lilac hover:underline">Усі характеристики</button>
        </div>

        <aside className="flex flex-col gap-3 lg:col-span-2 xl:col-span-1" aria-label="Купівля">
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 xl:sticky xl:top-32">
            <div className="flex items-start justify-between gap-2">
              <StockLabel stock={v.stock} />
              <div className="flex gap-1">
                <Btn variant="ghost" size="icon-sm" aria-label={fav ? 'Прибрати з обраного' : 'В обране'} aria-pressed={fav} onClick={() => actions.toggleFav(p.id)}>
                  <Heart className={cn(fav && 'fill-lilac text-lilac')} />
                </Btn>
                <Btn variant="ghost" size="icon-sm" aria-label="Порівняти" aria-pressed={cmp} onClick={() => actions.toggleCompare(p.id)}>
                  <GitCompareArrows className={cn(cmp && 'text-lilac')} />
                </Btn>
                <Btn variant="ghost" size="icon-sm" aria-label="Поділитися" onClick={share}><Share2 /></Btn>
              </div>
            </div>
            <div>
              <Price price={v.price} oldPrice={v.oldPrice} size="xl" />
              {v.oldPrice && <p className="mt-1 text-xs font-semibold text-lilac">Економія {uah(v.oldPrice - v.price)}</p>}
            </div>
            <p className="flex items-center gap-1.5 rounded-md bg-mint-soft px-2.5 py-1.5 text-xs font-semibold text-primary">
              <Coins className="size-3.5" /> +{Math.round(v.price * 0.05)} бонусів на рахунок Likora Club
            </p>
            {canBuy ? (
              <>
                <div className="flex gap-2">
                  <Qty value={qty} onChange={setQty} size="lg" />
                  <Btn size="lg" className="flex-1" onClick={add}>У кошик</Btn>
                </div>
                <Btn variant="outline" size="lg" onClick={() => setOneClick(true)}><Zap /> Купити в 1 клік</Btn>
              </>
            ) : (
              <Btn variant="soft" size="lg" onClick={() => setNotify(true)}><Bell /> Повідомити про надходження</Btn>
            )}
            <ul className="flex flex-col gap-2.5 border-t border-dashed border-border pt-3 text-xs">
              <li className="flex items-center gap-1.5 font-semibold"><MapPin className="size-3.5 text-lilac" /> Доставка в м. {city}</li>
              <li className="flex items-start gap-2"><Truck className="mt-0.5 size-4 shrink-0 text-muted-foreground" /><span><b>Нова пошта</b> — завтра, від 70 ₴<br /><span className="text-muted-foreground">безкоштовно від 1200 ₴</span></span></li>
              <li className="flex items-start gap-2"><Store className="mt-0.5 size-4 shrink-0 text-muted-foreground" /><span><b>Самовивіз з аптеки</b> — сьогодні після 18:00, безкоштовно</span></li>
              <li className="flex items-start gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-muted-foreground" /><span>{p.attrs['Гарантія'] ? `Гарантія ${p.attrs['Гарантія']}` : 'Оригінал від офіційного дистриб’ютора'}</span></li>
            </ul>
          </div>
        </aside>
      </div>

      <section id="product-tabs" className="mt-8 scroll-mt-28">
        <div role="tablist" aria-label="Інформація про товар" className="scrollbar-none sticky top-[104px] z-20 -mx-3 flex gap-1 overflow-x-auto border-b border-border bg-background px-3 lg:top-[118px] lg:mx-0 lg:px-0">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn('-mb-px shrink-0 border-b-2 px-3 py-3 text-sm font-bold transition-colors', tab === t ? 'border-lilac text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground')}>
              {t}
              {t === 'Відгуки' && <span className="ml-1 font-mono text-xs text-muted-foreground">{p.reviews}</span>}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="py-6">
          {tab === 'Опис' && (
            <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
              <div className="flex max-w-3xl flex-col gap-3 text-[15px] leading-relaxed text-pretty">
                {p.description.map((d, k) => <p key={k}>{d}</p>)}
              </div>
              <div className="h-fit rounded-xl bg-lilac-soft p-4 text-sm leading-relaxed">
                <p className="font-bold text-lilac">Важливо</p>
                <p className="mt-1 text-muted-foreground">Перед застосуванням ознайомтеся з інструкцією або проконсультуйтеся з лікарем. Самолікування може бути шкідливим для вашого здоров’я.</p>
              </div>
            </div>
          )}
          {tab === 'Характеристики' && (
            <dl className="grid max-w-3xl overflow-hidden rounded-xl border border-border">
              {[...p.specs, { label: 'Виробник', value: brand?.name ?? '' }, { label: 'Країна', value: brand?.country ?? '' }, { label: 'Артикул', value: p.sku }].map((s, k) => (
                <div key={s.label} className={cn('grid grid-cols-[1fr_1.4fr] gap-4 px-4 py-2.5 text-sm', k % 2 ? 'bg-card' : 'bg-secondary/50')}>
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {tab === 'Відгуки' && <Reviews product={p} />}
          {tab === 'Питання' && <Questions />}
          {tab === 'Доставка і оплата' && (
            <div className="grid max-w-4xl gap-3 md:grid-cols-3">
              {[
                ['Нова пошта', 'У відділення, поштомат або кур’єром. 1–2 дні, від 70 ₴.'],
                ['Кур’єр Likora', 'Київ, Львів, Дніпро — у день замовлення до 21:00, 99 ₴.'],
                ['Самовивіз', 'З 640 аптек-партнерів. Безкоштовно, бронь 3 дні.'],
                ['Оплата карткою', 'Visa, Mastercard, Apple Pay, Google Pay.'],
                ['Накладений платіж', 'Оплата при отриманні, комісія перевізника.'],
                ['Оплата частинами', 'До 4 платежів без переплат від monobank та ПриватБанку.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-border bg-card p-4">
                  <p className="text-sm font-bold">{t}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {canBuy && (
        <div className="fixed inset-x-0 bottom-16 z-30 flex items-center gap-3 border-t border-border bg-card/95 px-3 py-2 backdrop-blur lg:hidden">
          <Price price={v.price} oldPrice={v.oldPrice} size="md" className="flex-col gap-0" />
          <Btn className="ml-auto flex-1" size="lg" onClick={add}>У кошик</Btn>
        </div>
      )}

      <Modal open={oneClick} onClose={() => setOneClick(false)} title="Купити в 1 клік">
        <form
          className="flex flex-col gap-3 p-5"
          onSubmit={(e) => {
            e.preventDefault()
            const phone = String(new FormData(e.currentTarget).get('phone') ?? '').replace(/\D/g, '')
            if (phone.length < 10) return actions.toast({ title: 'Вкажіть коректний номер', tone: 'err' })
            setOneClick(false)
            actions.toast({ title: 'Заявку прийнято', text: 'Фармацевт зателефонує протягом 10 хвилин', tone: 'ok' })
          }}
        >
          <p className="text-sm text-muted-foreground">{p.name} · {qty} шт. · <b className="text-foreground">{uah(v.price * qty)}</b></p>
          <Field label="Номер телефону" name="phone" type="tel" inputMode="tel" placeholder="+380 __ ___ __ __" autoComplete="tel" required />
          <Btn type="submit" size="lg">Підтвердити</Btn>
          <p className="text-[11px] text-muted-foreground">Ми передзвонимо, уточнимо доставку та оплату.</p>
        </form>
      </Modal>
      <Modal open={notify} onClose={() => setNotify(false)} title="Повідомити про надходження">
        <form className="flex flex-col gap-3 p-5" onSubmit={(e) => { e.preventDefault(); setNotify(false); actions.toast({ title: 'Ми повідомимо вас', text: 'Щойно товар з’явиться', tone: 'ok' }) }}>
          <Field label="Email" name="email" type="email" autoComplete="email" required />
          <Btn type="submit" size="lg">Підписатися</Btn>
        </form>
      </Modal>
    </>
  )
}
