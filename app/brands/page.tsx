import type { Metadata } from 'next'
import Link from 'next/link'
import { byBrand, getBrands } from '@/lib/data/api'
import { PageShell } from '@/components/page-shell'

export const metadata: Metadata = { title: 'Бренди', description: 'Офіційні бренди-партнери Likora.' }

export default function Page() {
  const brands = [...getBrands()].sort((a, b) => a.name.localeCompare(b.name))
  const letters = [...new Set(brands.map((b) => b.name[0].toUpperCase()))]
  return (
    <PageShell title="Бренди" lead="Працюємо напряму з виробниками та офіційними дистриб’юторами.">
      <nav aria-label="Абетка" className="flex flex-wrap gap-1">
        {letters.map((l) => (
          <a key={l} href={`#l-${l}`} className="grid size-9 place-items-center rounded-md border border-border bg-card font-mono text-sm font-bold hover:border-primary">{l}</a>
        ))}
      </nav>
      <div className="flex flex-col gap-6">
        {letters.map((l) => (
          <section key={l} id={`l-${l}`} className="scroll-mt-32">
            <h2 className="mb-2 font-mono text-2xl font-extrabold text-lilac">{l}</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {brands.filter((b) => b.name[0].toUpperCase() === l).map((b) => (
                <li key={b.slug}>
                  <Link href={`/brands/${b.slug}`} className="flex h-full flex-col gap-1 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary">
                    <span className="text-lg font-extrabold tracking-tight">{b.name}</span>
                    <span className="text-xs text-muted-foreground">{b.country} · з {b.founded}</span>
                    <span className="mt-1 line-clamp-2 text-sm leading-relaxed">{b.tagline}</span>
                    <span className="mt-auto pt-2 text-xs font-semibold text-lilac">{byBrand(b.slug).length} товарів</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  )
}
