import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getProducts, getPromotion, getPromotions } from '@/lib/data/api'
import { date } from '@/lib/format'
import { PageShell } from '@/components/page-shell'
import { Listing } from '@/components/catalog/listing'

export const generateStaticParams = () => getPromotions().map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPromotion((await params).slug)
  return p ? { title: p.title, description: p.subtitle } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const promo = getPromotion((await params).slug)
  if (!promo) notFound()
  const f = promo.productFilter
  const products = getProducts().filter((p) => (!f.category || p.category === f.category) && (!f.brand || p.brand === f.brand) && (!f.badge || p.badges.includes(f.badge)))
  return (
    <PageShell title={promo.title} crumbs={[{ label: 'Акції', href: '/promotions' }, { label: promo.title }]} lead={promo.subtitle}>
      <div className="grid gap-4 rounded-2xl bg-card p-4 ring-1 ring-border md:grid-cols-[1fr_1.2fr]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
          <Image src={promo.image} alt="" fill sizes="50vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-3 p-2">
          <span className="w-fit rounded-full bg-lilac px-3 py-1 text-sm font-extrabold text-primary-foreground">{promo.discount}</span>
          <p className="font-mono text-xs text-muted-foreground">Діє до {date(promo.until)}</p>
          <h2 className="font-bold">Умови акції</h2>
          <ul className="flex flex-col gap-1.5 text-sm leading-relaxed">
            {promo.conditions.map((c) => (
              <li key={c} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />{c}</li>
            ))}
          </ul>
        </div>
      </div>
      <Listing products={products} title={promo.title} />
    </PageShell>
  )
}
