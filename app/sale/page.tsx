import type { Metadata } from 'next'
import { onSale } from '@/lib/data/api'
import { PageShell } from '@/components/page-shell'
import { Listing } from '@/components/catalog/listing'

export const metadata: Metadata = { title: 'Розпродаж', description: 'Товари для здоров’я зі знижкою до 40%.' }

export default function Page() {
  return (
    <PageShell title="Розпродаж" lead="Усі товари зі зниженою ціною. Ціни оновлюються щодня.">
      <Listing products={onSale()} title="Розпродаж" />
    </PageShell>
  )
}
