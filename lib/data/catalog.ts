import type { Brand, Category } from '@/lib/types'

export const categories: Category[] = [
  {
    slug: 'liky',
    name: 'Ліки',
    short: 'Безрецептурні препарати',
    icon: 'pill',
    image: '/products/painkiller.png',
    tone: 'mint',
    subs: [
      { slug: 'zastuda', name: 'Застуда та грип', image: '/products/cold-sachets.png', links: ['Порошки', 'Спреї для носа', "Льодяники від горла", 'Жарознижувальні'] },
      { slug: 'znebolyuvalni', name: 'Знеболювальні', image: '/products/painkiller.png', links: ['Ібупрофен', 'Парацетамол', 'Від головного болю', 'Мазі та гелі'] },
      { slug: 'travlennya', name: 'Травлення', image: '/products/probiotic.png', links: ['Пробіотики', 'Ферменти', 'Сорбенти', 'Від печії'] },
      { slug: 'alergiya', name: 'Алергія', image: '/products/antiallergy.png', links: ['Таблетки', 'Краплі для очей', 'Назальні спреї'] },
    ],
    seo:
      'Безрецептурні лікарські засоби в аптеці Likora — препарати від застуди, болю, алергії та для травлення від перевірених виробників. Усі ліки зберігаються з дотриманням температурного режиму, а наші фармацевти безкоштовно проконсультують щодо вибору та взаємодії препаратів. Перед застосуванням обов’язково ознайомтеся з інструкцією.',
  },
  {
    slug: 'vitaminy',
    name: 'Вітаміни та БАДи',
    short: 'Щоденна підтримка',
    icon: 'sun',
    image: '/products/vitamin-d3.png',
    tone: 'lilac',
    subs: [
      { slug: 'vitamin-d', name: 'Вітамін D', image: '/products/vitamin-d3.png', links: ['D3 у капсулах', 'D3 у краплях', 'D3 + K2'] },
      { slug: 'omega-3', name: 'Омега-3', image: '/products/omega3.png', links: ['Риб’ячий жир', 'Для дітей', 'Високої концентрації'] },
      { slug: 'mineraly', name: 'Мінерали', image: '/products/magnesium.png', links: ['Магній', 'Цинк', 'Залізо', 'Кальцій'] },
      { slug: 'kompleksy', name: 'Мультивітаміни', image: '/products/multivitamin.png', links: ['Для жінок', 'Для чоловіків', '50+', 'Для імунітету'] },
    ],
    seo:
      'Вітаміни та харчові добавки для всієї родини: вітамін D3, Омега-3, магній, мультивітамінні комплекси. Ми працюємо лише з офіційними дистриб’юторами, тому кожна баночка має сертифікат якості. Обирайте форму та дозування, що підходять саме вам, і отримуйте бонуси за кожну покупку.',
  },
  {
    slug: 'dermokosmetyka',
    name: 'Дермокосметика',
    short: 'Аптечний догляд',
    icon: 'sparkles',
    image: '/products/serum.png',
    tone: 'grey',
    subs: [
      { slug: 'oblychchya', name: 'Догляд за обличчям', image: '/products/serum.png', links: ['Сироватки', 'Креми', 'Очищення', 'Для чутливої шкіри'] },
      { slug: 'spf', name: 'Сонцезахист', image: '/products/sunscreen.png', links: ['SPF 50+', 'Для дітей', 'Для обличчя'] },
      { slug: 'tilo', name: 'Догляд за тілом', image: '/products/body-lotion.png', links: ['Емоленти', 'Лосьйони', 'Для атопічної шкіри'] },
    ],
    seo:
      'Аптечна дермокосметика для обличчя та тіла — сироватки, креми, сонцезахисні засоби та емоленти. Формули, розроблені разом із дерматологами, підходять для чутливої, сухої та атопічної шкіри. Пробники до замовлення та консультація косметолога онлайн.',
  },
  {
    slug: 'medtekhnika',
    name: 'Медтехніка',
    short: 'Прилади для дому',
    icon: 'activity',
    image: '/products/tonometer.png',
    tone: 'navy',
    subs: [
      { slug: 'tonometry', name: 'Тонометри', image: '/products/tonometer.png', links: ['Плечові', 'Зап’ястні', 'З Bluetooth'] },
      { slug: 'termometry', name: 'Термометри', image: '/products/thermometer.png', links: ['Безконтактні', 'Цифрові', 'Для дітей'] },
      { slug: 'inhalyatory', name: 'Небулайзери', image: '/products/nebulizer.png', links: ['Компресорні', 'Mesh', 'Аксесуари'] },
      { slug: 'glyukometry', name: 'Глюкометри', image: '/products/glucometer.png', links: ['Набори', 'Тест-смужки', 'Ланцети'] },
    ],
    seo:
      'Медична техніка для домашнього контролю здоров’я: тонометри, термометри, небулайзери та глюкометри з офіційною гарантією до 5 років. Кожен прилад проходить перевірку перед відправкою, а сервісні центри працюють у 24 містах України.',
  },
  {
    slug: 'mama-i-dytyna',
    name: 'Мама і дитина',
    short: 'Від перших днів',
    icon: 'baby',
    image: '/products/baby-cream.png',
    tone: 'mint',
    subs: [
      { slug: 'dytyachi-liky', name: 'Дитячі засоби', image: '/products/kids-syrup.png', links: ['Сиропи', 'Вітаміни для дітей', 'Від кольок'] },
      { slug: 'dohlyad', name: 'Догляд за малюком', image: '/products/baby-cream.png', links: ['Креми під підгузок', 'Для купання', 'Серветки'] },
    ],
    seo:
      'Усе для мами та малюка: дитячі сиропи, вітаміни, креми під підгузок та засоби для купання. Продукція дозволена для використання з перших днів життя та має відповідні дерматологічні тести.',
  },
  {
    slug: 'gigiena',
    name: 'Гігієна',
    short: 'Щодня вдома',
    icon: 'droplets',
    image: '/products/toothpaste.png',
    tone: 'lilac',
    subs: [
      { slug: 'porozhnyna-rota', name: 'Догляд за ротовою порожниною', image: '/products/toothpaste.png', links: ['Зубні пасти', 'Щітки', 'Ополіскувачі'] },
      { slug: 'antyseptyky', name: 'Антисептики', image: '/products/antiseptic.png', links: ['Гелі', 'Спреї', 'Серветки'] },
    ],
    seo:
      'Засоби особистої гігієни: зубні пасти для чутливих зубів, антисептики для рук і поверхонь. Вигідні набори та регулярні акції на товари щоденного вжитку.',
  },
]

