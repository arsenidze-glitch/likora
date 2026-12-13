import type { Metadata } from 'next'
import Link from 'next/link'
import { CircleCheck } from 'lucide-react'
import { btn } from '@/lib/btn'
import { RecentRail } from '@/components/product/collections'

export const metadata: Metadata = { title: 'Замовлення оформлено', robots: { index: false } }

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; d?: string }> }) {
  const { id = 'LK-000000', d } = await searchParams
  const steps = ['Замовлення прийнято', 'Фармацевт перевіряє та комплектує', d === 'pickup' ? 'Готово до видачі в аптеці' : 'Передано в доставку', 'Отримано']
  return (
    <div className="container-x flex flex-col gap-10 py-10">
      <section className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center">
        <CircleCheck className="size-14 text-mint" />
        <h1 className="text-2xl font-extrabold tracking-tight text-balance">Дякуємо! Замовлення оформлено</h1>
        <p className="font-mono text-sm">№ <b>{id}</b></p>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Ми надіслали підтвердження на телефон та email. Статус замовлення можна відстежувати в особистому кабінеті.</p>
        <ol className="mt-2 flex w-full flex-col gap-0 text-left">
          {steps.map((s, i) => (
            <li key={s} className="relative flex gap-3 pb-4 last:pb-0">
              <span className={`relative z-10 mt-0.5 size-3 shrink-0 rounded-full ${i === 0 ? 'bg-mint ring-4 ring-mint-soft' : 'bg-border'}`} />
              {i < steps.length - 1 && <span className="absolute top-3 left-[5px] h-full w-0.5 bg-border" />}
              <span className={`text-sm ${i === 0 ? 'font-bold' : 'text-muted-foreground'}`}>{s}</span>
            </li>
          ))}
        </ol>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <Link href="/account/orders" className={btn('primary', 'lg')}>Мої замовлення</Link>
          <Link href="/" className={btn('outline', 'lg')}>На головну</Link>
        </div>
      </section>
      <RecentRail />
    </div>
  )
}
