'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Coins, Heart, LogOut, Package, RotateCcw, User as UserIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { actions, useStore } from '@/lib/store'
import { demoOrders } from '@/lib/data/content'
import { getProductById } from '@/lib/data/api'
import { date, uah } from '@/lib/format'
import { Accordion, Btn, btn, Field } from '@/components/kit'

const nav = [
  { href: '/account', label: 'Профіль', icon: UserIcon },
  { href: '/account/orders', label: 'Замовлення', icon: Package },
  { href: '/account/bonuses', label: 'Бонуси', icon: Coins },
  { href: '/favorites', label: 'Обране', icon: Heart },
]

const statusMeta: Record<string, { label: string; cls: string }> = {
  new: { label: 'Нове', cls: 'bg-secondary text-foreground' },
  processing: { label: 'Комплектується', cls: 'bg-lilac-soft text-lilac' },
  shipped: { label: 'В дорозі', cls: 'bg-lilac-soft text-lilac' },
  delivered: { label: 'Отримано', cls: 'bg-mint-soft text-primary' },
  cancelled: { label: 'Скасовано', cls: 'bg-secondary text-muted-foreground' },
}

export function AccountShell({ children }: { children: React.ReactNode }) {
  const user = useStore('user')
  const path = usePathname()
  if (!user)
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center">
        <UserIcon className="size-10 text-lilac" />
        <h2 className="text-xl font-extrabold">Увійдіть в особистий кабінет</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">Історія замовлень, бонуси Likora Club та персональні рекомендації.</p>
        <div className="flex gap-2">
          <Link href={`/account/login?next=${path}`} className={btn('primary', 'lg')}>Увійти</Link>
          <Link href="/account/register" className={btn('outline', 'lg')}>Реєстрація</Link>
        </div>
      </div>
    )
  return (
    <div className="grid gap-5 md:grid-cols-[220px_1fr]">
      <nav aria-label="Кабінет" className="scrollbar-none flex gap-1 overflow-x-auto md:flex-col">
        <div className="mb-2 hidden flex-col rounded-xl bg-primary p-4 text-primary-foreground md:flex">
          <span className="text-sm font-bold">{user.name}</span>
          <span className="text-xs opacity-75">{user.email}</span>
        </div>
        {nav.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} className={cn('flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2 text-sm font-semibold', path === href ? 'bg-mint-soft text-primary' : 'hover:bg-secondary')}>
            <Icon className="size-4" /> {label}
          </Link>
        ))}
        <button onClick={() => { actions.logout(); actions.toast({ title: 'Ви вийшли з акаунта', tone: 'info' }) }} className="flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-semibold text-muted-foreground hover:bg-secondary">
          <LogOut className="size-4" /> Вийти
        </button>
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export function Profile() {
  const user = useStore('user')
  const [saved, setSaved] = useState(false)
  if (!user) return null
  return (
    <form
      className="flex max-w-xl flex-col gap-3 rounded-xl border border-border bg-card p-5"
      onSubmit={(e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        actions.login({ name: String(f.get('name')), email: String(f.get('email')), phone: String(f.get('phone')) })
        setSaved(true)
        actions.toast({ title: 'Профіль збережено', tone: 'ok' })
      }}
    >
      <h2 className="text-lg font-extrabold">Особисті дані</h2>
      <Field label="Ім’я та прізвище" name="name" defaultValue={user.name} autoComplete="name" />
      <Field label="Email" name="email" type="email" defaultValue={user.email} autoComplete="email" />
      <Field label="Телефон" name="phone" type="tel" defaultValue={user.phone} autoComplete="tel" />
      <Btn type="submit" className="w-fit">{saved ? 'Збережено' : 'Зберегти'}</Btn>
    </form>
  )
}

