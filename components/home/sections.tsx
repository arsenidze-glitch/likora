import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BadgeCheck, Headset, RotateCcw, ShieldCheck, Snowflake, Truck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { byBadge, getBrands, getCategories, getPosts, getPromotions } from '@/lib/data/api'
import { storeReviews } from '@/lib/data/content'
import { date } from '@/lib/format'
import type { Product } from '@/lib/types'
import { SectionHead, Stars } from '@/components/kit'
import { ProductCard } from '@/components/product/product-card'

export function Hero() {
  const [, skin, dev] = getPromotions()
  return (
    <section className="grid gap-2.5 lg:grid-cols-[1.75fr_1fr] lg:grid-rows-2" aria-label="Головні пропозиції">
      <Link href="/promotions/zymovyi-imunitet" className="group relative isolate flex min-h-[340px] overflow-hidden rounded-xl bg-primary text-primary-foreground lg:row-span-2 lg:min-h-[440px]">
        <Image src="/promo/hero.png" alt="Фармацевт у сучасній аптеці Likora" fill priority sizes="(min-width:1024px) 62vw, 100vw" className="-z-10 object-cover object-right transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/85 to-primary/0 md:via-primary/70" />
        <div className="flex max-w-lg flex-col justify-between gap-6 p-6 md:p-9">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-mint uppercase">
            <Snowflake className="size-3.5" /> Сезонна пропозиція · до 15.01
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl leading-[1.05] font-extrabold tracking-tight text-balance md:text-5xl">
              Імунітет без вихідних
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/80 md:text-base">
              До <b className="text-mint">−25%</b> на вітамін D3, Омега-3 та комплекси. Фармацевт допоможе підібрати дозування безкоштовно.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-11 items-center gap-2 rounded-md bg-mint px-5 text-sm font-bold text-accent-foreground transition-colors group-hover:bg-card">
              Обрати вітаміни <ArrowRight className="size-4" />
            </span>
            <span className="rounded-md border border-primary-foreground/25 px-3 py-2 font-mono text-xs">
              Промокод <b className="text-mint">LIKORA10</b>
            </span>
          </div>
        </div>
      </Link>
      {[skin, dev].map((p, i) => (
        <Link key={p.slug} href={`/promotions/${p.slug}`} className={cn('group relative isolate flex min-h-[170px] overflow-hidden rounded-xl', i === 0 ? 'bg-mint-soft' : 'bg-lilac-soft')}>
          <Image src={p.image} alt="" fill sizes="(min-width:1024px) 36vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className={cn('absolute inset-0 -z-10 bg-gradient-to-r', i === 0 ? 'from-mint-soft via-mint-soft/90 to-transparent' : 'from-lilac-soft via-lilac-soft/90 to-transparent')} />
          <div className="flex max-w-[62%] flex-col justify-between gap-3 p-5">
            <span className={cn('w-fit rounded-sm px-2 py-0.5 font-mono text-xs font-bold', i === 0 ? 'bg-primary text-primary-foreground' : 'bg-lilac text-primary-foreground')}>{p.discount}</span>
            <div>
              <h2 className="text-lg leading-tight font-extrabold text-balance">{p.title}</h2>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{p.subtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
              Детальніше <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </section>
  )
}

export function CategoryBento() {
  const cats = getCategories()
  return (
    <section aria-label="Популярні категорії">
      <SectionHead title="Каталог за потребою" href="/catalog" linkLabel="Увесь каталог" kicker="Категорії" />
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 lg:grid-cols-6">
        {cats.map((c, i) => (
          <div key={c.slug} className={cn('group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card', i === 0 && 'md:col-span-2 md:row-span-2')}>
            <Link href={`/catalog/${c.slug}`} className="flex flex-1 flex-col gap-1 p-3.5">
              <span className="text-sm font-extrabold group-hover:text-lilac md:text-base">{c.name}</span>
              <span className="text-xs text-muted-foreground">{c.short}</span>
              <span className={cn('relative mx-auto mt-2 w-full flex-1', i === 0 ? 'aspect-[4/3] md:aspect-auto md:min-h-60' : 'aspect-[4/3]')}>
                <Image src={c.image} alt="" fill sizes="(min-width:1024px) 20vw, 45vw" className="object-contain transition-transform duration-500 group-hover:scale-105" />
              </span>
            </Link>
            <ul className={cn('flex flex-wrap gap-1 border-t border-dashed border-border p-2.5', i !== 0 && 'hidden md:flex')}>
              {c.subs.slice(0, i === 0 ? 4 : 2).map((s) => (
                <li key={s.slug}>
                  <Link href={`/catalog/${c.slug}/${s.slug}`} className="block rounded-sm bg-secondary px-2 py-1 text-[11px] font-semibold hover:bg-mint-soft">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Collection({ title, text, image, href, products, tone = 'mint' }: { title: string; text: string; image: string; href: string; products: Product[]; tone?: 'mint' | 'lilac' }) {
  return (
    <section className={cn('grid gap-2.5 rounded-2xl p-2.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]', tone === 'mint' ? 'bg-mint-soft' : 'bg-lilac-soft')} aria-label={title}>
      <Link href={href} className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-xl p-5 text-primary-foreground">
        <Image src={image} alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
        <span className="font-mono text-[11px] font-semibold tracking-widest text-mint uppercase">Підбірка</span>
        <h2 className="mt-1 text-2xl leading-tight font-extrabold text-balance">{title}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/80">{text}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-mint">
          Уся підбірка <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} layout="compact" />
        ))}
      </div>
    </section>
  )
}

export function SaleBlock({ products }: { products: Product[] }) {
  return (
    <section aria-label="Знижки">
      <SectionHead title="Ціни тижня" href="/sale" kicker="Знижки до −30%" />
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-5">
        <Link href="/sale" className="group relative col-span-2 flex flex-col justify-between overflow-hidden rounded-xl bg-lilac p-5 text-primary-foreground md:col-span-1 md:row-span-2">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-primary-foreground/80 uppercase">Розпродаж</span>
            <p className="mt-2 text-6xl leading-none font-extrabold tracking-tighter">−30%</p>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">Оновлюємо ціни щопонеділка. Встигніть до кінця тижня.</p>
          </div>
          <div className="relative mt-4 aspect-square w-full">
            <Image src="/products/serum.png" alt="" fill sizes="240px" className="object-contain drop-shadow-xl transition-transform duration-500 group-hover:-rotate-3" />
          </div>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold">
            Усі знижки <ArrowRight className="size-4" />
          </span>
        </Link>
        {products.slice(0, 8).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}

export function Brands() {
  return (
    <section aria-label="Популярні бренди">
      <SectionHead title="Бренди, яким довіряють" href="/brands" linkLabel="Усі бренди" />
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-5">
        {getBrands().map((b) => (
          <li key={b.slug}>
            <Link href={`/brands/${b.slug}`} className="group flex h-24 flex-col items-center justify-center gap-1 bg-card px-3 text-center transition-colors hover:bg-mint-soft">
              <span className="text-lg font-extrabold tracking-tight text-primary group-hover:text-lilac">{b.name}</span>
              <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                {b.country} · {b.focus}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

const perks = [
  { icon: BadgeCheck, title: 'Лише оригінали', text: 'Офіційні дистриб’ютори та сертифікати' },
  { icon: Truck, title: 'Доставка від 1 дня', text: 'Безкоштовно від 1200 ₴' },
  { icon: Snowflake, title: 'Холодовий ланцюг', text: 'Термопакети для чутливих ліків' },
  { icon: Headset, title: 'Фармацевт онлайн', text: 'Безкоштовна консультація 8–22' },
  { icon: RotateCcw, title: '14 днів на повернення', text: 'Для техніки та косметики' },
  { icon: ShieldCheck, title: 'Гарантія до 5 років', text: 'На медтехніку MediSense' },
]
export function Perks() {
  return (
    <section aria-label="Переваги" className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3 xl:grid-cols-6">
      {perks.map((p) => (
        <div key={p.title} className="flex items-start gap-3 bg-card p-4">
          <p.icon className="mt-0.5 size-5 shrink-0 text-lilac" />
          <div>
            <h3 className="text-sm font-bold">{p.title}</h3>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{p.text}</p>
          </div>
        </div>
      ))}
    </section>
  )
}

export function Pharmacist() {
  return (
    <section className="grid overflow-hidden rounded-2xl bg-primary text-primary-foreground md:grid-cols-[1fr_1.1fr]" aria-label="Консультація фармацевта">
      <div className="relative min-h-60">
        <Image src="/promo/pharmacist.png" alt="Фармацевт Likora консультує клієнта" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
        <span className="font-mono text-[11px] font-semibold tracking-widest text-mint uppercase">Likora Care</span>
        <h2 className="text-2xl leading-tight font-extrabold text-balance md:text-3xl">Не впевнені, що обрати? Запитайте фармацевта</h2>
        <p className="max-w-md text-sm leading-relaxed text-primary-foreground/80">
          17 фармацевтів з досвідом від 5 років відповідають у чаті та телефоном. Допоможемо з аналогами, взаємодією препаратів та дозуванням для дітей.
        </p>
        <dl className="grid max-w-md grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-4">
          {[['2 хв', 'середній час відповіді'], ['4.9', 'оцінка консультацій'], ['38 тис.', 'консультацій за рік']].map(([v, l]) => (
            <div key={l}>
              <dt className="sr-only">{l}</dt>
              <dd className="text-xl font-extrabold text-mint">{v}</dd>
              <dd className="text-[11px] leading-snug text-primary-foreground/70">{l}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-2">
          <a href="tel:0800334455" className="inline-flex h-11 items-center rounded-md bg-mint px-5 text-sm font-bold text-accent-foreground hover:bg-mint/85">
            0 800 33 44 55
          </a>
          <Link href="/contacts" className="inline-flex h-11 items-center rounded-md border border-primary-foreground/25 px-5 text-sm font-bold hover:bg-primary-foreground/10">
            Написати в чат
          </Link>
        </div>
      </div>
    </section>
  )
}

export function ReviewsAndBlog() {
  const posts = getPosts().slice(0, 3)
  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
      <div>
        <SectionHead title="Відгуки покупців" href="/reviews" linkLabel="Усі відгуки" />
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
            <span className="text-4xl font-extrabold tracking-tighter">4.9</span>
            <div className="flex flex-col gap-1">
              <Stars value={4.9} size={16} />
              <span className="text-xs text-muted-foreground">на основі 12 480 оцінок магазину</span>
            </div>
          </div>
          {storeReviews.slice(0, 3).map((r) => (
            <figure key={r.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <figcaption className="text-sm font-bold">
                  {r.author} <span className="font-normal text-muted-foreground">· {r.city}</span>
                </figcaption>
                <Stars value={r.rating} />
              </div>
              <blockquote className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">{r.text}</blockquote>
            </figure>
          ))}
        </div>
      </div>
      <div>
        <SectionHead title="Корисно знати" href="/blog" linkLabel="Блог" kicker="Від лікарів і фармацевтів" />
        <div className="grid gap-2.5 md:grid-cols-2">
          {posts.map((p, i) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className={cn('group flex overflow-hidden rounded-xl border border-border bg-card', i === 0 ? 'flex-col md:row-span-2' : 'flex-row')}>
              <span className={cn('relative shrink-0 overflow-hidden', i === 0 ? 'aspect-[16/10] w-full' : 'w-32 md:w-40')}>
                <Image src={p.image} alt="" fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </span>
              <span className="flex flex-col gap-1.5 p-4">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-lilac uppercase">
                  {p.category} · {p.readMin} хв
                </span>
                <span className="leading-snug font-bold text-balance group-hover:text-lilac">{p.title}</span>
                {i === 0 && <span className="text-sm leading-relaxed text-muted-foreground">{p.excerpt}</span>}
                <span className="mt-auto text-[11px] text-muted-foreground">{date(p.date)}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SeoText() {
  return (
    <section className="rounded-xl border border-border bg-card p-6 md:p-8" aria-label="Про магазин">
      <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
        <h2 className="text-lg font-extrabold text-balance">Likora — інтернет-аптека з турботою про кожну деталь</h2>
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground md:columns-2 md:block md:gap-8 [&>p]:mb-3">
          <p>Likora — це сучасна інтернет-аптека та магазин товарів для здоров’я з доставкою по всій Україні. У каталозі понад 18 000 позицій: безрецептурні ліки, вітаміни та харчові добавки, аптечна дермокосметика, медична техніка для дому, засоби для мами та малюка, а також товари особистої гігієни.</p>
          <p>Ми працюємо лише з офіційними дистриб’юторами та виробниками, зберігаємо препарати з дотриманням температурного режиму, а термолабільні товари відправляємо в термопакетах. Кожне замовлення комплектує фармацевт.</p>
          <p>Оформити замовлення можна без реєстрації за хвилину. Доставка Новою поштою, кур’єром або самовивіз з аптек-партнерів — безкоштовно від 1200 ₴. Учасники Likora Club отримують до 7% бонусами з кожної покупки.</p>
          <p>Пам’ятайте: інформація на сайті має ознайомчий характер. Перед застосуванням лікарських засобів проконсультуйтеся з лікарем та ознайомтеся з інструкцією.</p>
        </div>
      </div>
    </section>
  )
}

export const saleProducts = () => byBadge('sale')
