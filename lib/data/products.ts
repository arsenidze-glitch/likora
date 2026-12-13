import type { Badge, Product, Spec, Stock, VariantGroup } from '@/lib/types'

const lifestyle: Record<string, string> = {
  liky: '/promo/pharmacist.png',
  vitaminy: '/blog/immunity.png',
  dermokosmetyka: '/promo/skincare.png',
  medtekhnika: '/promo/devices.png',
  'mama-i-dytyna': '/promo/family.png',
  gigiena: '/blog/sleep.png',
}

type Seed = {
  slug: string
  name: string
  brand: string
  category: string
  sub: string
  img: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  stock?: Stock
  badges?: Badge[]
  specs: Spec[]
  attrs: Record<string, string>
  description: string[]
  variants?: VariantGroup[]
  video?: boolean
  popularity: number
  addedAt: string
}

let n = 0
const p = (s: Seed): Product => {
  n += 1
  const id = `p${String(n).padStart(3, '0')}`
  return {
    id,
    slug: s.slug,
    name: s.name,
    brand: s.brand,
    category: s.category,
    sub: s.sub,
    sku: `LK-${s.brand.slice(0, 3).toUpperCase()}-${1200 + n * 7}`,
    code: String(480310 + n * 13),
    images: [`/products/${s.img}.png`, lifestyle[s.category]],
    price: s.price,
    oldPrice: s.oldPrice,
    rating: s.rating,
    reviews: s.reviews,
    stock: s.stock ?? 'in',
    badges: [...(s.badges ?? []), ...(s.oldPrice && !s.badges?.includes('sale') ? (['sale'] as Badge[]) : [])],
    specs: s.specs,
    attrs: s.attrs,
    description: s.description,
    variants: s.variants,
    video: s.video,
    popularity: s.popularity,
    addedAt: s.addedAt,
  }
}

