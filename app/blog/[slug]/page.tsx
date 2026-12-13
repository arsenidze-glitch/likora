import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { bySlugs, getPost, getPosts } from '@/lib/data/api'
import { date } from '@/lib/format'
import { PageShell, Prose } from '@/components/page-shell'
import { ProductRail } from '@/components/product/collections'

export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug)
  return p ? { title: p.title, description: p.excerpt, openGraph: { images: [p.image] } } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  return (
    <PageShell title={post.title} crumbs={[{ label: 'Блог', href: '/blog' }, { label: post.title }]} lead={post.excerpt}>
      <p className="-mt-2 font-mono text-xs text-muted-foreground">{post.category} · {date(post.date)} · {post.readMin} хв читання · {post.author}</p>
      <div className="relative aspect-[21/9] max-w-4xl overflow-hidden rounded-2xl">
        <Image src={post.image} alt="" fill priority sizes="(min-width:1024px) 900px, 100vw" className="object-cover" />
      </div>
      <article><Prose blocks={post.body} /></article>
      <p className="max-w-3xl rounded-xl bg-lilac-soft p-4 text-sm leading-relaxed text-muted-foreground">Матеріал має інформаційний характер і не замінює консультацію лікаря.</p>
      <ProductRail products={bySlugs(post.related)} title="Товари зі статті" />
    </PageShell>
  )
}
