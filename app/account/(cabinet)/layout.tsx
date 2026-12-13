import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'
import { AccountShell } from '@/components/account/account'

export const metadata: Metadata = { title: 'Особистий кабінет', robots: { index: false } }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell title="Особистий кабінет">
      <AccountShell>{children}</AccountShell>
    </PageShell>
  )
}
