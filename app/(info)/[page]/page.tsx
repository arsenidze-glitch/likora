import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { faq, storeReviews } from '@/lib/data/content'
import { date } from '@/lib/format'
import { Accordion, Stars } from '@/components/kit'
import { PageShell, Prose } from '@/components/page-shell'

type Info = { title: string; lead?: string; blocks?: { h?: string; p: string }[]; kind?: 'faq' | 'reviews' | 'contacts' | 'delivery' }

const pages: Record<string, Info> = {
  about: {
    title: 'Про Likora',
    lead: 'Онлайн-аптека та магазин товарів для здоров’я. Турбота про здоров’я — якість у кожній деталі.',
    blocks: [
      { h: 'Хто ми', p: 'Likora — український онлайн-магазин медичних товарів, вітамінів, дермокосметики та засобів для догляду. Ми працюємо з ліцензованими аптечними складами і отримуємо продукцію лише від виробників та офіційних дистриб’юторів.' },
      { h: 'Як ми працюємо', p: 'Кожне замовлення перевіряє фармацевт: термін придатності, умови зберігання, цілісність упаковки. Термолабільні товари доставляємо в термосумках, а медтехніку — з гарантійним талоном.' },
      { h: 'Консультації', p: 'Наші фармацевти безкоштовно консультують щодня з 8:00 до 22:00 у чаті та за телефоном 0 800 33 44 55. Ми не замінюємо лікаря, але допоможемо розібратися з інструкцією, аналогами та взаємодією препаратів.' },
    ],
  },
  delivery: { title: 'Доставка та оплата', lead: 'Відправляємо по всій Україні щодня. Безкоштовна доставка від 999 ₴.', kind: 'delivery' },
  warranty: {
    title: 'Повернення та гарантія',
    blocks: [
      { h: 'Медична техніка', p: 'На тонометри, глюкометри, небулайзери та термометри діє офіційна гарантія виробника від 1 до 5 років. Для гарантійного обслуговування збережіть чек і гарантійний талон.' },
      { h: 'Повернення', p: 'Неналежної якості товар повертаємо або обмінюємо протягом 14 днів. Відповідно до Постанови КМУ №172, лікарські засоби, медичні вироби та засоби гігієни належної якості поверненню не підлягають.' },
      { h: 'Як оформити', p: 'Напишіть нам на care@likora.com.ua або зателефонуйте 0 800 33 44 55, вкажіть номер замовлення та опис проблеми. Відповідаємо протягом робочого дня.' },
    ],
  },
  offer: {
    title: 'Публічна оферта',
    blocks: [
      { h: '1. Загальні положення', p: 'Цей документ є публічною пропозицією інтернет-магазину likora.com.ua укласти договір купівлі-продажу товарів на викладених умовах. Оформлення замовлення означає повне прийняття умов оферти.' },
      { h: '2. Ціни та оплата', p: 'Ціни вказані в гривнях з урахуванням ПДВ. Продавець має право змінювати ціни до моменту підтвердження замовлення. Оплата здійснюється онлайн або під час отримання.' },
      { h: '3. Доставка', p: 'Строки та вартість доставки визначаються обраним способом і тарифами перевізника. Ризик випадкового пошкодження переходить до покупця в момент отримання.' },
      { h: '4. Лікарські засоби', p: 'Рецептурні препарати відпускаються лише за наявності електронного або паперового рецепта та можуть бути отримані тільки в аптеці.' },
    ],
  },
  privacy: {
    title: 'Політика конфіденційності',
    blocks: [
      { h: 'Які дані ми збираємо', p: 'Ім’я, контактний телефон, email, адресу доставки та історію замовлень — лише для виконання замовлень і програми лояльності.' },
      { h: 'Як захищаємо', p: 'Дані передаються зашифрованим з’єднанням. Платіжні дані обробляє сертифікований PCI DSS платіжний провайдер, ми їх не зберігаємо.' },
      { h: 'Ваші права', p: 'Ви можете запросити, змінити або видалити свої дані, написавши на privacy@likora.com.ua.' },
    ],
  },
  faq: { title: 'Питання та відповіді', lead: 'Не знайшли відповідь? Напишіть фармацевту в чат — відповідаємо за кілька хвилин.', kind: 'faq' },
  reviews: { title: 'Відгуки про магазин', lead: 'Середня оцінка 4.8 на основі понад 12 000 відгуків.', kind: 'reviews' },
  contacts: { title: 'Контакти', kind: 'contacts' },
}

