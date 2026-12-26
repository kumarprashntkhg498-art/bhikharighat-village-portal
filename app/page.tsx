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

  const allProfiles = [
    {
      nameHi: 'प्रशांत कुमार',
      nameEn: 'Prashant Kumar',
      postHi: 'संस्थापक एवं संचालक, अपना भिखारीघाट पोर्टल',
      postEn: 'Founder & Admin, Apna Bhikharighat Portal',
      photo: '/admin.jpg',
    },
    {
      nameHi: 'श्री बिहारी सदा',
      nameEn: 'Shri Bihari Sada',
      postHi: 'ग्राम मुखिया, ग्राम पंचायत भिखारीघाट',
      postEn: 'Gram Mukhiya, GP Bhikharighat',
      photo: '/placeholder-user.jpg',
    },
    {
      nameHi: 'श्री आशुतोष कुमार',
      nameEn: 'Shri Ashutosh Kumar',
      postHi: 'ग्राम कचहरी सरपंच, भिखारीघाट',
      postEn: 'Gram Sarpanch, Bhikharighat',
      photo: '/placeholder-user.jpg',
    },
    {
      nameHi: 'श्रीमती ललिता देवी',
      nameEn: 'Smt. Lalita Devi',
      postHi: 'पंचायत समिति सदस्य, भिखारीघाट',
      postEn: 'Panchayat Samiti Member, Bhikharighat',
      photo: '/placeholder-user.jpg',
    },
    {
      nameHi: 'पंचायत सचिव',
      nameEn: 'Panchayat Sachiv',
      postHi: 'प्रशासनिक प्रभारी, ग्राम पंचायत भिखारीघाट',
      postEn: 'Administrative Officer, GP Bhikharighat',
      photo: '/placeholder-user.jpg',
    },
    {
      nameHi: 'पंचायत रोजगार सेवक (PRS)',
      nameEn: 'Panchayat Rozgar Sevak',
      postHi: 'मनरेगा कार्य प्रभारी, भिखारीघाट',
      postEn: 'MGNREGA In-Charge, Bhikharighat',
      photo: '/placeholder-user.jpg',
    },
    {
      nameHi: 'वार्ड सदस्य (वार्ड 01 – 12)',
      nameEn: 'Ward Members (Ward 01 – 12)',
      postHi: 'स्थानीय वार्ड प्रतिनिधि, भिखारीघाट',
      postEn: 'Local Ward Representatives, Bhikharighat',
      photo: '/placeholder-user.jpg',
    },
  ]

  const workRecords = [
    {
      year: '2025-26 / GPDP',
      code: 'Code: 53672352',
      schemeHi: '15वीं वित्त आयोग / पंचायत निधि',
      schemeEn: '15th Finance Commission',
      workHi: 'पानमा देवी के घर से उपेन्द्र साह के घर तक नाला एवं पेवर ब्लॉक निर्माण कार्य',
      workEn: 'Nala & Paver Block Work from Panma Devi House to Upendra Sah House',
      amount: '₹ 5,15,100',
      statusHi: 'पूर्ण (Geo-Tagged)',
      statusEn: 'Completed',
      photo: '/placeholder.jpg',
    },
    {
      year: '2024-25 / GPDP',
      code: 'वार्ड नं. 07',
      schemeHi: 'पंचायत विकास योजना (GPDP)',
      schemeEn: 'Gram Panchayat Development Plan',
      workHi: 'उच्च विद्यालय भिखारीघाट परिसर (वार्ड नं. 07) में खुला जिम (Open Gym) निर्माण',
      workEn: 'Construction of Open Gym at High School Bhikharighat, Ward No. 07',
      amount: '₹ 4,28,644',
      statusHi: 'पूर्ण (Geo-Tagged)',
      statusEn: 'Completed',
      photo: '/placeholder.jpg',
    },
    {
      year: '2022 – 2024',
      code: '15th FC / MGNREGA',
      schemeHi: '15वीं वित्त आयोग एवं मनरेगा',
      schemeEn: '15th Finance & MGNREGA',
      workHi: 'ग्राम भिखारीघाट के विभिन्न वार्डों में पीसीसी सड़क, नाली मरम्मत व मिट्टी भराई कार्य',
      workEn: 'PCC Road, Drain Repair & Earthwork across wards of Bhikharighat',
      amount: 'eGramSwaraj पर देखें',
      statusHi: 'सत्यापित',
      statusEn: 'Verified',
      photo: '/placeholder.jpg',
    },
    {
      year: '2018 – 2022',
      code: 'सात निश्चय / 14th FC',
      schemeHi: 'मुख्यमंत्री सात निश्चय व 14वीं वित्त',
      schemeEn: 'CM Saat Nischay & 14th Finance',
      workHi: 'हर घर नल-जल योजना, गली-नाली पक्कीकरण एवं सोलर लाइट अधिष्ठापन कार्य',
      workEn: 'Har Ghar Nal-Jal, Lane Paving & Solar Street Light Installation',
      amount: 'eGramSwaraj पर देखें',
      statusHi: 'पूर्ण',
      statusEn: 'Completed',
      photo: '/placeholder.jpg',
    },
    {
      year: '2014 – 2018',
      code: 'MGNREGA / BRGF',
      schemeHi: 'मनरेगा एवं ग्रामीण विकास योजना',
      schemeEn: 'MGNREGA & Rural Dev. Scheme',
      workHi: 'ग्रामीण संपर्क पथ, तालाब/पोखर जीर्णोद्धार, वृक्षारोपण एवं स्वच्छ भारत शौचालय निर्माण',
      workEn: 'Rural Link Roads, Pond Renovation, Plantation & SBM Toilets',
      amount: 'NREGA पोर्टल पर देखें',
      statusHi: 'पूर्ण',
      statusEn: 'Completed',
      photo: '/placeholder.jpg',
    },
  ]

  return (
    <LangProvider initialLang={initialLang}>
      {themeCss && <style dangerouslySetInnerHTML={{ __html: themeCss }} />}
      <SiteHeader logoUrl={logoUrl} />
      <main>
        <Hero notices={data.notices} />

        {/* Village Profile & 2014-2026 Works Section */}
        <section id="village-profile" className="border-b border-border bg-secondary/20 py-12">
          <div className="mx-auto max-w-6xl space-y-12 px-4">
            
            {/* Section Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'ग्राम पंचायत भिखारीघाट — LGD कोड: 96646' : 'Gram Panchayat Bhikharighat — LGD Code: 96646'}
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold text-foreground md:text-3xl">
                  {initialLang === 'hi' ? 'विलेज प्रोफाइल एवं विकास कार्य (2014–2026)' : 'Village Profile & Development Works (2014–2026)'}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {initialLang === 'hi'
                    ? 'प्रखंड: अलौली | जिला: खगड़िया (बिहार) | कुल वार्ड: 12 | पंचायत जनसंख्या: 10,150 (भिखारीघाट: 4,459)'
                    : 'Block: Alauli | District: Khagaria (Bihar) | Total Wards: 12 | Population: 10,150 (Bhikharighat: 4,459)'}
                </p>
              </div>
              <a
                href="https://egramswaraj.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
              >
                <span>{initialLang === 'hi' ? 'eGramSwaraj लाइव रिकॉर्ड देखें' : 'View Live eGramSwaraj Record'}</span>
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>

            {/* 2014 to 2026 Year-wise Government Funds & Works Table */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {initialLang === 'hi' ? 'वर्ष-वार सरकारी योजना एवं कार्यों का विवरण (2014 – 2026)' : 'Year-wise Government Schemes & Works (2014 – 2026)'}
                </h3>
                <div className="flex flex-wrap gap-3 text-xs font-semibold">
                  <a
                    href="https://egramswaraj.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    eGramSwaraj (2020–26) ↗
                  </a>
                  <a
                    href="https://nrega.nic.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    MGNREGA (2014–26) ↗
                  </a>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-secondary/50 text-foreground">
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'अवधि / कोड' : 'Period / Code'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'योजना / मद' : 'Scheme'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'क्या काम हुआ (विवरण)' : 'Work Description'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'राशि (₹)' : 'Amount (₹)'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'स्थिति' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {workRecords.map((item, idx) => (
                      <tr key={idx} className="hover:bg-secondary/20">
                        <td className="p-3">
                          <div className="font-semibold text-primary">{item.year}</div>
                          <div className="text-xs text-muted-foreground">{item.code}</div>
                        </td>
                        <td className="p-3 font-medium">
                          {initialLang === 'hi' ? item.schemeHi : item.schemeEn}
                        </td>
                        <td className="p-3">
                          {initialLang === 'hi' ? item.workHi : item.workEn}
                        </td>
                        <td className="p-3 font-bold text-foreground">{item.amount}</td>
                        <td className="p-3">
                          <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                            {initialLang === 'hi' ? item.statusHi : item.statusEn}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Work Photos Upload Grid */}
            <div>
              <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {initialLang === 'hi' ? 'पूर्ण कार्यों की जियो-टैग तस्वीरें (Photo Upload Section)' : 'Geo-Tagged Photos of Completed Works'}
                </h3>
                <span className="text-xs text-muted-foreground">
                  {initialLang === 'hi'
                    ? 'eGramSwaraj से डाउनलोड की गई फोटो को public फोल्डर में डालकर यहाँ लगाएं'
                    : 'Upload downloaded eGramSwaraj photos to public folder'}
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {workRecords.map((item, idx) => (
                  <div key={idx} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                    <div className="aspect-video w-full overflow-hidden bg-muted">
                      <img
                        src={item.photo}
                        alt={initialLang === 'hi' ? item.workHi : item.workEn}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between text-xs font-semibold text-primary">
                        <span>{item.year} ({item.code})</span>
                        <span>{item.amount}</span>
                      </div>
                      <h4 className="mt-1.5 font-heading text-sm font-bold text-foreground">
                        {initialLang === 'hi' ? item.workHi : item.workEn}
                      </h4>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {initialLang === 'hi' ? `योजना: ${item.schemeHi}` : `Scheme: ${item.schemeEn}`}
                      </p>
                    </div>
                  </div>
                ))}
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

        {/* Sabse Niche: Founder, Mukhiya, Sarpanch & All Officials (Photo + Caption) */}
        <section id="officials" className="border-t border-border bg-card py-12">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-8">
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {initialLang === 'hi' ? 'नेतृत्व एवं संचालन' : 'Leadership & Administration'}
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-foreground md:text-3xl">
                {initialLang === 'hi' ? 'पोर्टल संचालक एवं पंचायत प्रतिनिधि (फोटो व परिचय)' : 'Portal Founder & Panchayat Representatives'}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {initialLang === 'hi'
                  ? 'ग्राम पंचायत भिखारीघाट के निर्वाचित जनप्रतिनिधि, अधिकारी एवं पोर्टल संचालन टीम'
                  : 'Elected representatives, officials, and portal administration of GP Bhikharighat'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {allProfiles.map((person, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center rounded-xl border border-border bg-background p-4 text-center shadow-sm"
                >
                  <div className="h-52 w-44 overflow-hidden border border-border bg-white p-1.5 shadow-sm">
                    <img
                      src={person.photo}
                      alt={initialLang === 'hi' ? person.nameHi : person.nameEn}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-3">
                    <p className="font-heading text-base font-bold text-primary">
                      {initialLang === 'hi' ? person.nameHi : person.nameEn}
                    </p>
                    <p className="mt-1 text-xs font-medium leading-snug text-muted-foreground">
                      {initialLang === 'hi' ? person.postHi : person.postEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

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