export const products: Product[] = [
  // ——— Медтехніка ———
  p({
    slug: 'tonometr-medisense-m3-comfort', name: 'Тонометр автоматичний MediSense M3 Comfort', brand: 'medisense', category: 'medtekhnika', sub: 'tonometry', img: 'tonometer',
    price: 1899, oldPrice: 2299, rating: 4.8, reviews: 214, badges: ['hit'], video: true, popularity: 98, addedAt: '2026-06-10',
    specs: [{ label: 'Тип', value: 'Плечовий' }, { label: 'Пам’ять', value: '2 × 60 вимірів' }, { label: 'Індикатор аритмії', value: 'Так' }, { label: 'Живлення', value: '4 × AA / USB-C' }],
    attrs: { 'Форма випуску': 'Пристрій', 'Тип': 'Плечовий', 'Гарантія': '5 років', 'Вік': 'Дорослим' },
    description: [
      'MediSense M3 Comfort — клінічно валідований автоматичний тонометр для щоденного контролю тиску вдома. Технологія Intellisense підбирає оптимальний рівень накачування манжети, тому вимір проходить швидко та без дискомфорту.',
      'Прилад розпізнає нерегулярне серцебиття та попереджає про можливу аритмію. Велика контрастна цифра легко читається навіть без окулярів, а пам’ять на два користувачі зберігає по 60 результатів з датою та часом.',
    ],
    variants: [
      { id: 'cuff', name: 'Манжета', display: 'cards', options: [
        { id: 'm', label: 'M · 22–32 см', hint: 'Стандартна' },
        { id: 'l', label: 'L · 22–42 см', delta: 250, hint: 'Універсальна' },
        { id: 'xl', label: 'XL · 32–52 см', delta: 490, stock: 'order', hint: 'Для повних рук' },
      ] },
    ],
  }),
  p({
    slug: 'tonometr-medisense-x7-smart', name: 'Тонометр MediSense X7 Smart з Bluetooth', brand: 'medisense', category: 'medtekhnika', sub: 'tonometry', img: 'tonometer',
    price: 3290, rating: 4.9, reviews: 67, stock: 'low', badges: ['new'], popularity: 81, addedAt: '2026-11-28',
    specs: [{ label: 'Тип', value: 'Плечовий' }, { label: 'Зв’язок', value: 'Bluetooth 5.0' }, { label: 'Застосунок', value: 'iOS / Android' }],
    attrs: { 'Форма випуску': 'Пристрій', 'Тип': 'З Bluetooth', 'Гарантія': '5 років', 'Вік': 'Дорослим' },
    description: ['Смарт-тонометр синхронізує результати із застосунком MediSense Health, будує графіки та формує звіт для лікаря у PDF.', 'Режим потрійного виміру автоматично обчислює середнє значення — так рекомендує Європейське товариство гіпертензії.'],
  }),
  p({
    slug: 'tonometr-medisense-w1', name: 'Тонометр зап’ястний MediSense W1 Travel', brand: 'medisense', category: 'medtekhnika', sub: 'tonometry', img: 'tonometer',
    price: 1249, rating: 4.5, reviews: 48, stock: 'out', popularity: 40, addedAt: '2025-09-01',
    specs: [{ label: 'Тип', value: 'Зап’ястний' }, { label: 'Пам’ять', value: '90 вимірів' }, { label: 'Вага', value: '115 г' }],
    attrs: { 'Форма випуску': 'Пристрій', 'Тип': 'Зап’ястний', 'Гарантія': '3 роки', 'Вік': 'Дорослим' },
    description: ['Компактний тонометр для подорожей з індикатором правильного положення руки. Вміщується у кишеню куртки та працює від двох батарейок AAA.'],
  }),
  p({
    slug: 'termometr-medisense-ir-pro', name: 'Термометр безконтактний MediSense IR Pro', brand: 'medisense', category: 'medtekhnika', sub: 'termometry', img: 'thermometer',
    price: 899, oldPrice: 1099, rating: 4.7, reviews: 389, badges: ['hit'], popularity: 94, addedAt: '2026-01-14',
    specs: [{ label: 'Час виміру', value: '1 секунда' }, { label: 'Відстань', value: '1–5 см' }, { label: 'Режими', value: 'Тіло / предмет / рідина' }],
    attrs: { 'Форма випуску': 'Пристрій', 'Тип': 'Безконтактний', 'Гарантія': '2 роки', 'Вік': 'Для всієї родини' },
    description: ['Інфрачервоний термометр вимірює температуру лоба за 1 секунду без контакту — ідеально для сплячої дитини. Колірна індикація: зелений, жовтий, червоний.', 'Беззвучний режим, пам’ять 32 вимірів та автоматичне вимкнення.'],
  }),
  p({
    slug: 'termometr-medisense-flex', name: 'Термометр цифровий MediSense Flex з гнучким наконечником', brand: 'medisense', category: 'medtekhnika', sub: 'termometry', img: 'thermometer',
    price: 189, rating: 4.6, reviews: 512, badges: ['hit'], popularity: 90, addedAt: '2024-11-11',
    specs: [{ label: 'Час виміру', value: '10 секунд' }, { label: 'Точність', value: '±0,1 °C' }, { label: 'Водостійкий', value: 'Так' }],
    attrs: { 'Форма випуску': 'Пристрій', 'Тип': 'Цифровий', 'Гарантія': '2 роки', 'Вік': 'Для всієї родини' },
    description: ['Класичний цифровий термометр з м’яким гнучким наконечником та звуковим сигналом завершення виміру.'],
  }),
  p({
    slug: 'nebulaizer-medisense-c28', name: 'Небулайзер компресорний MediSense C28 Family', brand: 'medisense', category: 'medtekhnika', sub: 'inhalyatory', img: 'nebulizer',
    price: 2150, rating: 4.7, reviews: 133, stock: 'order', popularity: 66, addedAt: '2025-10-02',
    specs: [{ label: 'Тип', value: 'Компресорний' }, { label: 'Розмір частинок', value: '3 мкм' }, { label: 'Маски', value: 'Доросла + дитяча' }],
    attrs: { 'Форма випуску': 'Пристрій', 'Тип': 'Компресорний', 'Гарантія': '3 роки', 'Вік': 'Для всієї родини' },
    description: ['Надійний компресорний інгалятор для лікування захворювань верхніх і нижніх дихальних шляхів. Сумісний з усіма типами ліків для інгаляцій.', 'Постачається під замовлення зі складу дистриб’ютора — відправка протягом 2–3 днів.'],
  }),
  p({
    slug: 'nebulaizer-medisense-mesh-mini', name: 'Небулайзер mesh MediSense Mini безшумний', brand: 'medisense', category: 'medtekhnika', sub: 'inhalyatory', img: 'nebulizer',
    price: 2790, oldPrice: 3190, rating: 4.8, reviews: 58, badges: ['new'], popularity: 70, addedAt: '2026-10-19',
    specs: [{ label: 'Тип', value: 'Mesh' }, { label: 'Рівень шуму', value: '< 25 дБ' }, { label: 'Живлення', value: 'Акумулятор' }],
    attrs: { 'Форма випуску': 'Пристрій', 'Тип': 'Mesh', 'Гарантія': '2 роки', 'Вік': 'Для всієї родини' },
    description: ['Портативний mesh-небулайзер працює практично беззвучно, тому підходить для інгаляцій під час сну дитини. Заряджається від USB-C.'],
  }),
  p({
    slug: 'hliukometr-medisense-go', name: 'Глюкометр MediSense Go — стартовий набір', brand: 'medisense', category: 'medtekhnika', sub: 'glyukometry', img: 'glucometer',
    price: 699, rating: 4.6, reviews: 176, popularity: 72, addedAt: '2025-05-21',
    specs: [{ label: 'Час виміру', value: '5 секунд' }, { label: 'Об’єм краплі', value: '0,6 мкл' }, { label: 'Кодування', value: 'Не потрібне' }],
    attrs: { 'Форма випуску': 'Пристрій', 'Тип': 'Набір', 'Гарантія': 'Довічна', 'Вік': 'Дорослим' },
    description: ['Простий глюкометр без кодування з великим екраном. У наборі ручка для проколювання, 10 ланцетів та 10 тест-смужок.'],
    variants: [
      { id: 'kit', name: 'Комплектація', display: 'cards', options: [
        { id: 'start', label: 'Стартовий', hint: '10 смужок' },
        { id: 's50', label: 'Набір + 50 смужок', delta: 390, hint: 'Вигода 12%' },
        { id: 's100', label: 'Набір + 100 смужок', delta: 690, hint: 'Вигода 21%' },
      ] },
    ],
  }),

  // ——— Вітаміни ———
  p({
    slug: 'vitamin-d3-nordvita-2000', name: 'Вітамін D3 Nordvita у м’яких капсулах', brand: 'nordvita', category: 'vitaminy', sub: 'vitamin-d', img: 'vitamin-d3',
    price: 349, rating: 4.9, reviews: 846, badges: ['hit'], popularity: 100, addedAt: '2025-02-02',
    specs: [{ label: 'Форма', value: 'Холекальциферол' }, { label: 'Основа', value: 'Оливкова олія' }, { label: 'Прийом', value: '1 капсула на день' }],
    attrs: { 'Форма випуску': 'Капсули', 'Вік': 'Дорослим', 'Склад': 'Без глютену' },
    description: ['Вітамін D3 у біодоступній формі холекальциферолу на основі оливкової олії першого віджиму. Підтримує імунітет, здоров’я кісток і м’язів.', 'Маленькі капсули легко ковтати. Без цукру, глютену та штучних барвників.'],
    variants: [
      { id: 'dose', name: 'Дозування', display: 'buttons', options: [
        { id: '1000', label: '1000 МО', delta: -60 },
        { id: '2000', label: '2000 МО' },
        { id: '5000', label: '5000 МО', delta: 90, stock: 'low' },
      ] },
      { id: 'count', name: 'Кількість', display: 'buttons', options: [
        { id: '60', label: '60 капс.' },
        { id: '120', label: '120 капс.', delta: 220, hint: '−18% за капсулу' },
      ] },
    ],
  }),
  p({
    slug: 'vitamin-d3-k2-vitalux-krapli', name: 'Вітамін D3 + K2 Vitalux, краплі 30 мл', brand: 'vitalux', category: 'vitaminy', sub: 'vitamin-d', img: 'vitamin-d3',
    price: 459, rating: 4.8, reviews: 121, badges: ['new'], popularity: 76, addedAt: '2026-11-05',
    specs: [{ label: 'D3 у краплі', value: '500 МО' }, { label: 'K2 (MK-7)', value: '25 мкг' }, { label: 'Об’єм', value: '30 мл' }],
    attrs: { 'Форма випуску': 'Краплі', 'Вік': 'Для всієї родини', 'Склад': 'Веган' },
    description: ['Синергія вітамінів D3 та K2 допомагає кальцію потрапляти саме в кістки. Зручна форма крапель для гнучкого дозування.'],
  }),
  p({
    slug: 'omega-3-nordvita-arctic', name: 'Омега-3 Nordvita Arctic 1000 мг', brand: 'nordvita', category: 'vitaminy', sub: 'omega-3', img: 'omega3',
    price: 589, oldPrice: 749, rating: 4.8, reviews: 603, badges: ['hit'], popularity: 97, addedAt: '2025-03-12',
    specs: [{ label: 'EPA + DHA', value: '660 мг' }, { label: 'Джерело', value: 'Дика риба Норвегії' }, { label: 'Сертифікат', value: 'IFOS 5★' }],
    attrs: { 'Форма випуску': 'Капсули', 'Вік': 'Дорослим', 'Склад': 'Без глютену' },
    description: ['Високоочищений риб’ячий жир з холодних вод Норвегії у формі тригліцеридів. Підтримує роботу серця, мозку та зору.', 'Ентеросолюбільна оболонка — без рибного присмаку.'],
    variants: [
      { id: 'count', name: 'Кількість', display: 'buttons', options: [
        { id: '60', label: '60 капс.' },
        { id: '120', label: '120 капс.', delta: 410 },
        { id: '180', label: '180 капс.', delta: 690, stock: 'order' },
      ] },
    ],
  }),
  p({
    slug: 'omega-3-kids-nordvita', name: 'Омега-3 Kids Nordvita, жувальні рибки', brand: 'nordvita', category: 'vitaminy', sub: 'omega-3', img: 'omega3',
    price: 419, rating: 4.7, reviews: 198, stock: 'low', popularity: 63, addedAt: '2025-08-30',
    specs: [{ label: 'DHA', value: '250 мг' }, { label: 'Смак', value: 'Лимон' }, { label: 'Вік', value: 'Від 3 років' }],
    attrs: { 'Форма випуску': 'Жувальні', 'Вік': 'Дітям', 'Склад': 'Без цукру' },
    description: ['Жувальні капсули у формі рибок з натуральним лимонним смаком. Підтримують розвиток мозку та концентрацію уваги.'],
  }),
  p({
    slug: 'mahnii-b6-vitalux', name: 'Магній B6 Vitalux, 60 таблеток', brand: 'vitalux', category: 'vitaminy', sub: 'mineraly', img: 'magnesium',
    price: 279, oldPrice: 329, rating: 4.6, reviews: 422, popularity: 88, addedAt: '2024-12-03',
    specs: [{ label: 'Магній', value: '100 мг' }, { label: 'B6', value: '10 мг' }, { label: 'Прийом', value: '2 таблетки на день' }],
    attrs: { 'Форма випуску': 'Таблетки', 'Вік': 'Дорослим', 'Склад': 'Без глютену' },
    description: ['Класичне поєднання магнію та вітаміну B6 для нервової системи, сну та зменшення втоми.'],
  }),
  p({
    slug: 'mahniiu-tsytrat-herbaria-400', name: 'Магнію цитрат Herbaria 400 мг, 90 капсул', brand: 'herbaria', category: 'vitaminy', sub: 'mineraly', img: 'magnesium',
    price: 315, rating: 4.7, reviews: 87, badges: ['eco'], popularity: 60, addedAt: '2026-04-18',
    specs: [{ label: 'Форма магнію', value: 'Цитрат' }, { label: 'На порцію', value: '400 мг' }, { label: 'Оболонка', value: 'Рослинна' }],
    attrs: { 'Форма випуску': 'Капсули', 'Вік': 'Дорослим', 'Склад': 'Веган' },
    description: ['Магній у формі цитрату з високою біодоступністю. Рослинні капсули, підходить для веганів.'],
  }),
  p({
    slug: 'multyvitaminy-vitalux-daily', name: 'Мультивітаміни Vitalux Daily, 30 таблеток', brand: 'vitalux', category: 'vitaminy', sub: 'kompleksy', img: 'multivitamin',
    price: 389, rating: 4.7, reviews: 301, popularity: 84, addedAt: '2025-07-07',
    specs: [{ label: 'Компонентів', value: '24' }, { label: 'Прийом', value: '1 таблетка' }, { label: 'Курс', value: '30 днів' }],
    attrs: { 'Форма випуску': 'Таблетки', 'Вік': 'Дорослим', 'Склад': 'Без глютену' },
    description: ['Збалансований комплекс з 24 вітамінів і мінералів, підібраних під потреби жінок, чоловіків або людей 50+.'],
    variants: [
      { id: 'formula', name: 'Формула', display: 'select', options: [
        { id: 'women', label: 'Для жінок' },
        { id: 'men', label: 'Для чоловіків' },
        { id: '50', label: '50+', delta: 40 },
        { id: 'preg', label: 'Для вагітних', delta: 70, stock: 'out' },
      ] },
    ],
  }),
  p({
    slug: 'kompleks-nordvita-immuno', name: 'Комплекс Nordvita Immuno C + Zn + D3', brand: 'nordvita', category: 'vitaminy', sub: 'kompleksy', img: 'multivitamin',
    price: 265, rating: 4.5, reviews: 154, stock: 'order', popularity: 58, addedAt: '2025-10-25',
    specs: [{ label: 'Вітамін C', value: '500 мг' }, { label: 'Цинк', value: '10 мг' }, { label: 'D3', value: '1000 МО' }],
    attrs: { 'Форма випуску': 'Таблетки', 'Вік': 'Дорослим', 'Склад': 'Без цукру' },
    description: ['Сезонна підтримка імунітету: вітамін C з пролонгованим вивільненням, цинк і вітамін D3.'],
  }),
  p({
    slug: 'vedmedyky-babycare-kids', name: 'Вітаміни-ведмедики Babycare Pro Kids, 60 шт', brand: 'babycare', category: 'mama-i-dytyna', sub: 'dytyachi-liky', img: 'multivitamin',
    price: 299, rating: 4.8, reviews: 241, badges: ['hit'], popularity: 79, addedAt: '2025-09-09',
    specs: [{ label: 'Вік', value: 'Від 3 років' }, { label: 'Смак', value: 'Ягідний мікс' }, { label: 'Без', value: 'Желатину' }],
    attrs: { 'Форма випуску': 'Жувальні', 'Вік': 'Дітям', 'Склад': 'Веган' },
    description: ['Жувальні пастилки з натуральними фруктовими соками та 12 вітамінами для дітей від 3 років.'],
  }),

  // ——— Дермокосметика ———
  p({
    slug: 'syrovatka-dermalis-hyaluron-b5', name: 'Сироватка Dermalis Hyaluron B5 для обличчя', brand: 'dermalis', category: 'dermokosmetyka', sub: 'oblychchya', img: 'serum',
    price: 899, oldPrice: 1190, rating: 4.9, reviews: 734, badges: ['hit'], video: true, popularity: 96, addedAt: '2025-04-04',
    specs: [{ label: 'Активи', value: 'Гіалуронова кислота + B5' }, { label: 'Тип шкіри', value: 'Усі типи' }, { label: 'Без', value: 'Ароматизаторів' }],
    attrs: { 'Форма випуску': 'Сироватка', 'Вік': 'Дорослим', 'Тип шкіри': 'Усі типи', 'Склад': 'Без парабенів' },
    description: ['Концентрована сироватка з трьома формами гіалуронової кислоти зволожує всі шари епідермісу, а пантенол заспокоює та відновлює бар’єр шкіри.', 'Легка текстура швидко вбирається і підходить під макіяж. Протестовано на чутливій шкірі.'],
    variants: [
      { id: 'vol', name: 'Об’єм', display: 'buttons', options: [
        { id: '30', label: '30 мл' },
        { id: '50', label: '50 мл', delta: 420 },
      ] },
    ],
  }),
  p({
    slug: 'syrovatka-dermalis-vitamin-c', name: 'Сироватка з вітаміном C Dermalis Lumière 10%', brand: 'dermalis', category: 'dermokosmetyka', sub: 'oblychchya', img: 'serum',
    price: 1049, rating: 4.7, reviews: 92, badges: ['new'], popularity: 74, addedAt: '2026-12-01',
    specs: [{ label: 'Активи', value: 'Вітамін C 10% + ферулова кислота' }, { label: 'Тип шкіри', value: 'Тьмяна' }, { label: 'Об’єм', value: '30 мл' }],
    attrs: { 'Форма випуску': 'Сироватка', 'Вік': 'Дорослим', 'Тип шкіри': 'Тьмяна', 'Склад': 'Без парабенів' },
    description: ['Антиоксидантна сироватка вирівнює тон, зменшує пігментацію та повертає шкірі сяйво вже за 4 тижні.'],
  }),
  p({
    slug: 'krem-dermalis-cica-repair', name: 'Крем відновлюючий Dermalis Cica Repair, 40 мл', brand: 'dermalis', category: 'dermokosmetyka', sub: 'oblychchya', img: 'cream-jar',
    price: 549, rating: 4.8, reviews: 389, badges: ['hit'], popularity: 89, addedAt: '2024-10-15',
    specs: [{ label: 'Активи', value: 'Центела + цинк + мідь' }, { label: 'Тип шкіри', value: 'Подразнена' }, { label: 'Для', value: 'Обличчя і тіла' }],
    attrs: { 'Форма випуску': 'Крем', 'Вік': 'Для всієї родини', 'Тип шкіри': 'Чутлива', 'Склад': 'Без парабенів' },
    description: ['Мультифункціональний бальзам для подразненої та пошкодженої шкіри: після процедур, при почервонінні та сухості. Підходить для немовлят.'],
  }),
  p({
    slug: 'krem-dermalis-hydra-24h', name: 'Крем зволожуючий Dermalis Hydra 24h, 50 мл', brand: 'dermalis', category: 'dermokosmetyka', sub: 'oblychchya', img: 'cream-jar',
    price: 689, oldPrice: 790, rating: 4.6, reviews: 211, popularity: 71, addedAt: '2025-06-20',
    specs: [{ label: 'Активи', value: 'Кераміди + сквалан' }, { label: 'Зволоження', value: 'До 24 годин' }, { label: 'Об’єм', value: '50 мл' }],
    attrs: { 'Форма випуску': 'Крем', 'Вік': 'Дорослим', 'Тип шкіри': 'Суха', 'Склад': 'Без парабенів' },
    description: ['Денний крем з церамідами відновлює ліпідний бар’єр і утримує вологу протягом доби. Оберіть текстуру під свій тип шкіри.'],
    variants: [
      { id: 'skin', name: 'Тип шкіри', display: 'select', options: [
        { id: 'normal', label: 'Нормальна — легка текстура' },
        { id: 'dry', label: 'Суха — насичена текстура', delta: 40 },
        { id: 'sens', label: 'Чутлива — без ароматизаторів' },
      ] },
    ],
  }),
  p({
    slug: 'flyuid-solaria-spf-50', name: 'Сонцезахисний флюїд Solaria Invisible SPF 50+', brand: 'solaria', category: 'dermokosmetyka', sub: 'spf', img: 'sunscreen',
    price: 629, rating: 4.8, reviews: 457, badges: ['hit'], popularity: 87, addedAt: '2025-03-28',
    specs: [{ label: 'Захист', value: 'SPF 50+ / UVA-PF 38' }, { label: 'Текстура', value: 'Невидимий флюїд' }, { label: 'Водостійкий', value: 'Так' }],
    attrs: { 'Форма випуску': 'Флюїд', 'Вік': 'Дорослим', 'Тип шкіри': 'Усі типи', 'Склад': 'Без парабенів' },
    description: ['Ультралегкий флюїд з широким спектром захисту не залишає білих слідів та підходить як база під макіяж.'],
    variants: [
      { id: 'vol', name: 'Об’єм', display: 'buttons', options: [
        { id: '50', label: '50 мл' },
        { id: '100', label: '100 мл', delta: 310 },
      ] },
    ],
  }),
  p({
    slug: 'molochko-solaria-kids-spf-50', name: 'Сонцезахисне молочко Solaria Kids SPF 50', brand: 'solaria', category: 'dermokosmetyka', sub: 'spf', img: 'sunscreen',
    price: 559, rating: 4.7, reviews: 133, stock: 'out', popularity: 55, addedAt: '2025-04-30',
    specs: [{ label: 'Захист', value: 'SPF 50' }, { label: 'Вік', value: 'Від 6 місяців' }, { label: 'Об’єм', value: '200 мл' }],
    attrs: { 'Форма випуску': 'Лосьйон', 'Вік': 'Дітям', 'Тип шкіри': 'Чутлива', 'Склад': 'Без парабенів' },
    description: ['Мінеральні фільтри та пантенол для ніжної дитячої шкіри. Водостійкість 80 хвилин.'],
  }),
  p({
    slug: 'balzam-dermalis-atopi-400', name: 'Бальзам-емолент Dermalis Atopi, 400 мл', brand: 'dermalis', category: 'dermokosmetyka', sub: 'tilo', img: 'body-lotion',
    price: 749, oldPrice: 899, rating: 4.9, reviews: 288, popularity: 82, addedAt: '2025-01-19',
    specs: [{ label: 'Для', value: 'Атопічної шкіри' }, { label: 'Вік', value: 'З народження' }, { label: 'Об’єм', value: '400 мл' }],
    attrs: { 'Форма випуску': 'Лосьйон', 'Вік': 'Для всієї родини', 'Тип шкіри': 'Атопічна', 'Склад': 'Без парабенів' },
    description: ['Емолент для щоденного догляду за дуже сухою та атопічною шкірою. Зменшує свербіж уже після першого нанесення.'],
  }),
  p({
    slug: 'losion-dermalis-urea-10', name: 'Лосьйон для тіла Dermalis Urea 10%, 250 мл', brand: 'dermalis', category: 'dermokosmetyka', sub: 'tilo', img: 'body-lotion',
    price: 485, rating: 4.6, reviews: 74, popularity: 52, addedAt: '2026-02-08',
    specs: [{ label: 'Сечовина', value: '10%' }, { label: 'Для', value: 'Дуже сухої шкіри' }, { label: 'Об’єм', value: '250 мл' }],
    attrs: { 'Форма випуску': 'Лосьйон', 'Вік': 'Дорослим', 'Тип шкіри': 'Суха', 'Склад': 'Без парабенів' },
    description: ['Лосьйон з 10% сечовини розгладжує шорстку шкіру ліктів, колін і стоп.'],
  }),

  // ——— Ліки ———
  p({
    slug: 'ibuprofen-pharmalab', name: 'Ібупрофен-Pharmalab, таблетки, вкриті оболонкою', brand: 'pharmalab', category: 'liky', sub: 'znebolyuvalni', img: 'painkiller',
    price: 89, rating: 4.7, reviews: 1290, badges: ['hit'], popularity: 99, addedAt: '2024-08-01',
    specs: [{ label: 'Діюча речовина', value: 'Ібупрофен' }, { label: 'Група', value: 'НПЗП' }, { label: 'Відпуск', value: 'Без рецепта' }],
    attrs: { 'Форма випуску': 'Таблетки', 'Вік': 'Від 12 років', 'Рецепт': 'Без рецепта' },
    description: ['Знеболювальний, жарознижувальний та протизапальний засіб. Застосовується при головному, зубному, м’язовому болю та гарячці.', 'Перед застосуванням ознайомтеся з інструкцією та проконсультуйтеся з лікарем.'],
    variants: [
      { id: 'dose', name: 'Дозування', display: 'buttons', options: [
        { id: '200', label: '200 мг' },
        { id: '400', label: '400 мг', delta: 36 },
      ] },
      { id: 'pack', name: 'Упаковка', display: 'buttons', options: [
        { id: '20', label: '№20' },
        { id: '50', label: '№50', delta: 95, hint: 'Вигідніше' },
      ] },
    ],
  }),
  p({
    slug: 'paratsetamol-pharmalab-500', name: 'Парацетамол-Pharmalab 500 мг, №20', brand: 'pharmalab', category: 'liky', sub: 'znebolyuvalni', img: 'painkiller',
    price: 42, rating: 4.6, reviews: 840, popularity: 85, addedAt: '2024-08-01',
    specs: [{ label: 'Діюча речовина', value: 'Парацетамол' }, { label: 'Дозування', value: '500 мг' }, { label: 'Відпуск', value: 'Без рецепта' }],
    attrs: { 'Форма випуску': 'Таблетки', 'Вік': 'Від 6 років', 'Рецепт': 'Без рецепта' },
    description: ['Жарознижувальний та знеболювальний засіб з м’якою дією на шлунок.'],
  }),
  p({
    slug: 'herba-flu-herbaria', name: 'Херба-Флю Herbaria, порошок для розчину №10', brand: 'herbaria', category: 'liky', sub: 'zastuda', img: 'cold-sachets',
    price: 189, oldPrice: 219, rating: 4.5, reviews: 367, popularity: 86, addedAt: '2025-10-10',
    specs: [{ label: 'Склад', value: 'Парацетамол + фенілефрин + вітамін C' }, { label: 'Пакетів', value: '10' }, { label: 'Відпуск', value: 'Без рецепта' }],
    attrs: { 'Форма випуску': 'Порошок', 'Вік': 'Від 12 років', 'Рецепт': 'Без рецепта' },
    description: ['Гарячий напій для полегшення симптомів застуди: знижує температуру, зменшує закладеність носа та біль.'],
    variants: [
      { id: 'taste', name: 'Смак', display: 'buttons', options: [
        { id: 'lemon', label: 'Лимон' },
        { id: 'rasp', label: 'Малина' },
        { id: 'honey', label: 'Мед-лимон', stock: 'low' },
      ] },
    ],
  }),
  p({
    slug: 'sprei-aquaris-marine', name: 'Спрей назальний Aquaris Marine, 30 мл', brand: 'aquaris', category: 'liky', sub: 'zastuda', img: 'nasal-spray',
    price: 239, rating: 4.8, reviews: 655, badges: ['hit'], popularity: 93, addedAt: '2024-09-15',
    specs: [{ label: 'Склад', value: 'Морська вода Адріатики' }, { label: 'Консерванти', value: 'Без' }, { label: 'Об’єм', value: '30 мл' }],
    attrs: { 'Форма випуску': 'Спрей', 'Вік': 'Для всієї родини', 'Рецепт': 'Без рецепта' },
    description: ['Ізотонічний розчин морської води для щоденної гігієни носа, профілактики та комплексного лікування нежиті.'],
    variants: [
      { id: 'age', name: 'Для кого', display: 'buttons', options: [
        { id: 'adult', label: 'Дорослим' },
        { id: 'kids', label: 'Дітям від 1 року', delta: -20 },
      ] },
    ],
  }),
  p({
    slug: 'aquaris-forte-hipertonichnyi', name: 'Aquaris Forte гіпертонічний спрей, 30 мл', brand: 'aquaris', category: 'liky', sub: 'zastuda', img: 'nasal-spray',
    price: 265, rating: 4.6, reviews: 118, badges: ['new'], popularity: 62, addedAt: '2026-11-20',
    specs: [{ label: 'Концентрація', value: '2,3% NaCl' }, { label: 'Дія', value: 'Знімає набряк' }, { label: 'Об’єм', value: '30 мл' }],
    attrs: { 'Форма випуску': 'Спрей', 'Вік': 'Дорослим', 'Рецепт': 'Без рецепта' },
    description: ['Гіпертонічний розчин для швидкого полегшення закладеності носа без судинозвужувальних компонентів.'],
  }),
  p({
    slug: 'probiotyk-herbaria-flora', name: 'Пробіотик Herbaria Flora 10 млрд КУО, №30', brand: 'herbaria', category: 'liky', sub: 'travlennya', img: 'probiotic',
    price: 455, oldPrice: 520, rating: 4.7, reviews: 263, badges: ['eco'], popularity: 78, addedAt: '2025-11-11',
    specs: [{ label: 'Штамів', value: '9' }, { label: 'КУО', value: '10 млрд' }, { label: 'Зберігання', value: 'Без холодильника' }],
    attrs: { 'Форма випуску': 'Капсули', 'Вік': 'Дорослим', 'Рецепт': 'Без рецепта' },
    description: ['Мультиштамовий пробіотик для відновлення мікрофлори кишечника після антибіотиків та під час подорожей.'],
  }),
  p({
    slug: 'loratadyn-pharmalab-10', name: 'Лоратадин-Pharmalab 10 мг, №10', brand: 'pharmalab', category: 'liky', sub: 'alergiya', img: 'antiallergy',
    price: 68, rating: 4.5, reviews: 410, popularity: 69, addedAt: '2024-08-01',
    specs: [{ label: 'Діюча речовина', value: 'Лоратадин' }, { label: 'Дія', value: '24 години' }, { label: 'Відпуск', value: 'Без рецепта' }],
    attrs: { 'Форма випуску': 'Таблетки', 'Вік': 'Від 6 років', 'Рецепт': 'Без рецепта' },
    description: ['Антигістамінний засіб другого покоління без снодійного ефекту.'],
  }),
  p({
    slug: 'dezloratadyn-pharmalab-5', name: 'Дезлоратадин-Pharmalab 5 мг, №30', brand: 'pharmalab', category: 'liky', sub: 'alergiya', img: 'antiallergy',
    price: 245, rating: 4.7, reviews: 96, badges: ['rx'], popularity: 50, addedAt: '2025-05-05',
    specs: [{ label: 'Діюча речовина', value: 'Дезлоратадин' }, { label: 'Дозування', value: '5 мг' }, { label: 'Відпуск', value: 'За рецептом' }],
    attrs: { 'Форма випуску': 'Таблетки', 'Вік': 'Від 12 років', 'Рецепт': 'За рецептом' },
    description: ['Відпускається за рецептом лікаря. При отриманні замовлення фармацевт перевірить рецепт.'],
  }),

  // ——— Мама і дитина ———
  p({
    slug: 'syrop-babycare-vid-kashliu', name: 'Сироп від кашлю Babycare Pro для дітей, 100 мл', brand: 'babycare', category: 'mama-i-dytyna', sub: 'dytyachi-liky', img: 'kids-syrup',
    price: 219, rating: 4.7, reviews: 302, badges: ['hit'], popularity: 83, addedAt: '2025-10-01',
    specs: [{ label: 'Склад', value: 'Плющ + алтей' }, { label: 'Вік', value: 'Від 1 року' }, { label: 'Без', value: 'Цукру та спирту' }],
    attrs: { 'Форма випуску': 'Сироп', 'Вік': 'Дітям', 'Рецепт': 'Без рецепта' },
    description: ['Рослинний сироп полегшує відходження мокротиння та заспокоює подразнене горло. Мірна ложечка в комплекті.'],
  }),
  p({
    slug: 'krem-babycare-pid-pidhuznyk', name: 'Крем під підгузок Babycare Pro, 75 мл', brand: 'babycare', category: 'mama-i-dytyna', sub: 'dohlyad', img: 'baby-cream',
    price: 189, oldPrice: 229, rating: 4.9, reviews: 517, popularity: 80, addedAt: '2025-02-15',
    specs: [{ label: 'Активи', value: 'Оксид цинку 15% + пантенол' }, { label: 'Вік', value: 'З народження' }, { label: 'Об’єм', value: '75 мл' }],
    attrs: { 'Форма випуску': 'Крем', 'Вік': 'Дітям', 'Склад': 'Без парабенів' },
    description: ['Захисний крем створює бар’єр від вологи та запобігає попрілостям. Без ароматизаторів.'],
  }),
  p({
    slug: 'balzam-babycare-atopi-kids', name: 'Бальзам Babycare Pro Atopi Kids, 200 мл', brand: 'babycare', category: 'mama-i-dytyna', sub: 'dohlyad', img: 'body-lotion',
    price: 349, rating: 4.6, reviews: 61, badges: ['new'], popularity: 48, addedAt: '2026-11-30',
    specs: [{ label: 'Для', value: 'Атопічної шкіри' }, { label: 'Вік', value: 'З народження' }, { label: 'Об’єм', value: '200 мл' }],
    attrs: { 'Форма випуску': 'Лосьйон', 'Вік': 'Дітям', 'Склад': 'Без парабенів' },
    description: ['Ніжний бальзам для щоденного догляду за чутливою шкірою малюка.'],
  }),

  // ——— Гігієна ———
  p({
    slug: 'pasta-oraline-sensitive-pro', name: 'Зубна паста Oraline Sensitive Pro, 75 мл', brand: 'oraline', category: 'gigiena', sub: 'porozhnyna-rota', img: 'toothpaste',
    price: 159, rating: 4.7, reviews: 344, popularity: 77, addedAt: '2025-01-01',
    specs: [{ label: 'RDA', value: '35 (низька абразивність)' }, { label: 'Фтор', value: '1450 ppm' }, { label: 'Для', value: 'Чутливих зубів' }],
    attrs: { 'Форма випуску': 'Паста', 'Вік': 'Дорослим', 'Склад': 'Без SLS' },
    description: ['Паста з нітратом калію зменшує чутливість зубів уже за 2 тижні регулярного використання.'],
    variants: [
      { id: 'pack', name: 'Упаковка', display: 'buttons', options: [
        { id: '1', label: '1 × 75 мл' },
        { id: '2', label: '2 × 75 мл', delta: 130, hint: '−18%' },
      ] },
    ],
  }),
  p({
    slug: 'pasta-oraline-enamel-white', name: 'Зубна паста Oraline Enamel White, 75 мл', brand: 'oraline', category: 'gigiena', sub: 'porozhnyna-rota', img: 'toothpaste',
    price: 175, rating: 4.4, reviews: 88, badges: ['new'], popularity: 46, addedAt: '2026-10-28',
    specs: [{ label: 'Дія', value: 'Делікатне відбілювання' }, { label: 'Фтор', value: '1450 ppm' }, { label: 'RDA', value: '60' }],
    attrs: { 'Форма випуску': 'Паста', 'Вік': 'Дорослим', 'Склад': 'Без SLS' },
    description: ['Відбілююча паста з гідроксиапатитом, що зміцнює емаль.'],
  }),
  p({
    slug: 'antyseptyk-herbaria-70', name: 'Антисептик для рук Herbaria 70% з алое', brand: 'herbaria', category: 'gigiena', sub: 'antyseptyky', img: 'antiseptic',
    price: 99, oldPrice: 129, rating: 4.6, reviews: 205, popularity: 65, addedAt: '2024-11-20',
    specs: [{ label: 'Спирт', value: '70%' }, { label: 'Добавки', value: 'Алое вера, гліцерин' }, { label: 'Тип', value: 'Гель' }],
    attrs: { 'Форма випуску': 'Гель', 'Вік': 'Дорослим', 'Склад': 'Без ароматизаторів' },
    description: ['Знищує 99,9% бактерій і вірусів та не пересушує шкіру завдяки алое вера.'],
    variants: [
      { id: 'vol', name: 'Об’єм', display: 'buttons', options: [
        { id: '100', label: '100 мл', delta: -40 },
        { id: '250', label: '250 мл' },
        { id: '500', label: '500 мл', delta: 70 },
      ] },
    ],
  }),
  p({
    slug: 'antyseptyk-sprei-pharmalab', name: 'Антисептик-спрей Pharmalab, 100 мл', brand: 'pharmalab', category: 'gigiena', sub: 'antyseptyky', img: 'antiseptic',
    price: 69, rating: 4.3, reviews: 57, stock: 'low', popularity: 44, addedAt: '2025-06-06',
    specs: [{ label: 'Спирт', value: '75%' }, { label: 'Тип', value: 'Спрей' }, { label: 'Об’єм', value: '100 мл' }],
    attrs: { 'Форма випуску': 'Спрей', 'Вік': 'Дорослим', 'Склад': 'Без ароматизаторів' },
    description: ['Компактний спрей для рук і поверхонь.'],
  }),
]
