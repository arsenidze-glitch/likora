import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { byCategory, getCategories, getCategory, getSub } from '@/lib/data/api'
import { CategoryView } from '@/components/catalog/category-view'

export const generateStaticParams = () => getCategories().flatMap((c) => c.subs.map((s) => ({ cat: c.slug, sub: s.slug })))

export async function generateMetadata({ params }: { params: Promise<{ cat: string; sub: string }> }): Promise<Metadata> {
  const { cat, sub } = await params
  const s = getSub(cat, sub)
  return s ? { title: `${s.name} — купити в Likora`, description: `${s.name}: ціни, відгуки, доставка по Україні.` } : {}
}

export default async function SubPage({ params }: { params: Promise<{ cat: string; sub: string }> }) {
  const { cat, sub } = await params
  const c = getCategory(cat)
  const s = getSub(cat, sub)
  if (!c || !s) notFound()
  return (
    <CategoryView
      crumbs={[{ label: 'Каталог', href: '/catalog' }, { label: c.name, href: `/catalog/${c.slug}` }, { label: s.name }]}
      title={s.name}
      lead={`${c.name} · ${s.links.join(', ')}`}
      products={byCategory(c.slug, s.slug)}
      subnav={c.subs.map((x) => ({ href: `/catalog/${c.slug}/${x.slug}`, name: x.name, image: x.image, count: byCategory(c.slug, x.slug).length, active: x.slug === s.slug }))}
      seo={c.seo}
    />
  )
}
