'use client'

import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { NoticeTicker } from './notice-ticker'
import type { Notice } from '@/lib/types'

export function Hero({ notices }: { notices: Notice[] }) {
  const { t } = useLang()

  return (
    <section id="top" aria-labelledby="hero-title">
      <NoticeTicker notices={notices} />
      <div className="relative isolate overflow-hidden">
        <Image
          src="/images/village-hero.png"
          alt={t.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-foreground/60" aria-hidden="true" />
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 md:py-24">
          <p className="w-fit rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
            {t.subtitle}
          </p>
          <h1
            id="hero-title"
            className="max-w-3xl text-balance font-heading text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl"
          >
            {t.title}
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/90">{t.heroLead}</p>
          <p className="flex max-w-2xl items-start gap-2 text-sm leading-relaxed text-primary-foreground/85 md:text-base">
            <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <span>{t.address}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#complaint"
              className="rounded-lg bg-accent px-5 py-3 font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              {t.heroCtaComplaint}
            </a>
            <a
              href="#schemes"
              className="rounded-lg border border-primary-foreground/40 bg-primary-foreground/10 px-5 py-3 font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20"
            >
              {t.heroCtaSchemes}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
