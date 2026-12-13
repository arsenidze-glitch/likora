'use client'

import { useSyncExternalStore } from 'react'
import type { CartLine } from './types'

type User = { name: string; email: string; phone: string }
type Toast = { id: number; title: string; text?: string; tone?: 'ok' | 'err' | 'info'; image?: string; href?: string }

type Persisted = {
  cart: CartLine[]
  fav: string[]
  compare: string[]
  recent: string[]
  history: string[]
  user: User | null
  lang: 'ua' | 'en'
  city: string
  promo: string | null
  bonuses: number
}
type Ui = {
  miniCart: boolean
  quickView: string | null
  menu: boolean
  toasts: Toast[]
}
type State = Persisted & Ui

const KEY = 'likora:v1'
const initial: State = {
  cart: [],
  fav: [],
  compare: [],
  recent: [],
  history: [],
  user: null,
  lang: 'ua',
  city: 'Київ',
  promo: null,
  bonuses: 340,
  miniCart: false,
  quickView: null,
  menu: false,
  toasts: [],
}

let state: State = initial
const listeners = new Set<() => void>()

if (typeof window !== 'undefined') {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (raw) state = { ...initial, ...JSON.parse(raw) }
  } catch {}
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY || !e.newValue) return
    state = { ...state, ...JSON.parse(e.newValue) }
    listeners.forEach((l) => l())
  })
}

function set(patch: Partial<State> | ((s: State) => Partial<State>)) {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
  const { miniCart, quickView, menu, toasts, ...persist } = state
  void miniCart, void quickView, void menu, void toasts
  try {
    window.localStorage.setItem(KEY, JSON.stringify(persist))
  } catch {}
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useStore<K extends keyof State>(key: K): State[K] {
  return useSyncExternalStore(
    subscribe,
    () => state[key],
    () => initial[key],
  )
}

export const lineKey = (productId: string, options: Record<string, string>) =>
  `${productId}|${Object.entries(options).sort().map(([k, v]) => `${k}:${v}`).join(',')}`

let toastId = 0
export const actions = {
  toast(t: Omit<Toast, 'id'>) {
    const id = ++toastId
    set((s) => ({ toasts: [...s.toasts.slice(-2), { ...t, id }] }))
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })), 3800)
  },
  dismissToast: (id: number) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
  addToCart(productId: string, options: Record<string, string> = {}, qty = 1) {
    const key = lineKey(productId, options)
    set((s) => {
      const exists = s.cart.find((l) => l.key === key)
      return {
        cart: exists
          ? s.cart.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
          : [...s.cart, { key, productId, options, qty }],
      }
    })
  },
  setQty(key: string, qty: number) {
    set((s) => ({ cart: qty <= 0 ? s.cart.filter((l) => l.key !== key) : s.cart.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l)) }))
  },
  removeLine: (key: string) => set((s) => ({ cart: s.cart.filter((l) => l.key !== key) })),
  clearCart: () => set({ cart: [], promo: null }),
  replaceCart: (lines: CartLine[]) => set({ cart: lines }),
  toggleFav(id: string) {
    const has = state.fav.includes(id)
    set((s) => ({ fav: has ? s.fav.filter((x) => x !== id) : [id, ...s.fav] }))
    return !has
  },
  toggleCompare(id: string) {
    const has = state.compare.includes(id)
    if (!has && state.compare.length >= 8) return null
    set((s) => ({ compare: has ? s.compare.filter((x) => x !== id) : [...s.compare, id] }))
    return !has
  },
  clearCompare: () => set({ compare: [] }),
  pushRecent: (id: string) => set((s) => ({ recent: [id, ...s.recent.filter((x) => x !== id)].slice(0, 16) })),
  pushHistory: (q: string) => set((s) => ({ history: [q, ...s.history.filter((x) => x !== q)].slice(0, 8) })),
  clearHistory: () => set({ history: [] }),
  login: (u: User) => set({ user: u }),
  logout: () => set({ user: null }),
  updateUser: (u: Partial<User>) => set((s) => ({ user: s.user ? { ...s.user, ...u } : s.user })),
  setLang: (lang: 'ua' | 'en') => set({ lang }),
  setCity: (city: string) => set({ city }),
  setPromo: (promo: string | null) => set({ promo }),
  spendBonuses: (n: number) => set((s) => ({ bonuses: Math.max(0, s.bonuses - n) })),
  openMiniCart: (v: boolean) => set({ miniCart: v }),
  openQuickView: (id: string | null) => set({ quickView: id }),
  openMenu: (v: boolean) => set({ menu: v }),
}
