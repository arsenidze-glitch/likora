'use client'

import Link from 'next/link'
import { useEffect, useRef, type ReactNode, type InputHTMLAttributes, type ButtonHTMLAttributes } from 'react'
import { ChevronDown, ChevronRight, Minus, Plus, Star, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { btn, type BtnSize, type BtnVariant } from '@/lib/btn'

export { btn }
import { stockMeta, uah } from '@/lib/format'
import type { Badge, Stock } from '@/lib/types'

/* ——— Buttons ——— */
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: BtnVariant
  size?: BtnSize
  loading?: boolean
}
export function Btn({ variant, size, loading, className, children, disabled, ...rest }: BtnProps) {
  return (
    <button className={cn(btn(variant, size), className)} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading && <span className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden />}
      {children}
    </button>
  )
}

/* ——— Badges ——— */
const badgeMeta: Record<Badge, { label: string; cls: string }> = {
  hit: { label: 'Хіт', cls: 'bg-primary text-primary-foreground' },
  new: { label: 'Новинка', cls: 'bg-mint text-accent-foreground' },
  sale: { label: 'Акція', cls: 'bg-lilac text-primary-foreground' },
  rx: { label: 'Rx · За рецептом', cls: 'bg-card text-destructive border border-destructive/30' },
  eco: { label: 'Eco', cls: 'bg-mint-soft text-primary' },
  gift: { label: 'Подарунок', cls: 'bg-lilac-soft text-lilac' },
}
export function Badges({ badges, discount, className }: { badges: Badge[]; discount?: number; className?: string }) {
  if (!badges.length && !discount) return null
  return (
    <div className={cn('flex flex-wrap gap-1', className)}>
      {discount ? <span className="rounded-sm bg-lilac px-1.5 py-0.5 font-mono text-[11px] font-bold text-primary-foreground">−{discount}%</span> : null}
      {badges.filter((b) => !(b === 'sale' && discount)).map((b) => (
        <span key={b} className={cn('rounded-sm px-1.5 py-0.5 text-[11px] font-bold leading-4', badgeMeta[b].cls)}>
          {badgeMeta[b].label}
        </span>
      ))}
    </div>
  )
}
export function Chip({ children, active, onClick, className }: { children: ReactNode; active?: boolean; onClick?: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors',
        active ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-foreground hover:border-primary/40',
        className,
      )}
    >
      {children}
    </button>
  )
}

/* ——— Rating / stock / price ——— */
export function Stars({ value, size = 12, className }: { value: number; size?: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-center', className)} role="img" aria-label={`Рейтинг ${value} з 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="relative" style={{ width: size, height: size }}>
          <Star className="absolute inset-0 text-border" fill="currentColor" strokeWidth={0} style={{ width: size, height: size }} />
          <span className="absolute inset-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, value - i + 1)) * 100}%` }}>
            <Star className="text-lilac" fill="currentColor" strokeWidth={0} style={{ width: size, height: size }} />
          </span>
        </span>
      ))}
    </span>
  )
}
export function StockLabel({ stock, className }: { stock: Stock; className?: string }) {
  const m = stockMeta[stock]
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold', m.tone, className)}>
      <span className={cn('size-1.5 rounded-full', m.dot)} aria-hidden />
      {m.label}
    </span>
  )
}
export function Price({ price, oldPrice, size = 'md', className }: { price: number; oldPrice?: number; size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2', className)}>
      <span className={cn('font-extrabold tabular-nums tracking-tight', oldPrice ? 'text-lilac' : 'text-foreground', { sm: 'text-base', md: 'text-lg', lg: 'text-2xl', xl: 'text-4xl' }[size])}>
        {uah(price)}
      </span>
      {oldPrice ? (
        <span className={cn('tabular-nums text-muted-foreground line-through', size === 'xl' ? 'text-lg' : 'text-xs')}>
          <span className="sr-only">Стара ціна </span>
          {uah(oldPrice)}
        </span>
      ) : null}
    </div>
  )
}

