import { cookies } from 'next/headers'
import { LangProvider } from '@/components/lang-provider'
import { SiteHeader } from '@/components/portal/site-header'
import { Hero } from '@/components/portal/hero'
import { ComplaintSection } from '@/components/portal/complaint-section'
import { LibrarySection } from '@/components/portal/library-section'
import { GallerySection } from '@/components/portal/gallery-section'
import { SchemesSection } from '@/components/portal/schemes-section'
import { HelplineSection, VillageStatusSection } from '@/components/portal/status-helpline'
import { TeamSection } from '@/components/portal/team-section'
import { SiteFooter } from '@/components/portal/site-footer'
import { getPortalData } from '@/lib/portal-data'
import type { Lang } from '@/lib/types'

export default async function Page() {
  const cookieStore = await cookies()
  const initialLang: Lang = cookieStore.get('lang')?.value === 'en' ? 'en' : 'hi'
  const data = await getPortalData()

  return (
    <LangProvider initialLang={initialLang}>
      <SiteHeader />
      <main>
        <Hero notices={data.notices} />
        <ComplaintSection workDone={data.workDone} />
        <LibrarySection books={data.books} />
        <GallerySection photos={data.gallery} />
        <SchemesSection schemes={data.schemes} settings={data.settings} />
        <VillageStatusSection items={data.status} />
        <HelplineSection />
        <TeamSection settings={data.settings} team={data.team} />
      </main>
      <SiteFooter />
    </LangProvider>
  )
}
import { cookies } from 'next/headers'
import { MapPin, ExternalLink } from 'lucide-react'
import { LangProvider } from '@/components/lang-provider'
import { SiteHeader } from '@/components/portal/site-header'
import { Hero } from '@/components/portal/hero'
import { ComplaintSection } from '@/components/portal/complaint-section'
import { LibrarySection } from '@/components/portal/library-section'
import { GallerySection } from '@/components/portal/gallery-section'
import { SchemesSection } from '@/components/portal/schemes-section'
import { HelplineSection, VillageStatusSection } from '@/components/portal/status-helpline'
import { TeamSection } from '@/components/portal/team-section'
import { SiteFooter } from '@/components/portal/site-footer'
import { getPortalData } from '@/lib/portal-data'
import type { Lang } from '@/lib/types'

const THEME_STYLES: Record<string, string> = {
  green: '',
  saffron: ':root { --primary: oklch(0.58 0.19 42); --ring: oklch(0.58 0.19 42); }',
  blue: ':root { --primary: oklch(0.48 0.18 255); --ring: oklch(0.48 0.18 255); }',
  maroon: ':root { --primary: oklch(0.45 0.18 18); --ring: oklch(0.45 0.18 18); }',
  teal: ':root { --primary: oklch(0.48 0.13 195); --ring: oklch(0.48 0.13 195); }',
}

export default async function Page() {
  const cookieStore = await cookies()
  const initialLang: Lang = cookieStore.get('lang')?.value === 'en' ? 'en' : 'hi'
  const data = await getPortalData()
  const settings = data.settings as Record<string, unknown>
  const logoUrl = typeof settings?.site_logo_url === 'string' ? settings.site_logo_url : null
  const themeKey = typeof settings?.theme_color === 'string' ? settings.theme_color : 'green'
  const themeCss = THEME_STYLES[themeKey] ?? ''

  return (
    <LangProvider initialLang={initialLang}>
      {themeCss && <style dangerouslySetInnerHTML={{ __html: themeCss }} />}
      <SiteHeader logoUrl={logoUrl} />
      <main>
        <Hero notices={data.notices} />
        <ComplaintSection workDone={data.workDone} />
        <LibrarySection books={data.books} />
        <GallerySection photos={data.gallery} />
        <SchemesSection schemes={data.schemes} settings={data.settings} />
        <VillageStatusSection items={data.status} />
        <HelplineSection />
        <TeamSection settings={data.settings} team={data.team} />

        {/* Interactive Village Map Section */}
        <section id="map" className="border-t border-border bg-secondary/30 py-12">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  <span>{initialLang === 'hi' ? 'गाँव की लोकेशन' : 'Village Location'}</span>
                </div>
                <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
                  {initialLang === 'hi' ? 'हमारा गाँव नक्शे पर — भिखारीघाट' : 'Bhikharighat on Map'}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {initialLang === 'hi'
                    ? 'ग्राम- भिखारीघाट, पोस्ट- बुधवा, थाना- अलौली, जिला- खगड़िया, बिहार - 848203'
                    : 'Village Bhikharighat, Post Budhwa, PS Alauli, Dist. Khagaria, Bihar - 848203'}
                </p>
              </div>
              <a
                href="https://google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
              >
                <span>{initialLang === 'hi' ? 'Google Maps में रास्ता देखें' : 'Open in Google Maps'}</span>
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <iframe
                title="Bhikharighat Village Map"
                src="https://google.com"
                className="h-[360px] w-full border-0 md:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </LangProvider>
  )
}
