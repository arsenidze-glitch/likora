import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { byBrand, getBrand, getBrands } from '@/lib/data/api'
import { PageShell } from '@/components/page-shell'
import { Listing } from '@/components/catalog/listing'

export const generateStaticParams = () => getBrands().map((b) => ({ slug: b.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBrand((await params).slug)
  return b ? { title: `${b.name} — офіційна продукція`, description: b.tagline } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBrand((await params).slug)
  if (!b) notFound()
  return (
    <PageShell title={b.name} crumbs={[{ label: 'Бренди', href: '/brands' }, { label: b.name }]} lead={b.tagline}>
      <div className="grid gap-4 rounded-2xl bg-primary p-5 text-primary-foreground md:grid-cols-[1fr_auto] md:p-6">
        <p className="max-w-2xl leading-relaxed text-pretty opacity-90">{b.about}</p>
        <dl className="grid grid-cols-3 gap-4 text-sm md:grid-cols-1">
          <div><dt className="text-xs opacity-70">Країна</dt><dd className="font-bold">{b.country}</dd></div>
          <div><dt className="text-xs opacity-70">Заснований</dt><dd className="font-bold">{b.founded}</dd></div>
          <div><dt className="text-xs opacity-70">Напрям</dt><dd className="font-bold">{b.focus}</dd></div>
        </dl>
      </div>
      <Listing products={byBrand(b.slug)} title={b.name} />
    </PageShell>
  )
}
