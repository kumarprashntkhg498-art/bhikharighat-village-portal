import { cookies } from 'next/headers'
import { MapPin, ExternalLink } from 'lucide-react'
import { LangProvider } from '@/components/lang-provider'
import { SiteHeader } from '@/components/portal/site-header'
import { Hero } from '@/components/portal/hero'
import { VillageProfileTabs } from '@/components/portal/village-profile-tabs'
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

        {/* Exact eGramSwaraj Style Portal Intro & Portrait Photo Box */}
        <section className="border-b border-gray-200 bg-white py-10">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start md:gap-12">
              
              {/* Left Side: Exact eGramSwaraj Style Heading, Tagline & 2 Paragraphs */}
              <div className="flex-1 space-y-4 text-gray-800">
                <div>
                  <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#1a237e] md:text-4xl">
                    {initialLang === 'hi' ? 'अपना भिखारीघाट पोर्टल' : 'Apna Bhikharighat Portal'}
                  </h2>
                  <p className="mt-1 text-sm font-semibold italic text-gray-600 md:text-base">
                    {initialLang === 'hi'
                      ? 'ग्राम पंचायत एवं ग्रामीण विकास हेतु पारदर्शी डिजिटल मंच'
                      : 'Simplified Work & Public Service Application for Village Bhikharighat'}
                  </p>
                </div>

                <p className="text-[15px] leading-7 text-gray-800">
                  {initialLang === 'hi'
                    ? 'अपना भिखारीघाट पोर्टल एक व्यापक डिजिटल प्लेटफॉर्म है जिसे हमारे गाँव में पंचायती राज व्यवस्था, सरकारी योजनाओं और जन-सुविधाओं को मजबूत करने के लिए विकसित किया गया है। यह मंच गाँव के कामकाज में अधिक पारदर्शिता, जवाबदेही और दक्षता सुनिश्चित करने के लिए विकेंद्रीकृत योजना, निर्बाध प्रगति रिपोर्टिंग और कार्य-आधारित लेखा-जोखा की सुविधा प्रदान करता है।'
                    : 'Apna Bhikharighat Portal is a comprehensive digital platform developed to strengthen local governance, government schemes, and public services in our village. This platform provides transparent progress reporting and work-based accounting to ensure accountability and efficiency.'}
                </p>

                <p className="text-[15px] leading-7 text-gray-800">
                  {initialLang === 'hi'
                    ? 'यह पोर्टल पंचायत गतिविधियों और विकास कार्यों की योजना, कार्यान्वयन, निगरानी और वित्तीय प्रबंधन के लिए एक एकीकृत प्रणाली के रूप में कार्य करता है। रियल-टाइम रिपोर्टिंग, बच्चों की डिजिटल लाइब्रेरी, हेल्पलाइन और गोपनीय शिकायत निवारण के माध्यम से यह सभी ग्रामीणों को सूचित निर्णय लेने और सक्रिय भागीदारी को बढ़ावा देता है।'
                    : 'It acts as an integrated system for planning, execution, monitoring, and financial transparency of village development works, empowering citizens with real-time updates, digital library, helplines, and grievance redressal.'}
                </p>
              </div>

              {/* Right Side: Exact eGramSwaraj Style Framed Portrait & Caption */}
              <div className="flex w-52 shrink-0 flex-col items-center">
                <div className="h-56 w-48 overflow-hidden border border-gray-300 bg-white p-1 shadow-xs">
                  <img
                    src="/admin.jpg"
                    alt="Prashant Kumar"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-2.5 text-center">
                  <p className="text-base font-bold text-[#0b3d91]">
                    {initialLang === 'hi' ? 'प्रशांत कुमार' : 'Prashant Kumar'}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-gray-700">
                    {initialLang === 'hi'
                      ? 'संस्थापक एवं संचालक, अपना भिखारीघाट'
                      : 'Founder & Admin, Apna Bhikharighat'}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Meri Panchayat Interactive Tabs (Click karne par hi khulega) */}
        <VillageProfileTabs />

        <ComplaintSection workDone={data.workDone} />
        <LibrarySection books={data.books} />
        <GallerySection photos={data.gallery} />
        <SchemesSection schemes={data.schemes} settings={data.settings} />
        <VillageStatusSection items={data.status} />
        <HelplineSection />
        <TeamSection settings={data.settings} team={data.team} />

        {/* Real Bhikharighat Google Map Section */}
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