export const brands: Brand[] = [
  { slug: 'medisense', name: 'MediSense', country: 'Німеччина', founded: 1998, tagline: 'Точність, якій довіряють лікарі', focus: 'Медтехніка', about: 'MediSense розробляє прилади для домашньої діагностики вже понад 25 років. Тонометри бренду клінічно валідовані за протоколом ESH, а алгоритм виявлення аритмії допомагає вчасно звернутися до лікаря.' },
  { slug: 'nordvita', name: 'Nordvita', country: 'Норвегія', founded: 2006, tagline: 'Чистота північних морів', focus: 'Вітаміни', about: 'Nordvita виробляє Омега-3 та вітамін D з сировини холодних вод Норвегії. Кожна партія проходить незалежне тестування на важкі метали та ступінь окиснення.' },
  { slug: 'dermalis', name: 'Dermalis', country: 'Франція', founded: 1987, tagline: 'Дерматологія для чутливої шкіри', focus: 'Дермокосметика', about: 'Лабораторія Dermalis створює мінімалістичні формули на основі термальної води та церамідів. Продукти тестуються під контролем дерматологів і підходять навіть для атопічної шкіри.' },
  { slug: 'herbaria', name: 'Herbaria', country: 'Україна', founded: 2001, tagline: 'Сила рослин, доведена наукою', focus: 'Фітопрепарати', about: 'Herbaria — український виробник фітопрепаратів і пробіотиків. Власні плантації лікарських рослин на Поділлі та GMP-сертифіковане виробництво.' },
  { slug: 'pharmalab', name: 'Pharmalab', country: 'Україна', founded: 1994, tagline: 'Доступні ліки щодня', focus: 'Генерики', about: 'Pharmalab випускає якісні генеричні препарати за доступною ціною. Понад 300 найменувань у портфелі та сучасний завод у Києві.' },
  { slug: 'aquaris', name: 'Aquaris', country: 'Хорватія', founded: 2009, tagline: 'Морська вода Адріатики', focus: 'Догляд за носом', about: 'Aquaris використовує очищену воду Адріатичного моря для назальних спреїв. Без консервантів, підходить для щоденної гігієни носа дорослим і дітям.' },
  { slug: 'solaria', name: 'Solaria', country: 'Іспанія', founded: 2012, tagline: 'Сонцезахист без компромісів', focus: 'SPF', about: 'Solaria спеціалізується на фотозахисті: легкі текстури, широкий спектр UVA/UVB і водостійкі формули для всієї родини.' },
  { slug: 'babycare', name: 'Babycare Pro', country: 'Польща', founded: 2004, tagline: 'Ніжно з першого дня', focus: 'Для дітей', about: 'Babycare Pro створює засоби для малюків з мінімальним складом, без парабенів і барвників. Педіатрично протестовано.' },
  { slug: 'vitalux', name: 'Vitalux', country: 'США', founded: 1979, tagline: 'Наука щоденного здоров’я', focus: 'Вітаміни', about: 'Vitalux — один із найстаріших американських виробників вітамінів. Біодоступні форми, стандарти cGMP та прозорі склади.' },
  { slug: 'oraline', name: 'Oraline', country: 'Швейцарія', founded: 1991, tagline: 'Професійний догляд вдома', focus: 'Гігієна рота', about: 'Oraline розробляє засоби для чутливих зубів і ясен разом зі стоматологами Цюриха. Низька абразивність та клінічно підтверджена ефективність.' },
]

