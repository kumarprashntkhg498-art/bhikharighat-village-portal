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

        {/* eGramSwaraj Style Portal Intro & Admin Photo Section */}
        <section className="border-b border-border bg-card py-10">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-col items-center justify-between gap-8 rounded-xl border border-border bg-background p-6 shadow-sm md:flex-row md:items-start md:p-8">
              
              {/* Left Side: Portal ka Parichay */}
              <div className="flex-1 space-y-4 text-foreground">
                <div className="border-b border-border pb-3">
                  <h2 className="font-heading text-2xl font-bold text-primary md:text-3xl">
                    {initialLang === 'hi' ? 'अपना भिखारीघाट पोर्टल' : 'Apna Bhikharighat Portal'}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {initialLang === 'hi'
                      ? 'ग्राम विकास, पारदर्शिता एवं जन-सुविधा का डिजिटल मंच'
                      : 'Digital Platform for Village Development, Transparency & Public Service'}
                  </p>
                </div>

                <p className="text-base leading-relaxed text-foreground/90">
                  {initialLang === 'hi' ? (
                    <>
                      <strong>अपना भिखारीघाट पोर्टल</strong> एक व्यापक डिजिटल पहल है जिसे हमारे गाँव के नागरिकों को सरकारी योजनाओं, शिक्षा सामग्री और स्थानीय समस्याओं के त्वरित समाधान से जोड़ने के लिए विकसित किया गया है। यह मंच गाँव के विकास कार्यों में पारदर्शिता, जवाबदेही और ग्रामीणों की सक्रिय भागीदारी सुनिश्चित करता है।
                    </>
                  ) : (
                    <>
                      <strong>Apna Bhikharighat Portal</strong> is a comprehensive digital initiative developed to connect our villagers with government schemes, educational resources, and quick resolution of local issues. This platform ensures transparency, accountability, and active citizen participation in village development.
                    </>
                  )}
                </p>

                <p className="text-base leading-relaxed text-foreground/90">
                  {initialLang === 'hi'
                    ? 'इस पोर्टल के माध्यम से ग्रामीण घर बैठे सड़क व नाली निर्माण की जानकारी, बच्चों की किताबें (PDF), टोल-फ्री हेल्पलाइन और गोपनीय शिकायत निवारण जैसी सुविधाओं का लाभ उठा सकते हैं।'
                    : 'Through this portal, villagers can easily access road and drainage work updates, children’s books (PDF), toll-free helplines, and confidential grievance redressal from home.'}
                </p>
              </div>

              {/* Right Side: eGramSwaraj Jaisa Photo Box */}
              <div className="flex w-56 shrink-0 flex-col items-center">
                <div className="h-56 w-52 overflow-hidden border border-border bg-white p-1.5 shadow-sm">
                  <img
                    src="/admin.jpg"
                    alt="Prashant Kumar"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5 text-center">
                  <p className="font-heading text-base font-bold text-primary">
                    {initialLang === 'hi' ? 'प्रशांत कुमार' : 'Prashant Kumar'}
                  </p>
                  <p className="text-xs font-medium text-muted-foreground">
                    {initialLang === 'hi'
                      ? 'संस्थापक एवं संचालक, अपना भिखारीघाट पोर्टल'
                      : 'Founder & Admin, Apna Bhikharighat Portal'}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        <ComplaintSection workDone={data.workDone} />
        <LibrarySection books={data.books} />
        <GallerySection photos={data.gallery} />
        <SchemesSection schemes={data.schemes} settings={data.settings} />
        <VillageStatusSection items={data.status} />
        <HelplineSection />
        <TeamSection settings={data.settings} team={data.team} />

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
