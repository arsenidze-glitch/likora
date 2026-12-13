import type { Metadata } from 'next'
import { Crumbs } from '@/components/kit'
import { CartPage } from '@/components/cart/cart-page'

export const metadata: Metadata = { title: 'Кошик', robots: { index: false } }

export default function Page() {
  return (
    <div className="container-x flex flex-col gap-4 py-4">
      <Crumbs items={[{ label: 'Кошик' }]} />
      <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">Кошик</h1>
      <CartPage />
    </div>
  )
}
