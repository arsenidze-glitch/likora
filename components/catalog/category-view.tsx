import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { goods } from '@/lib/format'
import type { Product } from '@/lib/types'
import { Crumbs } from '@/components/kit'
import { Listing } from './listing'
import { RecentRail } from '@/components/product/collections'

export function CategoryView({
  crumbs,
  title,
  lead,
  products,
  subnav,
  seo,
  banner,
}: {
  crumbs: { label: string; href?: string }[]
  title: string
  lead?: string
  products: Product[]
  subnav?: { href: string; name: string; image: string; count: number; active?: boolean }[]
  seo?: string
  banner?: React.ReactNode
}) {
  return (
    <div className="container-x flex flex-col gap-5 py-4">
      <Crumbs items={crumbs} />
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-extrabold tracking-tight text-balance md:text-3xl">{title}</h1>
          {lead && <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{lead}</p>}
        </div>
        <span className="rounded-sm bg-card px-2 py-1 font-mono text-xs text-muted-foreground ring-1 ring-border">{goods(products.length)}</span>
      </div>
      {subnav && subnav.length > 0 && (
        <nav aria-label="Підкатегорії" className="scrollbar-none -mx-3 flex gap-2 overflow-x-auto px-3 lg:mx-0 lg:grid lg:grid-cols-6 lg:px-0">
          {subnav.map((s) => (
            <Link key={s.href} href={s.href} aria-current={s.active ? 'page' : undefined} className={cn('group flex w-32 shrink-0 flex-col items-center gap-1.5 rounded-xl border bg-card p-2.5 text-center transition-colors lg:w-auto', s.active ? 'border-primary ring-1 ring-primary' : 'border-border hover:border-primary/40')}>
              <span className="relative aspect-square w-full overflow-hidden rounded-md bg-background">
                <Image src={s.image} alt="" fill sizes="140px" className="object-contain p-1.5 transition-transform group-hover:scale-105" />
              </span>
              <span className="text-xs leading-tight font-bold">{s.name}</span>
              <span className="font-mono text-[10px] text-muted-foreground">{s.count}</span>
            </Link>
          ))}
        </nav>
      )}
      {banner}
      <Listing products={products} title={title} />
      <RecentRail className="mt-6" />
      {seo && (
        <section className="mt-4 rounded-xl border border-border bg-card p-6">
          <h2 className="mb-2 text-base font-extrabold">{title}: як обрати</h2>
          <p className="max-w-4xl text-sm leading-relaxed text-muted-foreground">{seo}</p>
        </section>
      )}
    </div>
  )
}
