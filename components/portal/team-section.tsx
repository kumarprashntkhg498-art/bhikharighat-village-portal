'use client'

import { AtSign, Camera as Instagram, Mail, MessageCircle, Phone, Users } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { isMediaUrl } from '@/lib/media'
import { telHref, whatsappHref } from '@/lib/i18n'
import { SectionHeading } from './section-heading'
import type { Settings, TeamMember } from '@/lib/types'

export function TeamSection({ settings, team }: { settings: Settings; team: TeamMember[] }) {
  const { t, pick, lang } = useLang()
  const tm = t.team
  const adminName = pick(settings, 'admin_name')
  const handle = settings.admin_instagram.replace(/^@/, '')

  return (
    <section id="team" aria-labelledby="team-title" className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <h2 id="team-title" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
            {tm.adminHeading}
          </h2>
          <article className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-6 text-center shadow-sm">
            <Avatar url={settings.admin_photo_url} name={adminName} alt={altText(lang, tm.photoAlt, adminName)} size="lg" />
            <div>
              <p className="font-heading text-xl font-bold text-foreground">{adminName}</p>
              <p className="text-sm text-muted-foreground">{pick(settings, 'admin_role')}</p>
            </div>
            <div className="grid w-full grid-cols-2 gap-2">
              <ContactLink href={telHref(settings.admin_phone)} icon={Phone} label={tm.call} primary />
              <ContactLink href={whatsappHref(settings.admin_phone)} icon={MessageCircle} label={tm.whatsapp} external />
              <ContactLink href={`mailto:${settings.admin_email}`} icon={Mail} label={tm.email} />
              <ContactLink
                href={`https://instagram.com/${encodeURIComponent(handle)}`}
                icon={Instagram}
                label={tm.instagram}
                external
              />
            </div>
            <p className="flex items-center gap-1 break-all text-sm text-muted-foreground">
              <AtSign className="size-3.5 shrink-0" aria-hidden="true" />
              {handle}
            </p>
          </article>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-2">
          <SectionHeading id="team-members-title" icon={Users} title={tm.teamHeading} lead={tm.teamLead} />
          <ul className="grid gap-4 sm:grid-cols-2">
            {team.map((m) => {
              const name = pick(m, 'name')
              return (
                <li key={m.id} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                  <Avatar url={m.photo_url} name={name} alt={altText(lang, tm.photoAlt, name)} />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div>
                      <p className="truncate font-heading text-lg font-bold text-foreground">{name}</p>
                      <p className="text-sm text-muted-foreground">{pick(m, 'role')}</p>
                    </div>
                    {m.phone && (
                      <div className="flex gap-2">
                        <a
                          href={telHref(m.phone)}
                          className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground"
                        >
                          <Phone className="size-3.5" aria-hidden="true" />
                          {tm.call}
                        </a>
                        <a
                          href={whatsappHref(m.phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1 text-sm font-semibold text-foreground hover:bg-secondary"
                        >
                          <MessageCircle className="size-3.5" aria-hidden="true" />
                          {tm.whatsapp}
                        </a>
                      </div>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

function altText(lang: string, word: string, name: string) {
  return lang === 'hi' ? `${name} ${word}` : `${word} ${name}`
}

function Avatar({ url, name, alt, size = 'md' }: { url: string | null; name: string; alt: string; size?: 'md' | 'lg' }) {
  const cls = size === 'lg' ? 'size-28 text-3xl' : 'size-16 text-xl'
  if (isMediaUrl(url)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url || "/placeholder.svg"} alt={alt} className={`${cls} shrink-0 rounded-full object-cover`} />
  }
  return (
    <span
      aria-hidden="true"
      className={`${cls} flex shrink-0 items-center justify-center rounded-full bg-secondary font-heading font-bold text-primary`}
    >
      {name.trim().charAt(0)}
    </span>
  )
}

function ContactLink({
  href,
  icon: Icon,
  label,
  primary,
  external,
}: {
  href: string
  icon: typeof Phone
  label: string
  primary?: boolean
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={
        primary
          ? 'flex items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90'
          : 'flex items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground hover:bg-secondary'
      }
    >
      <Icon className="size-4" aria-hidden="true" />
      {label}
    </a>
  )
}
