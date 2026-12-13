import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { byCategory, getCategories, getCategory } from '@/lib/data/api'
import { CategoryView } from '@/components/catalog/category-view'

export const generateStaticParams = () => getCategories().map((c) => ({ cat: c.slug }))

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const c = getCategory((await params).cat)
  return c ? { title: c.name, description: c.seo.slice(0, 160) } : {}
}

export default async function CategoryPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params
  const c = getCategory(cat)
  if (!c) notFound()
  return (
    <CategoryView
      crumbs={[{ label: 'Каталог', href: '/catalog' }, { label: c.name }]}
      title={c.name}
      lead={c.short}
      products={byCategory(c.slug)}
      subnav={c.subs.map((s) => ({ href: `/catalog/${c.slug}/${s.slug}`, name: s.name, image: s.image, count: byCategory(c.slug, s.slug).length }))}
      seo={c.seo}
    />
  )
}
