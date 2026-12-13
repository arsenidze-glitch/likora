import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { companions, getCategory, getProduct, getProducts, getSub, similar } from '@/lib/data/api'
import { Crumbs } from '@/components/kit'
import { ProductView } from '@/components/product/product-view'
import { ProductRail, RecentRail } from '@/components/product/collections'

export const generateStaticParams = () => getProducts().map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug)
  if (!p) return {}
  return { title: `${p.name} — купити за ${p.price} ₴`, description: p.description[0]?.slice(0, 160), openGraph: { images: [p.images[0]] } }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug)
  if (!p) notFound()
  const c = getCategory(p.category)
  const s = getSub(p.category, p.sub)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    sku: p.sku,
    image: p.images.map((i) => `https://likora.com.ua${i}`),
    aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviews },
    offers: { '@type': 'Offer', priceCurrency: 'UAH', price: p.price, availability: p.stock === 'out' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock' },
  }
  return (
    <div className="container-x flex flex-col gap-4 py-4 pb-20 lg:pb-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Crumbs items={[{ label: 'Каталог', href: '/catalog' }, ...(c ? [{ label: c.name, href: `/catalog/${c.slug}` }] : []), ...(c && s ? [{ label: s.name, href: `/catalog/${c.slug}/${s.slug}` }] : []), { label: p.name }]} />
      <ProductView product={p} />
      <div className="flex flex-col gap-10">
        <ProductRail products={companions(p)} title="Разом з цим купують" kicker="Доповніть замовлення" />
        <ProductRail products={similar(p)} title="Схожі товари" href={c ? `/catalog/${c.slug}` : undefined} />
        <RecentRail exclude={p.id} />
      </div>
    </div>
  )
}
