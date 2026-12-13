import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { getCategories } from '@/lib/data/api'
import { Logo } from './logo'
import { Newsletter } from './newsletter'

const cols = [
  { title: 'Покупцям', links: [['Доставка і оплата', '/delivery'], ['Гарантія та повернення', '/warranty'], ['Часті питання', '/faq'], ['Відгуки про магазин', '/reviews'], ['Акції', '/promotions'], ['Розпродаж', '/sale']] },
  { title: 'Компанія', links: [['Про Likora', '/about'], ['Контакти', '/contacts'], ['Блог', '/blog'], ['Бренди', '/brands'], ['Новинки', '/new']] },
  { title: 'Кабінет', links: [['Увійти', '/account/login'], ['Реєстрація', '/account/register'], ['Мої замовлення', '/account/orders'], ['Обране', '/favorites'], ['Порівняння', '/compare'], ['Likora Club', '/account/bonuses']] },
]

export function Footer() {
  return (
    <footer className="mt-12 bg-primary pb-20 text-primary-foreground lg:pb-0">
      <div className="border-b border-primary-foreground/10">
        <div className="container-x grid gap-6 py-8 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-extrabold">Розсилка Likora: −10% на перше замовлення</h2>
            <p className="text-sm text-primary-foreground/70">Персональні акції, нагадування про курс вітамінів і поради фармацевтів. Не частіше 1 разу на тиждень.</p>
          </div>
          <Newsletter />
        </div>
      </div>
      <div className="container-x grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo invert tagline />
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">Інтернет-аптека та магазин товарів для здоров’я. Ліцензія МОЗ України на роздрібну торгівлю лікарськими засобами № 1287 від 14.03.2019.</p>
          <ul className="flex flex-col gap-2 text-sm">
            <li><a href="tel:0800334455" className="flex items-center gap-2 font-bold"><Phone className="size-4 text-mint" /> 0 800 33 44 55</a></li>
            <li className="flex items-center gap-2 text-primary-foreground/80"><Mail className="size-4 text-mint" /> hello@likora.com.ua</li>
            <li className="flex items-center gap-2 text-primary-foreground/80"><Clock className="size-4 text-mint" /> Щодня 8:00–22:00</li>
            <li className="flex items-center gap-2 text-primary-foreground/80"><MapPin className="size-4 text-mint" /> Київ, вул. Хрещатик, 15</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-xs font-bold tracking-wider text-mint uppercase">Каталог</h3>
          <ul className="flex flex-col gap-2 text-sm text-primary-foreground/80">
            {getCategories().map((c) => (
              <li key={c.slug}><Link href={`/catalog/${c.slug}`} className="hover:text-primary-foreground">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-3 text-xs font-bold tracking-wider text-mint uppercase">{c.title}</h3>
            <ul className="flex flex-col gap-2 text-sm text-primary-foreground/80">
              {c.links.map(([l, h]) => (
                <li key={h}><Link href={h} className="hover:text-primary-foreground">{l}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-primary-foreground/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Likora · likora.com.ua. Самолікування може бути шкідливим для вашого здоров’я.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/offer" className="hover:text-primary-foreground">Публічна оферта</Link>
            <Link href="/privacy" className="hover:text-primary-foreground">Політика конфіденційності</Link>
            <span className="flex gap-1.5" aria-label="Способи оплати">
              {['VISA', 'Mastercard', 'Apple Pay', 'Google Pay'].map((m) => (
                <span key={m} className="rounded-sm border border-primary-foreground/20 px-1.5 py-0.5 font-mono text-[10px] text-primary-foreground/80">{m}</span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
