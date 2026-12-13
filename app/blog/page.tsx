import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getPosts } from '@/lib/data/api'
import { date } from '@/lib/format'
import { PageShell } from '@/components/page-shell'

export const metadata: Metadata = { title: 'Блог про здоров’я', description: 'Статті фармацевтів Likora про імунітет, сон, догляд за шкірою та домашню аптечку.' }

export default function Page() {
  const [first, ...rest] = getPosts()
  return (
    <PageShell title="Блог про здоров’я" lead="Пишуть фармацевти та лікарі. Без реклами, з посиланнями на дослідження.">
      {first && (
        <Link href={`/blog/${first.slug}`} className="group grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
          <div className="relative aspect-[16/10]"><Image src={first.image} alt="" fill priority sizes="50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /></div>
          <div className="flex flex-col gap-3 p-5 md:p-8">
            <span className="text-xs font-bold tracking-wider text-lilac uppercase">{first.category}</span>
            <h2 className="text-2xl font-extrabold tracking-tight text-balance md:text-3xl">{first.title}</h2>
            <p className="leading-relaxed text-muted-foreground">{first.excerpt}</p>
            <p className="mt-auto font-mono text-xs text-muted-foreground">{date(first.date)} · {first.readMin} хв · {first.author}</p>
          </div>
        </Link>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
              <div className="relative aspect-[16/10]"><Image src={p.image} alt="" fill sizes="33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <span className="text-[11px] font-bold tracking-wider text-lilac uppercase">{p.category}</span>
                <h2 className="font-extrabold leading-snug text-balance">{p.title}</h2>
                <p className="line-clamp-2 text-sm text-muted-foreground">{p.excerpt}</p>
                <p className="mt-auto pt-1 font-mono text-[11px] text-muted-foreground">{date(p.date)} · {p.readMin} хв</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}
