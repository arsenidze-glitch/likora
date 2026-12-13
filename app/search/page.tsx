import type { Metadata } from 'next'
import Link from 'next/link'
import { SearchX } from 'lucide-react'
import { bestsellers, search } from '@/lib/data/api'
import { popularQueries } from '@/lib/data/catalog'
import { Crumbs, Empty } from '@/components/kit'
import { Listing } from '@/components/catalog/listing'
import { ProductRail } from '@/components/product/collections'

export const metadata: Metadata = { title: 'Пошук', robots: { index: false } }

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? '').trim()
  const r = search(q)
  return (
    <div className="container-x flex flex-col gap-5 py-4">
      <Crumbs items={[{ label: 'Пошук' }]} />
      <h1 className="text-2xl font-extrabold tracking-tight text-balance md:text-3xl">
        {q ? <>Результати за запитом <span className="text-lilac">«{q}»</span></> : 'Пошук по каталогу'}
      </h1>
      {(r.categories.length > 0 || r.brands.length > 0) && (
        <div className="flex flex-wrap gap-1.5">
          {r.categories.map((c) => (
            <Link key={c.href} href={c.href} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:border-primary">Категорія: {c.name}</Link>
          ))}
          {r.brands.map((b) => (
            <Link key={b.slug} href={`/brands/${b.slug}`} className="rounded-full bg-lilac-soft px-3 py-1.5 text-xs font-semibold text-lilac hover:bg-lilac hover:text-primary-foreground">Бренд: {b.name}</Link>
          ))}
        </div>
      )}
      {r.products.length ? (
        <Listing key={q} products={r.products} title={q} />
      ) : (
        <>
          <Empty
            icon={<SearchX />}
            title={q ? 'Нічого не знайдено' : 'Введіть запит'}
            text={q ? 'Перевірте написання або спробуйте інше слово. Можна шукати за назвою, діючою речовиною, брендом чи кодом товару.' : 'Шукайте за назвою, діючою речовиною, брендом або кодом.'}
            action={
              <div className="flex flex-wrap justify-center gap-1.5">
                {popularQueries.map((p) => (
                  <Link key={p} href={`/search?q=${encodeURIComponent(p)}`} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:border-primary">{p}</Link>
                ))}
              </div>
            }
          />
          <ProductRail products={bestsellers()} title="Популярні товари" />
        </>
      )}
    </div>
  )
}
