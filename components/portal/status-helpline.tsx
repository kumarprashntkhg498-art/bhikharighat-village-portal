'use client'

import { CheckCircle2, Clock, Home, Phone, Siren } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { telHref } from '@/lib/i18n'
import { SectionHeading } from './section-heading'
import type { VillageStatus } from '@/lib/types'

export function VillageStatusSection({ items }: { items: VillageStatus[] }) {
  const { t, pick } = useLang()
  const st = t.status
  const available = items.filter((i) => i.status === 'available')
  const pending = items.filter((i) => i.status === 'pending')

  return (
    <section id="status" aria-labelledby="status-title" className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading id="status-title" icon={Home} title={st.heading} lead={st.lead} />
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <StatusColumn title={st.available} items={available.map((i) => pick(i, 'title'))} tone="ok" />
        <StatusColumn title={st.pending} items={pending.map((i) => pick(i, 'title'))} tone="pending" />
      </div>
    </section>
  )
}

function StatusColumn({ title, items, tone }: { title: string; items: string[]; tone: 'ok' | 'pending' }) {
  const Icon = tone === 'ok' ? CheckCircle2 : Clock
  return (
    <div className="rounded-xl border border-border bg-card">
      <h3
        className={
          tone === 'ok'
            ? 'flex items-center gap-2 rounded-t-xl bg-primary px-4 py-3 font-heading text-lg font-bold text-primary-foreground'
            : 'flex items-center gap-2 rounded-t-xl bg-accent px-4 py-3 font-heading text-lg font-bold text-accent-foreground'
        }
      >
        <Icon className="size-5" aria-hidden="true" />
        {title}
        <span className="ml-auto text-sm font-semibold">{items.length}</span>
      </h3>
      <ul className="divide-y divide-border">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-3 px-4 py-3 text-foreground">
            <Icon className={tone === 'ok' ? 'size-4 text-primary' : 'size-4 text-accent-foreground'} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HelplineSection() {
  const { t } = useLang()
  const h = t.helpline

  return (
    <section id="helpline" aria-labelledby="helpline-title" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading id="helpline-title" icon={Siren} title={h.heading} lead={h.lead} />

        <h3 className="mt-8 font-heading text-lg font-bold text-foreground">{h.tollFree}</h3>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {h.toll.map((item) => (
            <li key={item.number}>
              <a
                href={telHref(item.number)}
                className="flex flex-col items-center gap-1 rounded-xl border border-destructive/30 bg-card p-4 text-center transition-colors hover:border-destructive"
              >
                <span className="font-heading text-3xl font-extrabold text-destructive">{item.number}</span>
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-heading text-lg font-bold text-foreground">{h.local}</h3>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {h.items.map((item) => (
            <li key={item.label} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-medium text-foreground">{item.label}</span>
              <span className="flex flex-wrap gap-2">
                {item.numbers.map((n) => (
                  <a
                    key={n}
                    href={telHref(n)}
                    className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                  >
                    <Phone className="size-3.5" aria-hidden="true" />
                    {n}
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
