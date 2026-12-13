'use client'

import { useMemo, useState } from 'react'
import { BadgeCheck, MessageCircleQuestion, Star, ThumbsUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { actions } from '@/lib/store'
import { date } from '@/lib/format'
import { productQuestions, productReviews } from '@/lib/data/content'
import type { Product, Review } from '@/lib/types'
import { Btn, Chip, Field, Modal, Select, Stars, Textarea } from '@/components/kit'

export function Reviews({ product }: { product: Product }) {
  const base = useMemo(() => productReviews(product.id, Math.min(product.reviews, 8), product.rating), [product])
  const [mine, setMine] = useState<Review[]>([])
  const [filter, setFilter] = useState(0)
  const [sort, setSort] = useState('new')
  const [helpful, setHelpful] = useState<Record<string, boolean>>({})
  const [open, setOpen] = useState(false)
  const all = [...mine, ...base]
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: all.filter((r) => r.rating === s).length }))
  const list = all
    .filter((r) => !filter || r.rating === filter)
    .sort((a, b) => (sort === 'helpful' ? b.helpful - a.helpful : sort === 'low' ? a.rating - b.rating : b.date.localeCompare(a.date)))

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <div className="flex flex-col gap-4 lg:sticky lg:top-32 lg:self-start">
        <div className="flex items-center gap-3">
          <span className="text-5xl font-extrabold tracking-tighter">{product.rating.toFixed(1)}</span>
          <div className="flex flex-col gap-1">
            <Stars value={product.rating} size={16} />
            <span className="text-xs text-muted-foreground">{product.reviews + mine.length} відгуків</span>
          </div>
        </div>
        <ul className="flex flex-col gap-1">
          {dist.map(({ s, n }) => (
            <li key={s}>
              <button onClick={() => setFilter(filter === s ? 0 : s)} className={cn('flex w-full items-center gap-2 rounded px-1 py-0.5 text-xs', filter === s && 'bg-mint-soft')}>
                <span className="w-3 font-bold">{s}</span>
                <Star className="size-3 fill-lilac text-lilac" />
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                  <span className="block h-full rounded-full bg-lilac" style={{ width: `${all.length ? (n / all.length) * 100 : 0}%` }} />
                </span>
                <span className="w-5 text-right font-mono text-muted-foreground">{n}</span>
              </button>
            </li>
          ))}
        </ul>
        <Btn onClick={() => setOpen(true)}>Написати відгук</Btn>
        <p className="text-xs leading-relaxed text-muted-foreground">За відгук з фото нараховуємо 20 бонусних гривень.</p>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip active={!filter} onClick={() => setFilter(0)}>Усі</Chip>
          {[5, 4, 3].map((s) => (
            <Chip key={s} active={filter === s} onClick={() => setFilter(s)}>{s} ★</Chip>
          ))}
          <Select aria-label="Сортування відгуків" value={sort} onChange={(e) => setSort(e.target.value)} options={[{ value: 'new', label: 'Спочатку нові' }, { value: 'helpful', label: 'Корисні' }, { value: 'low', label: 'Спочатку низькі' }]} className="ml-auto w-44 [&_select]:h-8 [&_select]:text-xs" />
        </div>
        {list.length === 0 && <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">Немає відгуків з такою оцінкою.</p>}
        {list.map((r) => (
          <article key={r.id} className="rounded-xl border border-border bg-card p-4">
            <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="grid size-8 place-items-center rounded-full bg-lilac-soft text-xs font-bold text-lilac">{r.author[0]}</span>
              <span className="text-sm font-bold">{r.author}</span>
              <span className="text-xs text-muted-foreground">{r.city} · {date(r.date)}</span>
              {r.verified && <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary"><BadgeCheck className="size-3.5 text-mint" /> Покупка підтверджена</span>}
              <Stars value={r.rating} className="ml-auto" />
            </header>
            <p className="mt-3 text-sm leading-relaxed text-pretty">{r.text}</p>
            {(r.pros || r.cons) && (
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                {r.pros && <div><dt className="text-xs font-bold text-primary">Переваги</dt><dd className="text-muted-foreground">{r.pros}</dd></div>}
                {r.cons && <div><dt className="text-xs font-bold text-lilac">Недоліки</dt><dd className="text-muted-foreground">{r.cons}</dd></div>}
              </dl>
            )}
            <button onClick={() => setHelpful((h) => ({ ...h, [r.id]: !h[r.id] }))} aria-pressed={!!helpful[r.id]} className={cn('mt-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold', helpful[r.id] ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/40')}>
              <ThumbsUp className="size-3.5" /> Корисно · {r.helpful + (helpful[r.id] ? 1 : 0)}
            </button>
          </article>
        ))}
      </div>
      <ReviewForm open={open} onClose={() => setOpen(false)} onSubmit={(r) => { setMine((m) => [r, ...m]); setOpen(false); actions.toast({ title: 'Дякуємо за відгук!', text: 'Його опубліковано', tone: 'ok' }) }} />
    </div>
  )
}

function ReviewForm({ open, onClose, onSubmit }: { open: boolean; onClose: () => void; onSubmit: (r: Review) => void }) {
  const [rating, setRating] = useState(0)
  const [err, setErr] = useState<Record<string, string>>({})
  return (
    <Modal open={open} onClose={onClose} title="Ваш відгук">
      <form
        className="flex flex-col gap-3 p-5"
        onSubmit={(e) => {
          e.preventDefault()
          const d = new FormData(e.currentTarget)
          const name = String(d.get('name') ?? '').trim()
          const text = String(d.get('text') ?? '').trim()
          const er: Record<string, string> = {}
          if (!rating) er.rating = 'Оберіть оцінку'
          if (name.length < 2) er.name = 'Вкажіть ім’я'
          if (text.length < 10) er.text = 'Мінімум 10 символів'
          setErr(er)
          if (Object.keys(er).length) return
          onSubmit({ id: `mine-${Date.now()}`, author: name, city: 'Київ', rating, date: new Date().toISOString().slice(0, 10), text, pros: String(d.get('pros') || '') || undefined, cons: String(d.get('cons') || '') || undefined, helpful: 0, verified: false })
          setRating(0)
          e.currentTarget.reset()
        }}
      >
        <fieldset>
          <legend className="text-xs font-semibold text-muted-foreground">Оцінка</legend>
          <div className="mt-1 flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <button type="button" key={s} onClick={() => setRating(s)} aria-label={`${s} з 5`} aria-pressed={rating === s}>
                <Star className={cn('size-7', s <= rating ? 'fill-lilac text-lilac' : 'text-border')} />
              </button>
            ))}
          </div>
          {err.rating && <p className="mt-1 text-xs text-destructive">{err.rating}</p>}
        </fieldset>
        <Field label="Ваше ім’я" name="name" error={err.name} autoComplete="given-name" />
        <Textarea label="Відгук" name="text" rows={4} />
        {err.text && <p className="-mt-2 text-xs text-destructive">{err.text}</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Переваги" name="pros" />
          <Field label="Недоліки" name="cons" />
        </div>
        <Btn type="submit" size="lg">Опублікувати</Btn>
      </form>
    </Modal>
  )
}

