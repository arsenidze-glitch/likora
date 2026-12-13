'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, PlayCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Modal } from '@/components/kit'

export function Gallery({ images, name, video, children }: { images: string[]; name: string; video?: boolean; children?: React.ReactNode }) {
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  const [full, setFull] = useState(false)
  const n = images.length
  const go = (d: number) => setI((v) => (v + d + n) % n)

  return (
    <div className="flex flex-col-reverse gap-2.5 md:flex-row">
      <div className="scrollbar-none flex gap-2 overflow-x-auto md:w-[72px] md:flex-col" role="tablist" aria-label="Фото товару">
        {images.map((src, k) => (
          <button key={k} role="tab" aria-selected={i === k} aria-label={`Фото ${k + 1}`} onClick={() => setI(k)} className={cn('relative size-16 shrink-0 overflow-hidden rounded-md border bg-card transition-colors md:size-[72px]', i === k ? 'border-primary ring-1 ring-primary' : 'border-border hover:border-primary/40')}>
            <Image src={src} alt="" fill sizes="72px" className="object-contain p-1" />
          </button>
        ))}
        {video && (
          <button onClick={() => setFull(true)} className="grid size-16 shrink-0 place-items-center rounded-md border border-border bg-primary text-primary-foreground md:size-[72px]" aria-label="Відеоогляд">
            <span className="flex flex-col items-center gap-0.5 text-[10px] font-bold"><PlayCircle className="size-5" /> Відео</span>
          </button>
        )}
      </div>
      <div className="relative flex-1">
        <div
          className="relative aspect-square cursor-zoom-in overflow-hidden rounded-xl border border-border bg-card"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
          }}
          onMouseLeave={() => setZoom(null)}
          onClick={() => setFull(true)}
        >
          <Image
            src={images[i]}
            alt={`${name} — фото ${i + 1}`}
            fill
            priority
            sizes="(min-width:1024px) 45vw, 100vw"
            className="object-contain p-6 transition-transform duration-200 ease-out"
            style={zoom ? { transform: 'scale(2)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          />
          {children}
          <span className="pointer-events-none absolute right-3 bottom-3 hidden items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground ring-1 ring-border md:flex">
            <Expand className="size-3" /> Наведіть для збільшення
          </span>
        </div>
        {n > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Попереднє фото" className="absolute top-1/2 left-2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow ring-1 ring-border md:hidden"><ChevronLeft className="size-4" /></button>
            <button onClick={() => go(1)} aria-label="Наступне фото" className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow ring-1 ring-border md:hidden"><ChevronRight className="size-4" /></button>
          </>
        )}
      </div>
      <Modal open={full} onClose={() => setFull(false)} title={name} wide>
        <div className="relative aspect-[4/3] w-full bg-card">
          <Image src={images[i]} alt={`${name} — фото ${i + 1}`} fill sizes="90vw" className="object-contain p-4" />
          {n > 1 && (
            <>
              <button onClick={() => go(-1)} aria-label="Попереднє фото" className="absolute top-1/2 left-2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-card shadow ring-1 ring-border"><ChevronLeft className="size-5" /></button>
              <button onClick={() => go(1)} aria-label="Наступне фото" className="absolute top-1/2 right-2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-card shadow ring-1 ring-border"><ChevronRight className="size-5" /></button>
            </>
          )}
        </div>
        <p className="py-2 text-center font-mono text-xs text-muted-foreground">{i + 1} / {n}</p>
      </Modal>
    </div>
  )
}
