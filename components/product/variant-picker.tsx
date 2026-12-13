'use client'

import { cn } from '@/lib/utils'
import { uah } from '@/lib/format'
import type { Product } from '@/lib/types'
import { Select } from '@/components/kit'

export function VariantPicker({ product, value, onChange }: { product: Product; value: Record<string, string>; onChange: (v: Record<string, string>) => void }) {
  if (!product.variants?.length) return null
  return (
    <div className="flex flex-col gap-4">
      {product.variants.map((g) => {
        const current = g.options.find((o) => o.id === value[g.id]) ?? g.options[0]
        const set = (id: string) => onChange({ ...value, [g.id]: id })
        return (
          <fieldset key={g.id} className="flex flex-col gap-2">
            <legend className="mb-2 text-xs font-semibold text-muted-foreground">
              {g.name}: <span className="font-bold text-foreground">{current.label}</span>
            </legend>
            {g.display === 'select' ? (
              <Select
                aria-label={g.name}
                value={current.id}
                onChange={(e) => set(e.target.value)}
                options={g.options.map((o) => ({ value: o.id, label: `${o.label}${o.delta ? ` (${o.delta > 0 ? '+' : '−'}${uah(Math.abs(o.delta))})` : ''}${o.stock === 'out' ? ' — немає' : ''}`, disabled: o.stock === 'out' }))}
              />
            ) : (
              <div role="radiogroup" aria-label={g.name} className={cn('flex flex-wrap gap-2', g.display === 'cards' && 'grid grid-cols-2 sm:grid-cols-3')}>
                {g.options.map((o) => {
                  const active = current.id === o.id
                  const out = o.stock === 'out'
                  return (
                    <button
                      key={o.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      disabled={out}
                      onClick={() => set(o.id)}
                      className={cn(
                        'relative rounded-md border text-left transition-all focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-40',
                        g.display === 'cards' ? 'flex flex-col gap-0.5 px-3 py-2.5' : 'h-10 px-3.5 text-sm font-semibold',
                        active ? 'border-primary bg-primary/[0.04] ring-1 ring-primary' : 'border-input bg-card hover:border-primary/50',
                      )}
                    >
                      <span className={cn(g.display === 'cards' && 'text-sm font-bold', out && 'line-through')}>{o.label}</span>
                      {g.display === 'cards' && (
                        <span className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                          {o.hint}
                          {o.delta ? <span className="font-mono font-semibold text-foreground">{o.delta > 0 ? '+' : '−'}{uah(Math.abs(o.delta))}</span> : null}
                        </span>
                      )}
                      {o.stock === 'low' && <span className="absolute -top-1.5 -right-1.5 size-2.5 rounded-full border-2 border-card bg-lilac" aria-label="закінчується" />}
                      {o.stock === 'order' && g.display !== 'cards' && <span className="ml-1 text-[10px] text-muted-foreground">під замовл.</span>}
                      {o.hint && g.display === 'buttons' && <span className="ml-1.5 text-[10px] font-semibold text-lilac">{o.hint}</span>}
                    </button>
                  )
                })}
              </div>
            )}
          </fieldset>
        )
      })}
    </div>
  )
}