export function Questions() {
  const [list, setList] = useState(productQuestions)
  const [q, setQ] = useState('')
  return (
    <div className="flex max-w-3xl flex-col gap-3">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (q.trim().length < 5) return
          setList((l) => [{ q: q.trim(), a: 'Фармацевт відповість протягом робочого дня. Ми надішлемо сповіщення на email.', who: 'Очікує відповіді', date: new Date().toISOString().slice(0, 10) }, ...l])
          setQ('')
          actions.toast({ title: 'Питання надіслано', tone: 'ok' })
        }}
      >
        <label htmlFor="ask" className="sr-only">Ваше питання</label>
        <input id="ask" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Запитайте фармацевта про цей товар" className="h-11 flex-1 rounded-md border border-input bg-card px-3 text-sm outline-none focus:border-primary" />
        <Btn type="submit" size="lg"><MessageCircleQuestion /> <span className="hidden sm:inline">Запитати</span></Btn>
      </form>
      {list.map((x, k) => (
        <div key={k} className="rounded-xl border border-border bg-card p-4">
          <p className="text-sm font-bold">{x.q}</p>
          <div className="mt-2 border-l-2 border-mint pl-3">
            <p className="text-sm leading-relaxed text-muted-foreground">{x.a}</p>
            <p className="mt-1 text-[11px] font-semibold text-lilac">{x.who} · {date(x.date)}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
