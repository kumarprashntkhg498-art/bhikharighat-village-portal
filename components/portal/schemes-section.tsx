'use client'

import { useMemo, useState } from 'react'
import { ExternalLink, Landmark, MessageCircle, Phone, Search, ChevronDown, ChevronUp } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { Input } from '@/components/ui/input'
import { telHref, whatsappHref } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'
import type { Scheme, Settings } from '@/lib/types'

const CATS = [0, 1, 2, 3, 4, 5, 6, 7, 8]

export function SchemesSection({ schemes, settings }: { schemes: Scheme[]; settings: Settings }) {
  const { t, pick, lang } = useLang()
  const s = t.schemes
  const [cat, setCat] = useState(0)
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return schemes.filter((sc) => {
      if (cat !== 0 && sc.category !== cat) return false
      if (!q) return true
      return [sc.name_hi, sc.name_en, sc.desc_hi, sc.desc_en].some((v) => v.toLowerCase().includes(q))
    })
  }, [schemes, cat, query])

  // शुरू में सिर्फ 4 योजनाएँ दिखेंगी (सर्च करने या 'More' दबाने पर सभी दिखेंगी)
  const isSearching = query.trim().length > 0
  const visibleSchemes = showAll || isSearching ? filtered : filtered.slice(0, 4)

  const cafeName = pick(settings, 'cafe_name')

  return (
    <section id="schemes" aria-labelledby="schemes-title" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeading id="schemes-title" icon={Landmark} title={s.heading} lead={s.lead} />

        <div className="mt-8 flex flex-col gap-4 rounded-xl bg-primary p-5 text-primary-foreground md:flex-row md:items-center md:justify-between">
          <p className="text-pretty text-lg font-semibold leading-relaxed">
            {s.bannerPrefix}{' '}
            <span className="text-accent">
              {cafeName} – {settings.cafe_phone}
            </span>
          </p>
          <div className="flex shrink-0 gap-2">
            <a
              href={telHref(settings.cafe_phone)}
              className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 font-semibold text-accent-foreground hover:opacity-90"
            >
              <Phone className="size-4" aria-hidden="true" />
              {s.call}
            </a>
            <a
              href={whatsappHref(settings.cafe_phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-primary-foreground/40 px-4 py-2 font-semibold hover:bg-primary-foreground/10"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {s.whatsapp}
            </a>
          </div>
        </div>

        <div className="relative mt-6">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={s.search}
            aria-label={s.searchLabel}
            className="h-11 bg-card pl-9"
          />
        </div>

        <div role="tablist" aria-label={s.heading} className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {CATS.map((c) => {
            const count = c === 0 ? schemes.length : schemes.filter((x) => x.category === c).length
            return (
              <button
                key={c}
                role="tab"
                type="button"
                aria-selected={cat === c}
                onClick={() => {
                  setCat(c)
                  setShowAll(false)
                }}
                className={cn(
                  'flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors',
                  cat === c
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:border-primary',
                )}
              >
                {c === 0 ? s.all : s.categories[c]}
                <span
                  className={cn(
                    'rounded px-1.5 text-xs',
                    cat === c ? 'bg-primary-foreground/20' : 'bg-secondary text-secondary-foreground',
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
          {filtered.length} {s.count}
        </p>

        {filtered.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-border bg-card p-8 text-center text-muted-foreground">
            {s.empty}
          </p>
        ) : (
          <>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleSchemes.map((sc) => (
                <li key={sc.id} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-2xs">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{s.categories[sc.category]}</p>
                  <h3 className="font-heading text-base font-bold leading-snug text-foreground">{pick(sc, 'name')}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground line-clamp-3">{pick(sc, 'desc')}</p>
                  <a
                    href={sc.apply_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-center gap-2 rounded-lg border border-primary px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {s.apply}
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            {/* 4 योजनाओं के बाद 'More' / 'Show Less' बटन */}
            {!isSearching && filtered.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="mt-6 w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-600 bg-emerald-50 py-3 text-xs sm:text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
              >
                {showAll ? (
                  <>
                    <ChevronUp className="size-4" />
                    {lang === 'hi' ? 'कम योजनाएँ दिखाएँ (Show Less)' : 'Show Less Schemes'}
                  </>
                ) : (
                  <>
                    <ChevronDown className="size-4" />
                    {lang === 'hi'
                      ? `और सभी सरकारी योजनाएँ देखें (+${filtered.length - 4} More)`
                      : `View All Government Schemes (+${filtered.length - 4} More)`}
                  </>
                )}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  )
}
