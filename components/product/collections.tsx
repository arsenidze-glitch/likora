'use client'

import { useRef, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useStore } from '@/lib/store'
import { getProductById } from '@/lib/data/api'
import type { Product } from '@/lib/types'
import { SectionHead } from '@/components/kit'
import { ProductCard } from './product-card'

export function ProductRail({ products, title, href, kicker, className, extra }: { products: Product[]; title: string; href?: string; kicker?: string; className?: string; extra?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' })
  if (!products.length) return null
  return (
    <section className={className} aria-label={title}>
      <SectionHead title={title} href={href} kicker={kicker}>
        {extra}
        <div className="hidden gap-1 md:flex">
          <button type="button" onClick={() => scroll(-1)} className="grid size-8 place-items-center rounded-md border border-border bg-card hover:bg-secondary" aria-label="Прокрутити назад">
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" onClick={() => scroll(1)} className="grid size-8 place-items-center rounded-md border border-border bg-card hover:bg-secondary" aria-label="Прокрутити вперед">
            <ChevronRight className="size-4" />
          </button>
        </div>
      </SectionHead>
      <div ref={ref} className="scrollbar-none -mx-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3 pb-1 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0">
        {products.map((p) => (
          <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] md:w-[23.5%] lg:w-[18.8%] 2xl:w-[15.7%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  )
}

export function ProductGrid({ products, dense, className }: { products: Product[]; dense?: boolean; className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5', dense ? 'lg:grid-cols-5 2xl:grid-cols-6' : 'lg:grid-cols-4 2xl:grid-cols-5', className)}>
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={i < 4} />
      ))}
    </div>
  )
}

export function RecentRail({ exclude, className }: { exclude?: string; className?: string }) {
  const recent = useStore('recent')
  const items = recent.filter((id) => id !== exclude).map(getProductById).filter(Boolean) as Product[]
  if (!items.length) return null
  return <ProductRail products={items} title="Ви нещодавно переглядали" kicker="Історія" className={className} />
}
