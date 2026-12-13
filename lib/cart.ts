'use client'

import { useMemo } from 'react'
import { useStore } from './store'
import { getProductById, resolveVariant } from './data/api'
import { promoCodes } from './data/catalog'
import type { Product } from './types'

export type ResolvedLine = {
  key: string
  qty: number
  options: Record<string, string>
  product: Product
  price: number
  oldPrice?: number
  image: string
  labels: string[]
  stock: Product['stock']
}

export const FREE_SHIPPING = 1200

export function useCart() {
  const cart = useStore('cart')
  const promo = useStore('promo')
  return useMemo(() => {
    const lines: ResolvedLine[] = cart.flatMap((l) => {
      const product = getProductById(l.productId)
      if (!product) return []
      const v = resolveVariant(product, l.options)
      return [{ key: l.key, qty: l.qty, options: l.options, product, price: v.price, oldPrice: v.oldPrice, image: v.image, labels: v.labels, stock: v.stock }]
    })
    const count = lines.reduce((a, l) => a + l.qty, 0)
    const subtotal = lines.reduce((a, l) => a + l.price * l.qty, 0)
    const full = lines.reduce((a, l) => a + (l.oldPrice ?? l.price) * l.qty, 0)
    const code = promo ? promoCodes[promo] : undefined
    let promoDiscount = 0
    if (code?.type === 'percent') promoDiscount = Math.round((subtotal * code.value) / 100)
    if (code?.type === 'fixed' && subtotal >= (code.min ?? 0)) promoDiscount = code.value
    return { lines, count, subtotal, saved: full - subtotal, promo, code, promoDiscount, freeShip: code?.type === 'shipping' || subtotal >= FREE_SHIPPING }
  }, [cart, promo])
}
