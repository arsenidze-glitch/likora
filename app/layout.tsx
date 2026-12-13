import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Manrope } from 'next/font/google'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { BottomNav, MiniCart, QuickView, Toaster } from '@/components/layout/overlays'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-manrope', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin', 'cyrillic'], variable: '--font-jetbrains', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://likora.com.ua'),
  title: { default: 'Likora — інтернет-аптека та товари для здоров’я', template: '%s · Likora' },
  description: 'Ліки, вітаміни, дермокосметика та медтехніка з доставкою по Україні. Консультація фармацевта, бонусна програма Likora Club та безкоштовна доставка від 1200 ₴.',
  keywords: ['аптека', 'інтернет-аптека', 'вітаміни', 'медтехніка', 'дермокосметика', 'Likora'],
  openGraph: { type: 'website', locale: 'uk_UA', siteName: 'Likora', url: 'https://likora.com.ua' },
  generator: 'v0.app',
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  themeColor: '#233f52',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className={`${manrope.variable} ${mono.variable} bg-background`}>
      <body className="min-h-dvh overflow-x-clip font-sans antialiased">
        <a href="#main" className="sr-only z-[80] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Перейти до вмісту
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BottomNav />
        <MiniCart />
        <QuickView />
        <Toaster />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
