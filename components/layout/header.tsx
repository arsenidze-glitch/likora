'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Activity, Baby, BarChart3, ChevronDown, ChevronRight, Droplets, Heart, LayoutGrid, MapPin, Menu, Phone, Pill, Search, ShoppingBag, Sparkles, Sun, User, X, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { actions, useStore } from '@/lib/store'
import { useCart } from '@/lib/cart'
import { getCategories } from '@/lib/data/api'
import { cities, quickLinks } from '@/lib/data/catalog'
import { uah } from '@/lib/format'
import { Logo } from './logo'
import { SearchBox } from './search-box'
import { Accordion, Drawer } from '@/components/kit'

export const catIcons: Record<string, LucideIcon> = { pill: Pill, sun: Sun, sparkles: Sparkles, activity: Activity, baby: Baby, droplets: Droplets }

function CountDot({ n }: { n: number }) {
  if (!n) return null
  return <span className="absolute -top-1 -right-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-lilac px-1 text-[10px] font-bold text-primary-foreground tabular-nums">{n}</span>
}

function MegaMenu({ onClose }: { onClose: () => void }) {
  const cats = getCategories()
  const [active, setActive] = useState(cats[0].slug)
  const cat = cats.find((c) => c.slug === active)!
  return (
    <div className="absolute inset-x-0 top-full z-40 hidden border-t border-border bg-card shadow-2xl animate-in fade-in-0 slide-in-from-top-1 lg:block" onMouseLeave={onClose}>
      <div className="container-x grid grid-cols-[260px_1fr_280px] gap-0 py-0">
        <ul className="border-r border-border py-3">
          {cats.map((c) => {
            const Icon = catIcons[c.icon]
            return (
              <li key={c.slug}>
                <Link
                  href={`/catalog/${c.slug}`}
                  onMouseEnter={() => setActive(c.slug)}
                  onFocus={() => setActive(c.slug)}
                  onClick={onClose}
                  className={cn('flex items-center gap-3 rounded-l-md px-3 py-2.5 text-sm font-semibold transition-colors', active === c.slug ? 'bg-mint-soft text-primary' : 'hover:bg-secondary')}
                >
                  <Icon className={cn('size-4', active === c.slug ? 'text-primary' : 'text-muted-foreground')} />
                  <span className="flex-1">{c.name}</span>
                  <ChevronRight className="size-4 text-muted-foreground" />
                </Link>
              </li>
            )
          })}
          <li className="mt-2 border-t border-border pt-2">
            <Link href="/catalog" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-sm font-semibold text-lilac hover:underline">
              <LayoutGrid className="size-4" /> Увесь каталог
            </Link>
          </li>
        </ul>
        <div className="p-6">
          <div className="mb-4 flex items-baseline justify-between">
            <Link href={`/catalog/${cat.slug}`} onClick={onClose} className="text-lg font-extrabold hover:text-lilac">
              {cat.name}
            </Link>
            <span className="text-xs text-muted-foreground">{cat.short}</span>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 xl:grid-cols-3">
            {cat.subs.map((s) => (
              <div key={s.slug} className="flex gap-3">
                <Link href={`/catalog/${cat.slug}/${s.slug}`} onClick={onClose} className="relative size-14 shrink-0 overflow-hidden rounded-md border border-border bg-background">
                  <Image src={s.image} alt="" fill sizes="56px" className="object-contain p-1" />
                </Link>
                <div className="flex flex-col gap-1">
                  <Link href={`/catalog/${cat.slug}/${s.slug}`} onClick={onClose} className="text-sm font-bold hover:text-lilac">
                    {s.name}
                  </Link>
                  <ul className="flex flex-col gap-0.5">
                    {s.links.map((l) => (
                      <li key={l}>
                        <Link href={`/search?q=${encodeURIComponent(l)}`} onClick={onClose} className="text-xs text-muted-foreground hover:text-foreground">
                          {l}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Link href="/promotions" onClick={onClose} className="group relative m-4 ml-0 overflow-hidden rounded-lg bg-primary">
          <Image src={cat.subs[0].image === '/products/serum.png' ? '/promo/skincare.png' : '/promo/hero.png'} alt="" fill sizes="280px" className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-105" />
          <div className="relative flex h-full flex-col justify-end gap-1 bg-gradient-to-t from-primary via-primary/60 to-transparent p-4 text-primary-foreground">
            <span className="w-fit rounded-sm bg-mint px-1.5 py-0.5 font-mono text-[11px] font-bold text-accent-foreground">−25%</span>
            <span className="text-base font-extrabold">Зимовий імунітет</span>
            <span className="text-xs text-primary-foreground/80">Вітаміни та комплекси до 15 січня</span>
          </div>
        </Link>
      </div>
    </div>
  )
}

function MobileMenu() {
  const open = useStore('menu')
  const user = useStore('user')
  const close = () => actions.openMenu(false)
  return (
    <Drawer open={open} onClose={close} title="Меню" side="left">
      <div className="flex flex-col">
        <Link href={user ? '/account' : '/account/login'} onClick={close} className="flex items-center gap-3 border-b border-border bg-mint-soft px-4 py-3">
          <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground">
            <User className="size-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-bold">{user ? user.name : 'Увійти або зареєструватися'}</span>
            <span className="text-xs text-muted-foreground">{user ? 'Особистий кабінет' : 'Бонуси та історія замовлень'}</span>
          </span>
        </Link>
        <div className="px-4">
          {getCategories().map((c) => {
            const Icon = catIcons[c.icon]
            return (
              <Accordion key={c.slug} title={<><Icon className="size-4 text-lilac" /> {c.name}</>}>
                <ul className="grid grid-cols-2 gap-2">
                  <li className="col-span-2">
                    <Link href={`/catalog/${c.slug}`} onClick={close} className="text-sm font-semibold text-lilac">
                      Усі товари розділу →
                    </Link>
                  </li>
                  {c.subs.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/catalog/${c.slug}/${s.slug}`} onClick={close} className="flex flex-col items-center gap-1 rounded-md border border-border p-2 text-center text-xs font-semibold">
                        <span className="relative size-12">
                          <Image src={s.image} alt="" fill sizes="48px" className="object-contain" />
                        </span>
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Accordion>
            )
          })}
        </div>
        <ul className="grid grid-cols-2 gap-px border-y border-border bg-border">
          {[['Акції', '/promotions'], ['Новинки', '/new'], ['Розпродаж', '/sale'], ['Бренди', '/brands'], ['Блог', '/blog'], ['Порівняння', '/compare'], ['Доставка і оплата', '/delivery'], ['Контакти', '/contacts']].map(([l, h]) => (
            <li key={h}>
              <Link href={h} onClick={close} className="block bg-card px-4 py-3 text-sm font-semibold">
                {l}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1 p-4 text-sm">
          <a href="tel:0800334455" className="flex items-center gap-2 font-bold">
            <Phone className="size-4 text-lilac" /> 0 800 33 44 55
          </a>
          <span className="text-xs text-muted-foreground">Щодня 8:00–22:00, безкоштовно по Україні</span>
        </div>
      </div>
    </Drawer>
  )
}

function MobileSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-background lg:hidden" role="dialog" aria-modal aria-label="Пошук">
      <div className="flex items-center gap-2 border-b border-border bg-card p-2">
        <SearchBox className="flex-1" autoFocus onNavigate={onClose} />
        <button onClick={onClose} className="grid size-10 place-items-center" aria-label="Закрити пошук">
          <X className="size-5" />
        </button>
      </div>
    </div>
  )
}

export function Header() {
  const [mega, setMega] = useState(false)
  const [mSearch, setMSearch] = useState(false)
  const [cityOpen, setCityOpen] = useState(false)
  const pathname = usePathname()
  const user = useStore('user')
  const fav = useStore('fav')
  const compare = useStore('compare')
  const lang = useStore('lang')
  const city = useStore('city')
  const { count, subtotal } = useCart()

  useEffect(() => {
    setMega(false)
    setMSearch(false)
  }, [pathname])

  return (
    <>
      <div className="hidden bg-primary text-primary-foreground lg:block">
        <div className="container-x flex h-8 items-center justify-between gap-6 text-xs">
          <div className="relative flex items-center gap-5">
            <button onClick={() => setCityOpen((v) => !v)} className="flex items-center gap-1.5 font-semibold hover:text-mint" aria-expanded={cityOpen}>
              <MapPin className="size-3.5 text-mint" /> {city} <ChevronDown className="size-3" />
            </button>
            {cityOpen && (
              <div className="absolute top-full left-0 z-50 mt-1 grid w-72 grid-cols-2 gap-1 rounded-lg border border-border bg-card p-2 text-foreground shadow-xl">
                {cities.map((c) => (
                  <button key={c} onClick={() => { actions.setCity(c); setCityOpen(false) }} className={cn('rounded-md px-2 py-1.5 text-left text-xs font-medium hover:bg-secondary', c === city && 'bg-mint-soft font-bold')}>
                    {c}
                  </button>
                ))}
              </div>
            )}
            <nav aria-label="Сервісні посилання" className="flex items-center gap-4 text-primary-foreground/80">
              {[['Доставка і оплата', '/delivery'], ['Гарантія', '/warranty'], ['Про нас', '/about'], ['Блог', '/blog'], ['Відгуки', '/reviews'], ['FAQ', '/faq']].map(([l, h]) => (
                <Link key={h} href={h} className="hover:text-primary-foreground">
                  {l}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-primary-foreground/70">Фармацевт онлайн 8:00–22:00</span>
            <a href="tel:0800334455" className="flex items-center gap-1.5 font-bold">
              <Phone className="size-3.5 text-mint" /> 0 800 33 44 55
            </a>
            <div className="flex overflow-hidden rounded-sm border border-primary-foreground/25" role="group" aria-label="Мова">
              {(['ua', 'en'] as const).map((l) => (
                <button key={l} onClick={() => actions.setLang(l)} aria-pressed={lang === l} className={cn('px-2 py-0.5 text-[11px] font-bold uppercase', lang === l ? 'bg-mint text-accent-foreground' : 'hover:bg-primary-foreground/10')}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
        <div className="container-x relative">
          <div className="flex h-14 items-center gap-2 lg:h-[68px] lg:gap-4">
            <button onClick={() => actions.openMenu(true)} className="grid size-10 place-items-center rounded-md hover:bg-secondary lg:hidden" aria-label="Відкрити меню">
              <Menu className="size-5" />
            </button>
            <Logo className="mr-auto lg:mr-2" tagline />
            <button
              onClick={() => setMega((v) => !v)}
              onMouseEnter={() => setMega(true)}
              aria-expanded={mega}
              className={cn('hidden h-11 items-center gap-2 rounded-md px-4 text-sm font-bold transition-colors lg:flex', mega ? 'bg-primary text-primary-foreground' : 'bg-mint text-accent-foreground hover:bg-mint/85')}
            >
              {mega ? <X className="size-4" /> : <LayoutGrid className="size-4" />} Каталог
            </button>
            <SearchBox className="hidden flex-1 lg:block" />
            <button onClick={() => setMSearch(true)} className="grid size-10 place-items-center rounded-md hover:bg-secondary lg:hidden" aria-label="Пошук">
              <Search className="size-5" />
            </button>
            <nav aria-label="Користувач" className="flex items-center gap-0.5 lg:gap-1">
              <Link href={user ? '/account' : '/account/login'} className="hidden flex-col items-center gap-0.5 rounded-md px-2.5 py-1 text-[11px] font-semibold hover:bg-secondary lg:flex">
                <User className="size-5" />
                <span className="max-w-16 truncate">{user ? user.name.split(' ')[0] : 'Увійти'}</span>
              </Link>
              <Link href="/compare" className="hidden flex-col items-center gap-0.5 rounded-md px-2.5 py-1 text-[11px] font-semibold hover:bg-secondary lg:flex">
                <span className="relative">
                  <BarChart3 className="size-5" />
                  <CountDot n={compare.length} />
                </span>
                Порівняти
              </Link>
              <Link href="/favorites" className="hidden flex-col items-center gap-0.5 rounded-md px-2.5 py-1 text-[11px] font-semibold hover:bg-secondary lg:flex">
                <span className="relative">
                  <Heart className="size-5" />
                  <CountDot n={fav.length} />
                </span>
                Обране
              </Link>
              <button onClick={() => actions.openMiniCart(true)} className="group flex h-11 items-center gap-2.5 rounded-md bg-primary pr-3.5 pl-3 text-primary-foreground hover:bg-primary/90 max-lg:h-10 max-lg:px-2.5" aria-label={`Кошик, ${count} товарів`}>
                <span className="relative">
                  <ShoppingBag className="size-5" />
                  {count > 0 && <span className="absolute -top-1.5 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-mint px-1 text-[10px] font-bold text-accent-foreground tabular-nums">{count}</span>}
                </span>
                <span className="hidden flex-col items-start leading-tight lg:flex">
                  <span className="text-[10px] text-primary-foreground/70">Кошик</span>
                  <span className="text-sm font-bold tabular-nums">{count ? uah(subtotal) : '0 ₴'}</span>
                </span>
              </button>
            </nav>
          </div>
          {mega && <MegaMenu onClose={() => setMega(false)} />}
        </div>
        <div className="border-t border-border">
          <nav aria-label="Швидкі посилання" className="container-x scrollbar-none flex h-10 items-center gap-1 overflow-x-auto">
            {quickLinks.map((q) => (
              <Link key={q.href} href={q.href} className={cn('shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors', q.accent ? 'bg-lilac text-primary-foreground hover:bg-lilac/90' : pathname === q.href ? 'bg-secondary' : 'text-foreground/80 hover:bg-secondary hover:text-foreground')}>
                {q.label}
              </Link>
            ))}
            <span className="ml-auto hidden shrink-0 items-center gap-2 pl-4 text-xs text-muted-foreground xl:flex">
              <span className="size-1.5 rounded-full bg-mint" /> Безкоштовна доставка від 1200 ₴
            </span>
          </nav>
        </div>
      </header>
      <MobileMenu />
      <MobileSearch open={mSearch} onClose={() => setMSearch(false)} />
    </>
  )
}