export const cities = ['Київ', 'Львів', 'Одеса', 'Харків', 'Дніпро', 'Вінниця', 'Запоріжжя', 'Івано-Франківськ', 'Полтава', 'Чернігів', 'Житомир', 'Тернопіль']

export const npBranches = (city: string) => [
  `${city}, Відділення №1: вул. Центральна, 12`,
  `${city}, Відділення №4: просп. Незалежності, 87`,
  `${city}, Відділення №12: вул. Шевченка, 3`,
  `${city}, Поштомат №2210: ТЦ «Плаза»`,
  `${city}, Відділення №27: вул. Лесі Українки, 45`,
]

export const quickLinks = [
  { label: 'Акції тижня', href: '/promotions', accent: true },
  { label: 'Вітамін D', href: '/catalog/vitaminy/vitamin-d' },
  { label: 'Тонометри', href: '/catalog/medtekhnika/tonometry' },
  { label: 'Застуда та грип', href: '/catalog/liky/zastuda' },
  { label: 'SPF', href: '/catalog/dermokosmetyka/spf' },
  { label: 'Новинки', href: '/new' },
  { label: 'Розпродаж', href: '/sale' },
  { label: 'Бренди', href: '/brands' },
]

export const popularQueries = ['вітамін д3', 'тонометр', 'омега 3', 'ібупрофен', 'spf 50', 'магній', 'спрей для носа']

export const promoCodes: Record<string, { type: 'percent' | 'fixed' | 'shipping'; value: number; min?: number; label: string }> = {
  LIKORA10: { type: 'percent', value: 10, label: '−10% на замовлення' },
  WELCOME150: { type: 'fixed', value: 150, min: 1000, label: '−150 ₴ від 1000 ₴' },
  FREESHIP: { type: 'shipping', value: 0, label: 'Безкоштовна доставка' },
}
