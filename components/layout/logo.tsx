import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn('size-9', className)} aria-hidden>
      <path d="M38 9.5A20 20 0 1 0 41.5 34" fill="none" stroke="var(--lilac)" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="18" y="10" width="11" height="27" rx="5.5" fill="var(--primary)" />
      <path d="M18 23.5V15.5a5.5 5.5 0 0 1 11 0v8z" fill="var(--mint)" />
      <path d="M33 8.5h6M36 5.5v6" stroke="var(--mint)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M9 27c4-1.5 7 .5 8.5 4-4 1-7-.5-8.5-4z" fill="var(--lilac)" />
      <circle cx="40" cy="38.5" r="1.6" fill="var(--mint)" />
    </svg>
  )
}

export function Logo({ className, invert, tagline }: { className?: string; invert?: boolean; tagline?: boolean }) {
  return (
    <Link href="/" className={cn('group inline-flex shrink-0 items-center gap-2', className)} aria-label="Likora — на головну">
      <LogoMark />
      <span className="flex flex-col">
        <span className={cn('flex items-center text-[22px] leading-none font-bold tracking-[0.18em]', invert ? 'text-primary-foreground' : 'text-primary')}>
          LIK
          <span className="relative mx-[0.06em] inline-block size-[0.78em] rounded-full border-[0.13em] border-mint" aria-hidden>
            <span className="absolute right-[12%] bottom-[14%] h-[45%] w-[30%] rotate-[35deg] rounded-[60%_0] bg-lilac" />
          </span>
          RA
        </span>
        {tagline && <span className={cn('mt-1 text-[9px] font-semibold tracking-[0.16em] uppercase', invert ? 'text-mint' : 'text-lilac')}>Турбота про здоров’я</span>}
      </span>
    </Link>
  )
}
