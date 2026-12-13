'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Bike, CreditCard, Lock, Package, Smartphone, Store, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { actions, useStore } from '@/lib/store'
import { useCart } from '@/lib/cart'
import { cities, npBranches } from '@/lib/data/catalog'
import { uah } from '@/lib/format'
import { Btn, btn, Empty, Field, Select, Switch, Textarea } from '@/components/kit'
import { PromoInput, Totals } from './summary'

const deliveries = [
  { id: 'np', icon: Package, label: 'Нова пошта', sub: 'Відділення або поштомат · 1–2 дні', price: 70 },
  { id: 'courier', icon: Bike, label: 'Кур’єр', sub: 'До дверей · сьогодні або завтра', price: 99 },
  { id: 'pickup', icon: Store, label: 'Самовивіз з аптеки', sub: 'Сьогодні після 18:00', price: 0 },
]
const payments = [
  { id: 'card', icon: CreditCard, label: 'Карткою онлайн', sub: 'Visa, Mastercard' },
  { id: 'wallet', icon: Smartphone, label: 'Apple Pay / Google Pay', sub: 'Швидко та безпечно' },
  { id: 'cod', icon: Wallet, label: 'При отриманні', sub: 'Комісія перевізника 20 ₴ + 2%' },
]

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-4 md:p-5" aria-labelledby={`step-${n}`}>
      <h2 id={`step-${n}`} className="mb-4 flex items-center gap-2.5 text-base font-extrabold">
        <span className="grid size-6 place-items-center rounded-full bg-primary font-mono text-xs text-primary-foreground">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Option({ checked, onSelect, icon: Icon, label, sub, right, name }: { checked: boolean; onSelect: () => void; icon: typeof Package; label: string; sub: string; right?: string; name: string }) {
  return (
    <label className={cn('flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors', checked ? 'border-primary bg-mint-soft/60 ring-1 ring-primary' : 'border-border hover:border-primary/40')}>
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="sr-only" />
      <Icon className={cn('size-5 shrink-0', checked ? 'text-primary' : 'text-muted-foreground')} />
      <span className="flex flex-1 flex-col">
        <span className="text-sm font-bold">{label}</span>
        <span className="text-xs text-muted-foreground">{sub}</span>
      </span>
      {right && <span className="text-sm font-semibold tabular-nums">{right}</span>}
    </label>
  )
}

