import { Crumbs } from '@/components/kit'

export function PageShell({ title, crumbs, lead, children }: { title: string; crumbs?: { label: string; href?: string }[]; lead?: string; children: React.ReactNode }) {
  return (
    <div className="container-x flex flex-col gap-5 py-4 pb-10">
      <Crumbs items={crumbs ?? [{ label: title }]} />
      <header className="flex max-w-3xl flex-col gap-2">
        <h1 className="text-2xl font-extrabold tracking-tight text-balance md:text-4xl">{title}</h1>
        {lead && <p className="leading-relaxed text-pretty text-muted-foreground">{lead}</p>}
      </header>
      {children}
    </div>
  )
}

export function Prose({ blocks }: { blocks: { h?: string; p: string }[] }) {
  return (
    <div className="flex max-w-3xl flex-col gap-3 text-[15px] leading-relaxed text-pretty">
      {blocks.map((b, i) => (
        <div key={i} className="flex flex-col gap-2">
          {b.h && <h2 className="mt-3 text-xl font-extrabold tracking-tight">{b.h}</h2>}
          <p>{b.p}</p>
        </div>
      ))}
    </div>
  )
}
