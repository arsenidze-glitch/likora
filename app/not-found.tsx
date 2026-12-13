import Link from 'next/link'
import { btn } from '@/lib/btn'
import { SearchBox } from '@/components/layout/search-box'

export default function NotFound() {
  return (
    <div className="container-x flex flex-col items-center gap-4 py-20 text-center">
      <p className="font-mono text-6xl font-extrabold text-lilac">404</p>
      <h1 className="text-2xl font-extrabold tracking-tight">Сторінку не знайдено</h1>
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Можливо, товар закінчився або посилання застаріло. Спробуйте пошук.</p>
      <div className="w-full max-w-md"><SearchBox /></div>
      <Link href="/" className={btn('primary', 'lg')}>На головну</Link>
    </div>
  )
}
