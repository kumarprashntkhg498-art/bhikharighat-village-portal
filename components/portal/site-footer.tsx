'use client'

import Link from 'next/link'
import { Phone } from 'lucide-react'
import { useLang } from '@/components/lang-provider'

export function SiteFooter() {
  const { t, lang } = useLang()

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-md flex-col gap-1.5">
          <p className="font-heading text-xl font-bold">{t.title}</p>
          <p className="text-sm opacity-80">{t.subtitle}</p>
          <p className="text-sm leading-relaxed opacity-70">{t.address}</p>

          {/* स्थानीय अनाज व तिलहन खरीद संपर्क (भिखारीघाट) */}
          <div className="mt-3 rounded-xl border border-background/15 bg-background/10 p-3 text-xs">
            <p className="font-bold text-amber-300">
              {lang === 'hi'
                ? '🌾 अनाज व तिलहन (मक्का, गेहूँ, धान, तेलहन) खरीद संपर्क:'
                : '🌾 Cereal & Oilseed (Maize, Wheat, Paddy, Oilseed) Contact:'}
            </p>
            <p className="mt-1 font-semibold">
              {lang === 'hi' ? 'पंकज साह (भिखारीघाट)' : 'Pankaj Sah (Bhikharighat)'} —{' '}
              <a
                href="tel:8404861677"
                className="inline-flex items-center gap-1 underline hover:text-amber-300"
              >
                <Phone className="size-3" />
                <span>8404861677</span>
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm opacity-80">
          <Link href="#village-help">
            {lang === 'hi' ? 'मंडी भाव व बिहार सेवाएँ' : 'Mandi & Bihar Services'}
          </Link>
          <Link href="#schemes">Schemes</Link>
          <Link href="#library">Library</Link>
          <Link href="#helpline">Helpline</Link>
          <Link href="#map">Village Map</Link>
        </div>
      </div>
    </footer>
  )
}
