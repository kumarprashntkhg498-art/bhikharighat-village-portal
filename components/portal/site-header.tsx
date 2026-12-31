'use client'

import { useState } from 'react'
import { Menu, X, Search, ArrowRight } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { cn } from '@/lib/utils'
import type { Lang } from '@/lib/types'

const NAV_KEYS = ['complaint', 'library', 'gallery', 'schemes', 'status', 'helpline', 'team'] as const

const SEARCH_ITEMS = [
  { labelHi: '📍 गाँव का लाइव नक्शा व GPS रास्ता', labelEn: '📍 Village Live Map & GPS Route', href: '#map', keys: 'map gps rasta location naksha रास्ता नक्शा' },
  { labelHi: '🌿 हमारे गाँव की हरियाली जगहें', labelEn: '🌿 Village Green Places (Haryali)', href: '#haryali', keys: 'haryali green park pond garden हरियाली बगीचा तालाब' },
  { labelHi: '👥 वर्तमान मुखिया, सरपंच व वार्ड सदस्य', labelEn: '👥 Current Mukhiya, Sarpanch & Members', href: '#official-members', keys: 'mukhiya sarpanch samiti ward member मुखिया सरपंच सदस्य' },
  { labelHi: '🏗️ मेरी पंचायत विकास कार्य व बजट', labelEn: '🏗️ Meri Panchayat Works & Funds', href: '#village-profile', keys: 'panchayat work road nali fund sadak सड़क नाली कार्य' },
  { labelHi: '📝 शिकायत दर्ज करें व टोकन स्टेटस देखें', labelEn: '📝 File Complaint & Track Status', href: '#complaint', keys: 'complaint shikayat token status शिकायत टोकन' },
  { labelHi: '📚 बच्चों की डिजिटल लाइब्रेरी (PDF किताबें)', labelEn: '📚 Student Digital Library (PDF Books)', href: '#library', keys: 'book pdf library study किताब पढ़ाई' },
  { labelHi: '🏛️ सरकारी योजनाएँ (बिहार व केंद्र)', labelEn: '🏛️ Government Schemes', href: '#schemes', keys: 'scheme yojana pm kisan ration योजना राशन' },
  { labelHi: '📞 आपातकालीन व टोल-फ्री हेल्पलाइन नंबर', labelEn: '📞 Emergency & Helpline Numbers', href: '#helpline', keys: 'helpline police ambulance number नंबर पुलिस' },
]

export function SiteHeader({ logoUrl }: { logoUrl?: string | null }) {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  const profileLabel = lang === 'hi' ? 'विलेज प्रोफाइल' : 'Village Profile'

  const filteredResults = query.trim()
    ? SEARCH_ITEMS.filter(
        (item) =>
          item.labelHi.toLowerCase().includes(query.toLowerCase()) ||
          item.labelEn.toLowerCase().includes(query.toLowerCase()) ||
          item.keys.includes(query.toLowerCase())
      )
    : SEARCH_ITEMS.slice(0, 5)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3">
        {/* बायाँ हिस्सा: लोगो और टाइटल */}
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoUrl}
              alt={t.title}
              className="size-10 shrink-0 rounded-lg border border-border object-cover shadow-sm"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary font-heading text-lg font-extrabold text-primary-foreground"
            >
              {lang === 'hi' ? 'भि' : 'B'}
            </span>
          )}
          <span className="truncate font-heading text-base font-bold leading-tight text-foreground md:text-lg">
            {t.title}
          </span>
        </a>

        {/* बीच का हिस्सा: डेस्कटॉप नेविगेशन */}
        <nav aria-label={t.menu} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_KEYS.map((key) => (
              <li key={key} className="flex items-center gap-1">
                <a
                  href={`#${key}`}
                  className="rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {t.nav[key]}
                </a>
                {key === 'complaint' && (
                  <a
                    href="#village-profile"
                    className="rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    {profileLabel}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* दायाँ हिस्सा: यूनिक सर्च आइकन + भाषा बटन + मोबाइल मेनू */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v)
              setOpen(false)
            }}
            aria-label={lang === 'hi' ? 'खोजें' : 'Search'}
            title={lang === 'hi' ? 'पोर्टल में खोजें' : 'Search Portal'}
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-full border transition-all shadow-2xs',
              searchOpen
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-emerald-200 bg-emerald-50/80 text-emerald-800 hover:bg-emerald-100'
            )}
          >
            {searchOpen ? <X className="size-4" /> : <Search className="size-4" />}
          </button>

          <LangToggle lang={lang} setLang={setLang} label={t.langLabel} />

          <button
            type="button"
            onClick={() => {
              setOpen((v) => !v)
              setSearchOpen(false)
            }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{t.menu}</span>
          </button>
        </div>
      </div>

      {/* यूनिक सर्च पैनल (सर्च आइकन दबाने पर खुलेगा) */}
      {searchOpen && (
        <div className="border-t border-emerald-100 bg-[#F4F7F5] px-4 py-3.5 shadow-md">
          <div className="mx-auto max-w-2xl">
            <div className="flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-4 py-2 shadow-xs">
              <Search className="size-4 shrink-0 text-emerald-700" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'खोजें: सड़क, नाली, मुखिया, हरियाली जगह, शिकायत स्टेटस, किताब...'
                    : 'Search: Road, Mukhiya, Green Places, Complaint Status, Books...'
                }
                className="w-full bg-transparent text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-bold text-slate-400 hover:text-slate-700"
                >
                  ✕
                </button>
              )}
            </div>

            {/* क्विक सर्च रिजल्ट्स */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {filteredResults.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  onClick={() => {
                    setSearchOpen(false)
                    setQuery('')
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-950 hover:bg-emerald-700 hover:text-white transition"
                >
                  <span>{lang === 'hi' ? item.labelHi : item.labelEn}</span>
                  <ArrowRight className="size-3 opacity-70" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* मोबाइल नेविगेशन ड्रॉपडाउन */}
      {open && (
        <nav id="mobile-nav" aria-label={t.menu} className="border-t border-border lg:hidden">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-4 py-3">
            {NAV_KEYS.map((key) => (
              <li key={key} className="contents">
                <a
                  href={`#${key}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
                >
                  {t.nav[key]}
                </a>
                {key === 'complaint' && (
                  <a
                    href="#village-profile"
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
                  >
                    {profileLabel}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

function LangToggle({ lang, setLang, label }: { lang: Lang; setLang: (l: Lang) => void; label: string }) {
  const options: { value: Lang; label: string }[] = [
    { value: 'hi', label: 'हिंदी' },
    { value: 'en', label: 'English' },
  ]
  return (
    <div role="group" aria-label={label} className="flex rounded-full border border-border bg-muted p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={lang === o.value}
          onClick={() => setLang(o.value)}
          className={cn(
            'rounded-full px-3 py-1 text-sm font-semibold transition-colors',
            lang === o.value ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