/* ——— Quantity ——— */
export function Qty({ value, onChange, min = 1, max = 99, size = 'md', className }: { value: number; onChange: (v: number) => void; min?: number; max?: number; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const h = { sm: 'h-8', md: 'h-10', lg: 'h-12' }[size]
  return (
    <div className={cn('inline-flex items-stretch overflow-hidden rounded-md border border-input bg-card', h, className)}>
      <button type="button" className="grid w-9 place-items-center text-foreground hover:bg-secondary disabled:opacity-40" onClick={() => onChange(value - 1)} disabled={value <= min - 1 || (min > 0 && value <= min)} aria-label="Зменшити кількість">
        <Minus className="size-3.5" />
      </button>
      <input
        className="w-9 bg-transparent text-center text-sm font-bold tabular-nums outline-none"
        inputMode="numeric"
        aria-label="Кількість"
        value={value}
        onChange={(e) => {
          const v = parseInt(e.target.value.replace(/\D/g, '') || '0', 10)
          onChange(Math.min(max, v))
        }}
        onBlur={(e) => {
          if (!e.target.value || +e.target.value < min) onChange(min)
        }}
      />
      <button type="button" className="grid w-9 place-items-center text-foreground hover:bg-secondary disabled:opacity-40" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Збільшити кількість">
        <Plus className="size-3.5" />
      </button>
    </div>
  )
}

/* ——— Form controls ——— */
export function Field({ label, error, hint, className, id, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string }) {
  const fid = id ?? rest.name
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={fid} className="text-xs font-semibold text-muted-foreground">
        {label}
        {rest.required && <span className="text-destructive"> *</span>}
      </label>
      <input
        id={fid}
        aria-invalid={!!error || undefined}
        aria-describedby={error ? `${fid}-err` : undefined}
        className={cn(
          'h-11 rounded-md border bg-card px-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground/70 focus:border-primary focus:ring-3 focus:ring-ring/30 disabled:bg-muted',
          error ? 'border-destructive' : 'border-input',
        )}
        {...rest}
      />
      {error ? (
        <p id={`${fid}-err`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}
export function Textarea({ label, className, ...rest }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={rest.id ?? rest.name} className="text-xs font-semibold text-muted-foreground">
        {label}
      </label>
      <textarea id={rest.id ?? rest.name} className="min-h-24 rounded-md border border-input bg-card px-3 py-2 text-sm leading-relaxed outline-none focus:border-primary focus:ring-3 focus:ring-ring/30" {...rest} />
    </div>
  )
}
export function Select({ label, options, className, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string; options: { value: string; label: string; disabled?: boolean }[] }) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && (
        <label htmlFor={rest.id ?? rest.name} className="text-xs font-semibold text-muted-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        <select id={rest.id ?? rest.name} className="h-11 w-full appearance-none rounded-md border border-input bg-card pr-9 pl-3 text-sm font-medium outline-none focus:border-primary focus:ring-3 focus:ring-ring/30" {...rest}>
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
      </div>
    </div>
  )
}
export function Check({ checked, onChange, children, count, disabled, type = 'checkbox', name }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode; count?: number; disabled?: boolean; type?: 'checkbox' | 'radio'; name?: string }) {
  return (
    <label className={cn('group flex cursor-pointer items-center gap-2.5 py-1 text-sm', disabled && 'cursor-not-allowed opacity-45')}>
      <input type={type} name={name} className="peer sr-only" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span
        className={cn(
          'grid size-4.5 shrink-0 place-items-center border transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50',
          type === 'radio' ? 'rounded-full' : 'rounded-[4px]',
          checked ? 'border-primary bg-primary' : 'border-input bg-card group-hover:border-primary/60',
        )}
        aria-hidden
      >
        {checked && (type === 'radio' ? <span className="size-1.5 rounded-full bg-primary-foreground" /> : <svg viewBox="0 0 12 12" className="size-3 text-primary-foreground"><path d="M2.5 6.2l2.2 2.2 4.8-4.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>)}
      </span>
      <span className="min-w-0 flex-1 leading-snug">{children}</span>
      {count !== undefined && <span className="font-mono text-[11px] text-muted-foreground tabular-nums">{count}</span>}
    </label>
  )
}
export function Switch({ checked, onChange, label, desc }: { checked: boolean; onChange: (v: boolean) => void; label: string; desc?: string }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 py-3">
      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold">{label}</span>
        {desc && <span className="text-xs leading-relaxed text-muted-foreground">{desc}</span>}
      </span>
      <input type="checkbox" role="switch" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className={cn('relative mt-0.5 h-6 w-10 shrink-0 rounded-full transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50', checked ? 'bg-primary' : 'bg-input')} aria-hidden>
        <span className={cn('absolute top-1 size-4 rounded-full bg-card shadow transition-transform', checked ? 'translate-x-5' : 'translate-x-1')} />
      </span>
    </label>
  )
}

/* ——— Overlays (native dialog) ——— */
function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  useEffect(() => {
    const d = ref.current
    if (!d) return
    const h = () => onClose()
    d.addEventListener('close', h)
    return () => d.removeEventListener('close', h)
  }, [onClose])
  return ref
}
export function Modal({ open, onClose, title, children, className, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; className?: string; wide?: boolean }) {
  const ref = useDialog(open, onClose)
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn('m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] overflow-y-auto rounded-xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-transparent open:animate-in open:fade-in-0 open:zoom-in-95', wide ? 'max-w-5xl' : 'max-w-lg', className)}
    >
      {open && (
        <div className="flex flex-col">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-card px-5 py-3.5">
            <h2 className="text-base font-bold">{title}</h2>
            <button className={btn('ghost', 'icon-sm')} onClick={onClose} aria-label="Закрити">
              <X />
            </button>
          </div>
          <div className="p-5">{children}</div>
        </div>
      )}
    </dialog>
  )
}
export function Drawer({ open, onClose, title, children, footer, side = 'right', className }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; side?: 'right' | 'left' | 'bottom'; className?: string }) {
  const ref = useDialog(open, onClose)
  const pos = {
    right: 'ml-auto mr-0 h-dvh max-h-dvh w-full max-w-md open:slide-in-from-right',
    left: 'mr-auto ml-0 h-dvh max-h-dvh w-full max-w-sm open:slide-in-from-left',
    bottom: 'mb-0 mt-auto max-h-[88dvh] w-full max-w-none rounded-t-xl open:slide-in-from-bottom',
  }[side]
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn('border-0 bg-card p-0 text-foreground shadow-2xl backdrop:bg-transparent open:animate-in open:duration-300', pos, className)}
    >
      {open && (
        <div className={cn('flex flex-col', side === 'bottom' ? 'max-h-[88dvh]' : 'h-full')}>
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
            <h2 className="text-base font-bold">{title}</h2>
            <button className={btn('ghost', 'icon-sm')} onClick={onClose} aria-label="Закрити">
              <X />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
          {footer && <div className="border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
        </div>
      )}
    </dialog>
  )
}

