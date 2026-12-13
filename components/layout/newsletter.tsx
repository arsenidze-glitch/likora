'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { actions } from '@/lib/store'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'loading' | 'done'>('idle')
  if (state === 'done')
    return (
      <p className="flex items-center gap-2 rounded-md bg-mint/15 px-4 py-3 text-sm font-semibold text-mint" role="status">
        <Check className="size-4" /> Готово! Промокод LIKORA10 надіслано на {email}
      </p>
    )
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        if (!/^\S+@\S+\.\S+$/.test(email)) return setState('error')
        setState('loading')
        setTimeout(() => {
          setState('done')
          actions.toast({ title: 'Підписку оформлено', text: 'Промокод LIKORA10 уже чекає на пошті', tone: 'ok' })
        }, 700)
      }}
      className="flex flex-col gap-1.5"
    >
      <div className="flex gap-2">
        <label htmlFor="nl-email" className="sr-only">Email</label>
        <input
          id="nl-email"
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setState('idle') }}
          placeholder="Ваш email"
          aria-invalid={state === 'error' || undefined}
          className="h-11 min-w-0 flex-1 rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-3 text-sm text-primary-foreground outline-none placeholder:text-primary-foreground/50 focus:border-mint"
        />
        <button disabled={state === 'loading'} className="h-11 shrink-0 rounded-md bg-mint px-5 text-sm font-bold text-accent-foreground hover:bg-mint/85 disabled:opacity-60">
          {state === 'loading' ? 'Надсилаємо…' : 'Підписатися'}
        </button>
      </div>
      {state === 'error' && <p className="text-xs font-medium text-destructive-foreground text-[#f2a5a1]">Введіть коректний email</p>}
    </form>
  )
}
