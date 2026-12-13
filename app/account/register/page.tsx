import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AuthForm } from '@/components/account/account'

export const metadata: Metadata = { title: 'Реєстрація', robots: { index: false } }

export default function Page() {
  return (
    <div className="container-x py-10">
      <Suspense>
        <AuthForm mode="register" />
      </Suspense>
    </div>
  )
}
