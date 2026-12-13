import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { getPromotions } from '@/lib/data/api'
import { date } from '@/lib/format'
import { PageShell } from '@/components/page-shell'

export const metadata: Metadata = { title: 'Акції', description: 'Актуальні акції та знижки Likora: вітаміни, медтехніка, дермокосметика.' }

const tones = { mint: 'bg-mint-soft', lilac: 'bg-lilac-soft', navy: 'bg-primary text-primary-foreground' }

export default function Page() {
  return (
    <PageShell title="Акції" lead="Знижки, подарунки та спеціальні ціни від брендів-партнерів.">
      <ul className="grid gap-4 md:grid-cols-2">
        {getPromotions().map((p) => (
          <li key={p.slug}>
            <Link href={`/promotions/${p.slug}`} className={cn('group grid h-full grid-cols-[1fr_40%] overflow-hidden rounded-2xl', tones[p.tone])}>
              <div className="flex flex-col gap-2 p-5">
                <span className="w-fit rounded-full bg-card px-2.5 py-0.5 text-xs font-extrabold text-lilac">{p.discount}</span>
                <h2 className="text-xl font-extrabold tracking-tight text-balance">{p.title}</h2>
                <p className="text-sm leading-relaxed opacity-80">{p.subtitle}</p>
                <p className="mt-auto pt-2 font-mono text-xs opacity-70">до {date(p.until)}</p>
              </div>
              <div className="relative min-h-44">
                <Image src={p.image} alt="" fill sizes="(min-width:768px) 20vw, 40vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}
