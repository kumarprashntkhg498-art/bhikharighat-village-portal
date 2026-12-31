'use client'

import Link from 'next/link'
import { useLang } from '@/components/lang-provider'

export function SiteFooter() {
  const { t } = useLang()

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-md flex-col gap-1">
          <p className="font-heading text-xl font-bold">{t.title}</p>
          <p className="text-sm opacity-80">{t.subtitle}</p>
          <p className="text-sm leading-relaxed opacity-70">{t.address}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm opacity-80">
          <Link href="#schemes">Schemes</Link>
          <Link href="#library">Library</Link>
          <Link href="#helpline">Helpline</Link>
          <Link href="#map">Village Map</Link>
        </div>
      </div>
    </footer>
  )
}