/* ——— Navigation ——— */
export function Crumbs({ items, className }: { items: { label: string; href?: string }[]; className?: string }) {
  return (
    <nav aria-label="Хлібні крихти" className={cn('scrollbar-none -mx-3 overflow-x-auto px-3', className)}>
      <ol className="flex items-center gap-1 text-xs whitespace-nowrap text-muted-foreground">
        <li>
          <Link href="/" className="hover:text-foreground">
            Головна
          </Link>
        </li>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight className="size-3" aria-hidden />
            {it.href && i < items.length - 1 ? (
              <Link href={it.href} className="hover:text-foreground">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-foreground">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
export function SectionHead({ title, href, linkLabel = 'Дивитися всі', kicker, children, className }: { title: string; href?: string; linkLabel?: string; kicker?: string; children?: ReactNode; className?: string }) {
  return (
    <div className={cn('mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-2', className)}>
      <div className="flex flex-col gap-1">
        {kicker && <span className="font-mono text-[11px] font-semibold tracking-wider text-lilac uppercase">{kicker}</span>}
        <h2 className="text-xl font-extrabold tracking-tight text-balance md:text-2xl">{title}</h2>
      </div>
      <div className="flex items-center gap-3">
        {children}
        {href && (
          <Link href={href} className="group inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-lilac">
            {linkLabel}
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </div>
  )
}
export function Accordion({ title, children, defaultOpen, className, meta }: { title: ReactNode; children: ReactNode; defaultOpen?: boolean; className?: string; meta?: ReactNode }) {
  return (
    <details open={defaultOpen} className={cn('group border-b border-border', className)}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">{title}</span>
        <span className="flex items-center gap-2">
          {meta}
          <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
        </span>
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  )
}
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton rounded-md', className)} aria-hidden />
}
export function Empty({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-input bg-card px-6 py-14 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-mint-soft text-primary [&_svg]:size-6">{icon}</span>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground">{text}</p>
      {action}
    </div>
  )
}
export function Price2({ value }: { value: number }) {
  return <span className="tabular-nums">{uah(value)}</span>
}
