'use client'

import { Megaphone } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import type { Notice } from '@/lib/types'

export function NoticeTicker({ notices }: { notices: Notice[] }) {
  const { t, pick } = useLang()
  if (notices.length === 0) return null

  const items = notices.map((n) => pick(n, 'text'))

  return (
    <div className="flex items-stretch border-b border-accent-foreground/10 bg-accent text-accent-foreground">
      <p className="z-10 flex shrink-0 items-center gap-2 bg-accent-foreground px-4 py-2 text-sm font-bold text-accent">
        <Megaphone className="size-4" aria-hidden="true" />
        {t.noticeLabel}
      </p>
      <div className="relative flex-1 overflow-hidden" role="marquee" aria-live="off">
        <ul className="sr-only">
          {items.map((text, i) => (
            <li key={i}>{text}</li>
          ))}
        </ul>
        <div className="animate-ticker flex w-max gap-12 py-2 pl-6" aria-hidden="true">
          {[...items, ...items].map((text, i) => (
            <span key={i} className="whitespace-nowrap text-sm font-medium">
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
