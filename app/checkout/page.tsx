import type { Metadata } from 'next'
import { Crumbs } from '@/components/kit'
import { Checkout } from '@/components/cart/checkout'

export const metadata: Metadata = { title: 'Оформлення замовлення', robots: { index: false } }

export default function Page() {
  return (
    <div className="container-x flex flex-col gap-4 py-4">
      <Crumbs items={[{ label: 'Кошик', href: '/cart' }, { label: 'Оформлення' }]} />
      <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">Оформлення замовлення</h1>
      <Checkout />
    </div>
  )
}