export const dynamicParams = false
export const generateStaticParams = () => Object.keys(pages).map((page) => ({ page }))

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const p = pages[(await params).page]
  return p ? { title: p.title, description: p.lead } : {}
}

function Delivery() {
  const rows = [
    ['Нова пошта — відділення', '1–2 дні', '70 ₴'],
    ['Нова пошта — поштомат', '1–2 дні', '60 ₴'],
    ['Кур’єр по місту', 'Сьогодні або завтра', '99 ₴'],
    ['Самовивіз з аптеки', 'Сьогодні після 18:00', 'Безкоштовно'],
  ]
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left text-xs text-muted-foreground"><th className="p-3 font-semibold">Спосіб</th><th className="p-3 font-semibold">Термін</th><th className="p-3 font-semibold">Вартість</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]} className="border-b border-border last:border-0">{r.map((c, i) => <td key={i} className={i === 0 ? 'p-3 font-semibold' : 'p-3'}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <Prose blocks={[
        { h: 'Оплата', p: 'Карткою Visa/Mastercard онлайн, через Apple Pay та Google Pay, або готівкою чи карткою при отриманні (комісія перевізника 20 ₴ + 2%).' },
        { h: 'Термолабільні товари', p: 'Інсуліни, вакцини та пробіотики з холодовим ланцюгом доставляємо лише кур’єром у термосумці або видаємо в аптеці.' },
      ]} />
    </div>
  )
}

function Contacts() {
  const items = [
    { icon: Phone, t: '0 800 33 44 55', s: 'Безкоштовно по Україні', href: 'tel:0800334455' },
    { icon: Mail, t: 'care@likora.com.ua', s: 'Відповідаємо протягом години', href: 'mailto:care@likora.com.ua' },
    { icon: Clock, t: 'Щодня 8:00–22:00', s: 'Консультації фармацевта' },
    { icon: MapPin, t: 'Київ, вул. Хрещатик, 22', s: 'Аптека та пункт видачі' },
  ]
  return (
    <ul className="grid max-w-3xl gap-3 sm:grid-cols-2">
      {items.map(({ icon: Icon, t, s, href }) => (
        <li key={t} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
          <Icon className="mt-0.5 size-5 text-mint" />
          <span className="flex flex-col">{href ? <a href={href} className="font-bold hover:text-lilac">{t}</a> : <span className="font-bold">{t}</span>}<span className="text-sm text-muted-foreground">{s}</span></span>
        </li>
      ))}
    </ul>
  )
}

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const p = pages[(await params).page]
  if (!p) notFound()
  return (
    <PageShell title={p.title} lead={p.lead}>
      {p.blocks && <Prose blocks={p.blocks} />}
      {p.kind === 'delivery' && <Delivery />}
      {p.kind === 'contacts' && <Contacts />}
      {p.kind === 'faq' && (
        <div className="flex max-w-3xl flex-col gap-6">
          {faq.map((g) => (
            <section key={g.group}>
              <h2 className="mb-1 text-lg font-extrabold">{g.group}</h2>
              <div className="divide-y divide-border border-y border-border">
                {g.items.map((it) => <Accordion key={it.q} title={it.q}><p className="pb-4 text-sm leading-relaxed text-muted-foreground">{it.a}</p></Accordion>)}
              </div>
            </section>
          ))}
        </div>
      )}
      {p.kind === 'reviews' && (
        <ul className="grid gap-3 md:grid-cols-2">
          {storeReviews.map((r) => (
            <li key={r.id} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between"><span className="font-bold">{r.author}</span><Stars value={r.rating} /></div>
              <p className="text-sm leading-relaxed">{r.text}</p>
              <p className="font-mono text-[11px] text-muted-foreground">{r.city} · {date(r.date)}</p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  )
}
