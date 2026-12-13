import type { Metadata } from 'next'
import { byCategory, getCategories, getProducts } from '@/lib/data/api'
import { CategoryView } from '@/components/catalog/category-view'

export const metadata: Metadata = { title: 'Каталог товарів', description: 'Повний каталог інтернет-аптеки Likora: ліки, вітаміни, дермокосметика, медтехніка, товари для мами та дитини.' }

export default function CatalogPage() {
  return (
    <CategoryView
      crumbs={[{ label: 'Каталог' }]}
      title="Каталог товарів"
      lead="Понад 18 000 позицій від офіційних постачальників. Оберіть розділ або скористайтеся фільтрами."
      products={getProducts()}
      subnav={getCategories().map((c) => ({ href: `/catalog/${c.slug}`, name: c.name, image: c.image, count: byCategory(c.slug).length }))}
      seo="Каталог Likora об’єднує безрецептурні ліки, вітаміни, аптечну косметику та медичну техніку. Користуйтеся фільтрами за ціною, виробником, формою випуску та наявністю, щоб швидко знайти потрібне."
    />
  )
}