export function Orders() {
  return (
    <div className="flex flex-col gap-3">
      {demoOrders.map((o, i) => {
        const s = statusMeta[o.status] ?? statusMeta.new
        return (
          <Accordion
            key={o.id}
            defaultOpen={i === 0}
            className="rounded-xl border border-border bg-card px-4"
            title={<span className="flex flex-wrap items-center gap-x-3 gap-y-1"><span className="font-mono">№ {o.id}</span><span className="text-xs font-normal text-muted-foreground">{date(o.date)}</span><span className={cn('rounded-full px-2 py-0.5 text-[11px] font-bold', s.cls)}>{s.label}</span></span>}
            meta={<span className="font-bold tabular-nums">{uah(o.total)}</span>}
          >
            <div className="grid gap-4 pb-4 md:grid-cols-[1fr_240px]">
              <ul className="flex flex-col gap-2">
                {o.lines.map((l) => {
                  const p = getProductById(l.productId)
                  if (!p) return null
                  return (
                    <li key={l.productId} className="flex items-center gap-3">
                      <span className="relative size-12 shrink-0 rounded-md bg-background"><Image src={p.images[0]} alt="" fill sizes="48px" className="object-contain p-1" /></span>
                      <Link href={`/product/${p.slug}`} className="line-clamp-1 flex-1 text-sm font-semibold hover:text-lilac">{p.name}</Link>
                      <span className="text-xs text-muted-foreground">{l.qty} × {uah(l.price)}</span>
                    </li>
                  )
                })}
                <dl className="mt-2 grid gap-1 text-xs">
                  <div><dt className="inline text-muted-foreground">Доставка: </dt><dd className="inline">{o.delivery}, {o.address}</dd></div>
                  <div><dt className="inline text-muted-foreground">Оплата: </dt><dd className="inline">{o.payment}</dd></div>
                  {o.ttn && <div><dt className="inline text-muted-foreground">ТТН: </dt><dd className="inline font-mono">{o.ttn}</dd></div>}
                </dl>
              </ul>
              <div className="flex flex-col gap-3">
                <ol className="flex flex-col gap-2">
                  {o.timeline.map((t) => (
                    <li key={t.label} className="flex items-start gap-2 text-xs">
                      <span className={cn('mt-1 size-2 shrink-0 rounded-full', t.done ? 'bg-mint' : 'bg-border')} />
                      <span className={cn(!t.done && 'text-muted-foreground')}>{t.label}{t.date && <span className="block text-muted-foreground">{date(t.date)}</span>}</span>
                    </li>
                  ))}
                </ol>
                <Btn
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    o.lines.forEach((l) => actions.addToCart(l.productId, l.options ?? {}, l.qty))
                    actions.toast({ title: 'Товари додано в кошик', href: '/cart', tone: 'ok' })
                  }}
                >
                  <RotateCcw /> Повторити замовлення
                </Btn>
              </div>
            </div>
          </Accordion>
        )
      })}
    </div>
  )
}

export function Bonuses() {
  const b = useStore('bonuses')
  const levels = [{ n: 'Base', from: 0, pct: 3 }, { n: 'Care', from: 5000, pct: 5 }, { n: 'Premium', from: 15000, pct: 7 }]
  const spent = 8740
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-primary p-5 text-primary-foreground">
          <p className="text-xs font-semibold opacity-75">Доступно бонусів</p>
          <p className="mt-1 text-4xl font-extrabold tracking-tight tabular-nums">{b}</p>
          <p className="mt-2 text-xs opacity-75">1 бонус = 1 ₴ · до 30% вартості замовлення</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold text-muted-foreground">Рівень Likora Club</p>
          <p className="mt-1 text-2xl font-extrabold text-lilac">Care · 5%</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-lilac" style={{ width: `${(spent / 15000) * 100}%` }} /></div>
          <p className="mt-2 text-xs text-muted-foreground">Ще {uah(15000 - spent)} до рівня Premium</p>
        </div>
      </div>
      <ul className="grid gap-2 sm:grid-cols-3">
        {levels.map((l) => (
          <li key={l.n} className="rounded-xl border border-border bg-card p-4">
            <p className="font-bold">{l.n}</p>
            <p className="text-2xl font-extrabold text-primary">{l.pct}%</p>
            <p className="text-xs text-muted-foreground">від {uah(l.from)} покупок</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const router = useRouter()
  const next = useSearchParams().get('next') || '/account'
  const [err, setErr] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  return (
    <form
      noValidate
      className="mx-auto flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-border bg-card p-6"
      onSubmit={(e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        const g = (k: string) => String(f.get(k) ?? '').trim()
        const er: Record<string, string> = {}
        if (!/^\S+@\S+\.\S+$/.test(g('email'))) er.email = 'Невірний email'
        if (g('password').length < 6) er.password = 'Мінімум 6 символів'
        if (mode === 'register' && g('name').length < 2) er.name = 'Вкажіть ім’я'
        setErr(er)
        if (Object.keys(er).length) return
        setBusy(true)
        setTimeout(() => {
          actions.login({ name: g('name') || g('email').split('@')[0], email: g('email'), phone: g('phone') })
          actions.toast({ title: mode === 'login' ? 'З поверненням!' : 'Вітаємо в Likora Club', text: mode === 'register' ? '+150 бонусів за реєстрацію' : undefined, tone: 'ok' })
          router.push(next)
        }, 600)
      }}
    >
      <h1 className="text-2xl font-extrabold tracking-tight">{mode === 'login' ? 'Вхід' : 'Реєстрація'}</h1>
      {mode === 'register' && <Field label="Ім’я та прізвище" name="name" autoComplete="name" error={err.name} />}
      <Field label="Email" name="email" type="email" autoComplete="email" error={err.email} />
      {mode === 'register' && <Field label="Телефон" name="phone" type="tel" autoComplete="tel" />}
      <Field label="Пароль" name="password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} error={err.password} />
      <Btn type="submit" size="lg" loading={busy}>{mode === 'login' ? 'Увійти' : 'Створити акаунт'}</Btn>
      <p className="text-center text-sm text-muted-foreground">
        {mode === 'login' ? <>Немає акаунта? <Link href="/account/register" className="font-bold text-lilac hover:underline">Зареєструватися</Link></> : <>Вже є акаунт? <Link href="/account/login" className="font-bold text-lilac hover:underline">Увійти</Link></>}
      </p>
      <p className="rounded-md bg-secondary px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">Демо-режим: дані зберігаються лише у вашому браузері.</p>
    </form>
  )
}
