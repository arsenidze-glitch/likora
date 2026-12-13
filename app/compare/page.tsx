import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'
import { Compare } from '@/components/account/saved'

export const metadata: Metadata = { title: 'Порівняння товарів', robots: { index: false } }

export default function Page() {
  return (
    <PageShell title="Порівняння товарів">
      <Compare />
    </PageShell>
  )
}
