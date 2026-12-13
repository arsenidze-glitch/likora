import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'
import { Favorites } from '@/components/account/saved'

export const metadata: Metadata = { title: 'Обране', robots: { index: false } }

export default function Page() {
  return (
    <PageShell title="Обране">
      <Favorites />
    </PageShell>
  )
}
