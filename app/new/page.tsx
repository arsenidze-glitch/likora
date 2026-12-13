import type { Metadata } from 'next'
import { getProducts } from '@/lib/data/api'
import { PageShell } from '@/components/page-shell'
import { Listing } from '@/components/catalog/listing'

export const metadata: Metadata = { title: 'Новинки', description: 'Нові надходження в Likora.' }

export default function Page() {
  const list = [...getProducts()].sort((a, b) => b.addedAt.localeCompare(a.addedAt))
  return (
    <PageShell title="Новинки" lead="Свіжі надходження від брендів-партнерів.">
      <Listing products={list} title="Новинки" />
    </PageShell>
  )
}
