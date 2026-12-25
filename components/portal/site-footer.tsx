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
        <div className="flex flex-col gap-2 text-sm md:items-end">
          <Link href="/admin" className="underline-offset-4 opacity-80 hover:underline hover:opacity-100">
            {t.footer.admin}
          </Link>
          <p className="opacity-60">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