export function Checkout() {
  const cart = useCart()
  const user = useStore('user')
  const city0 = useStore('city')
  const balance = useStore('bonuses')
  const router = useRouter()
  const [delivery, setDelivery] = useState('np')
  const [payment, setPayment] = useState('card')
  const [city, setCity] = useState(city0)
  const [useBonus, setUseBonus] = useState(false)
  const [noCall, setNoCall] = useState(true)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)

  if (!cart.lines.length)
    return <Empty icon={<Package />} title="Немає товарів для оформлення" text="Додайте товари в кошик, щоб оформити замовлення." action={<Link href="/catalog" className={btn('primary', 'lg')}>До каталогу</Link>} />

  const d = deliveries.find((x) => x.id === delivery)!
  const bonuses = useBonus ? Math.min(balance, Math.floor((cart.subtotal - cart.promoDiscount) * 0.3)) : 0

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (k: string) => String(f.get(k) ?? '').trim()
    const er: Record<string, string> = {}
    if (get('name').length < 2) er.name = 'Вкажіть ім’я'
    if (get('surname').length < 2) er.surname = 'Вкажіть прізвище'
    if (get('phone').replace(/\D/g, '').length < 10) er.phone = 'Невірний формат телефону'
    if (get('email') && !/^\S+@\S+\.\S+$/.test(get('email'))) er.email = 'Невірний email'
    if (delivery === 'courier' && get('address').length < 5) er.address = 'Вкажіть адресу доставки'
    if (!f.get('agree')) er.agree = 'Потрібна згода з умовами'
    setErrors(er)
    if (Object.keys(er).length) {
      document.querySelector<HTMLElement>(`[name="${Object.keys(er)[0]}"]`)?.focus()
      return
    }
    setBusy(true)
    const id = `LK-${String(Date.now()).slice(-6)}`
    setTimeout(() => {
      if (bonuses) actions.spendBonuses(bonuses)
      actions.clearCart()
      router.push(`/checkout/success?id=${id}&d=${delivery}`)
    }, 900)
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 lg:grid-cols-[1fr_380px]">
      <div className="flex flex-col gap-3">
        {!user && (
          <p className="rounded-lg bg-lilac-soft px-4 py-3 text-sm">
            Вже купували у нас? <Link href="/account/login?next=/checkout" className="font-bold text-lilac underline-offset-2 hover:underline">Увійдіть</Link>, щоб заповнити дані автоматично та отримати бонуси.
          </p>
        )}
        <Step n={1} title="Контактні дані">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Ім’я" name="name" autoComplete="given-name" defaultValue={user?.name.split(' ')[0]} error={errors.name} />
            <Field label="Прізвище" name="surname" autoComplete="family-name" defaultValue={user?.name.split(' ')[1]} error={errors.surname} />
            <Field label="Телефон" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+380 __ ___ __ __" defaultValue={user?.phone} error={errors.phone} />
            <Field label="Email (для чека)" name="email" type="email" autoComplete="email" defaultValue={user?.email} error={errors.email} />
          </div>
        </Step>
        <Step n={2} title="Доставка">
          <div className="flex flex-col gap-3">
            <Select label="Місто" name="city" value={city} onChange={(e) => setCity(e.target.value)} options={cities.map((c) => ({ value: c, label: c }))} className="sm:max-w-xs" />
            <div className="grid gap-2">
              {deliveries.map((x) => (
                <Option key={x.id} name="delivery" checked={delivery === x.id} onSelect={() => setDelivery(x.id)} icon={x.icon} label={x.label} sub={x.sub} right={cart.freeShip || !x.price ? 'Безкоштовно' : uah(x.price)} />
              ))}
            </div>
            {delivery === 'np' && <Select label="Відділення" name="branch" options={npBranches(city).map((b) => ({ value: b, label: b }))} />}
            {delivery === 'pickup' && <Select label="Аптека" name="branch" options={[`${city}, Аптека Likora, вул. Хрещатик, 22`, `${city}, Аптека-партнер №14, просп. Перемоги, 5`].map((b) => ({ value: b, label: b }))} />}
            {delivery === 'courier' && (
              <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
                <Field label="Вулиця, будинок" name="address" autoComplete="street-address" error={errors.address} />
                <Field label="Квартира" name="flat" />
              </div>
            )}
          </div>
        </Step>
        <Step n={3} title="Оплата">
          <div className="grid gap-2">
            {payments.map((x) => (
              <Option key={x.id} name="payment" checked={payment === x.id} onSelect={() => setPayment(x.id)} icon={x.icon} label={x.label} sub={x.sub} />
            ))}
          </div>
          {balance > 0 && <div className="mt-3 border-t border-border"><Switch checked={useBonus} onChange={setUseBonus} label={`Списати бонуси (доступно ${balance})`} desc="До 30% вартості замовлення" /></div>}
        </Step>
        <Step n={4} title="Коментар">
          <Textarea label="Побажання до замовлення" name="comment" rows={3} placeholder="Наприклад: зателефонуйте за годину до доставки" />
          <div className="mt-2"><Switch checked={noCall} onChange={setNoCall} label="Не телефонувати для підтвердження" desc="Надішлемо SMS зі статусом" /></div>
        </Step>
      </div>

      <aside className="flex h-fit flex-col gap-4 rounded-xl border border-border bg-card p-4 lg:sticky lg:top-32">
        <h2 className="text-lg font-extrabold">Замовлення</h2>
        <ul className="flex max-h-60 flex-col gap-2.5 overflow-y-auto">
          {cart.lines.map((l) => (
            <li key={l.key} className="flex items-center gap-3">
              <span className="relative size-12 shrink-0 rounded-md bg-background"><Image src={l.image} alt="" fill sizes="48px" className="object-contain p-1" /><span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{l.qty}</span></span>
              <span className="line-clamp-2 flex-1 text-xs leading-snug font-semibold">{l.product.name}</span>
              <span className="text-sm font-bold tabular-nums">{uah(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>
        <Link href="/cart" className="-mt-2 text-xs font-semibold text-lilac hover:underline">Змінити кошик</Link>
        <PromoInput cart={cart} />
        <Totals cart={cart} shipping={d.price} bonuses={bonuses} />
        <label className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <input type="checkbox" name="agree" defaultChecked className="mt-0.5 size-4 accent-[var(--primary)]" />
          <span>Погоджуюсь з <Link href="/offer" className="underline">умовами оферти</Link> та <Link href="/privacy" className="underline">політикою конфіденційності</Link></span>
        </label>
        {errors.agree && <p className="-mt-2 text-xs text-destructive">{errors.agree}</p>}
        <Btn type="submit" size="lg" loading={busy}>{payment === 'cod' ? 'Підтвердити замовлення' : 'Оплатити'}</Btn>
        <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground"><Lock className="size-3" /> Дані захищені шифруванням</p>
      </aside>
    </form>
  )
}
