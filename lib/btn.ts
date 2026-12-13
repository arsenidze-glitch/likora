import { cn } from '@/lib/utils'

export type BtnVariant = 'primary' | 'accent' | 'outline' | 'ghost' | 'soft' | 'danger'
export type BtnSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'

export const btn = (variant: BtnVariant = 'primary', size: BtnSize = 'md') =>
  cn(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-semibold transition-[background,color,box-shadow,transform] outline-none focus-visible:ring-3 focus-visible:ring-ring/60 active:translate-y-px disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0',
    {
      primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
      accent: 'bg-accent text-accent-foreground hover:bg-accent/85',
      outline: 'border border-input bg-card text-foreground hover:border-primary/50 hover:bg-secondary',
      ghost: 'text-foreground hover:bg-secondary',
      soft: 'bg-secondary text-secondary-foreground hover:bg-mint-soft',
      danger: 'bg-destructive/10 text-destructive hover:bg-destructive/15',
    }[variant],
    { sm: 'h-8 px-3 text-xs', md: 'h-10 px-4 text-sm', lg: 'h-12 px-6 text-sm', icon: 'size-10', 'icon-sm': 'size-8' }[size],
  )
