'use client'

import { useState } from 'react'
import { BookOpen, Download } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'
import type { Book } from '@/lib/types'

const CLASSES = [1, 2, 3, 4, 5, 6, 7, 8]

export function LibrarySection({ books }: { books: Book[] }) {
  const { t, pick } = useLang()
  const l = t.library
  const [active, setActive] = useState(1)
  const list = books.filter((b) => b.class_num === active)

  return (
    <section id="library" aria-labelledby="library-title" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading id="library-title" icon={BookOpen} title={l.heading} lead={l.lead} />

        <div role="tablist" aria-label={l.classLabel} className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {CLASSES.map((n) => (
            <button
              key={n}
              role="tab"
              type="button"
              id={`class-tab-${n}`}
              aria-selected={active === n}
              aria-controls="class-panel"
              onClick={() => setActive(n)}
              className={cn(
                'shrink-0 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors',
                active === n
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:border-primary',
              )}
            >
              {l.classLabel} {n}
            </button>
          ))}
        </div>

        <div id="class-panel" role="tabpanel" aria-labelledby={`class-tab-${active}`} className="mt-6">
          {list.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-muted-foreground">
              {l.empty}
            </p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((b) => (
                <li key={b.id} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-muted-foreground">{pick(b, 'subject')}</p>
                    <span className="rounded bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                      {l.kind[b.kind]}
                    </span>
                  </div>
                  <p className="font-heading text-lg font-bold leading-snug text-foreground">{pick(b, 'title')}</p>
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    {l.download}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
