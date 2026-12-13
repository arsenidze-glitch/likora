import { bestsellers, byCategory, bySlugs, newArrivals, onSale } from '@/lib/data/api'
import { ProductRail, RecentRail } from '@/components/product/collections'
import { Brands, CategoryBento, Collection, Hero, Perks, Pharmacist, ReviewsAndBlog, SaleBlock, SeoText } from '@/components/home/sections'
import { PersonalRail } from '@/components/home/personal'

export default function HomePage() {
  return (
    <div className="container-x flex flex-col gap-10 py-3 lg:gap-12 lg:py-4">
      <Hero />
      <Perks />
      <CategoryBento />
      <ProductRail products={bestsellers()} title="Хіти продажу" href="/catalog" kicker="Найчастіше купують цього тижня" />
      <Collection
        title="Домашня аптечка на зиму"
        text="Термометр, засоби від застуди та морська вода для носа — все необхідне в одному місці."
        image="/promo/family.png"
        href="/catalog/liky/zastuda"
        products={bySlugs(['termometr-medisense-ir-pro', 'herba-flu-herbaria', 'sprei-aquaris-marine', 'syrop-babycare-vid-kashliu'])}
      />
      <SaleBlock products={onSale()} />
      <ProductRail products={newArrivals()} title="Новинки" href="/new" kicker="Щойно надійшли" />
      <PersonalRail />
      <Collection
        title="Контроль здоров’я вдома"
        text="Клінічно валідовані тонометри, глюкометри та небулайзери з гарантією до 5 років."
        image="/promo/devices.png"
        href="/catalog/medtekhnika"
        products={byCategory('medtekhnika').filter((p) => p.stock !== 'out')}
        tone="lilac"
      />
      <Brands />
      <Pharmacist />
      <RecentRail />
      <ReviewsAndBlog />
      <SeoText />
    </div>
  )
}
