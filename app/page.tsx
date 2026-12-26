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

  // 1. Meri Panchayat -> Work Dashboard (16 Categories, Total 28 Works)
  const workCategories = [
    { nameHi: 'अमृत सरोवर', nameEn: 'Amrit Sarovar', count: 1 },
    { nameHi: 'संपर्क पथ (Approach Road)', nameEn: 'Approach Road', count: 1 },
    { nameHi: 'चारदीवारी (Boundary Wall)', nameEn: 'Boundary Wall / Shed', count: 1 },
    { nameHi: 'सोख्ता गड्ढा (Soak Pit)', nameEn: 'Community Soak Pit', count: 2 },
    { nameHi: 'चेक डैम निर्माण', nameEn: 'Construction of Check Dam', count: 1 },
    { nameHi: 'नाली निर्माण (Drainage)', nameEn: 'Drainage', count: 5 },
    { nameHi: 'ड्रेनेज चैनल', nameEn: 'Drainage Channel', count: 2 },
    { nameHi: 'कचरा प्रबंधन (MRF)', nameEn: 'Material Recovery Facility', count: 2 },
    { nameHi: 'प्लास्टिक कचरा प्रबंधन', nameEn: 'Plastic Waste Management', count: 1 },
    { nameHi: 'वर्षा जल संचयन', nameEn: 'Rain Water Harvesting', count: 1 },
    { nameHi: 'पीसीसी सड़क (Road CC)', nameEn: 'Road CC', count: 4 },
    { nameHi: 'स्टेडियम / खेल क्लब', nameEn: 'Stadium / Sports Club', count: 1 },
    { nameHi: 'स्ट्रीट लाइट', nameEn: 'Street Light', count: 3 },
    { nameHi: 'शौचालय (Toilet)', nameEn: 'Toilet', count: 1 },
    { nameHi: 'कचरा संग्रहण', nameEn: 'Waste Collection', count: 1 },
    { nameHi: 'कुआँ (Well)', nameEn: 'Well', count: 1 },
  ]

  // 2. Meri Panchayat -> Recent Work Activities (2025-2026)
  const recentWorks = [
    {
      sno: 1,
      nameHi: 'सड़क निर्माण कार्य (Construction of Roads)',
      nameEn: 'Construction Of Roads',
      year: '2025-2026',
      statusHi: 'कार्य सृजित (Creation of work)',
      statusEn: 'Creation of work',
      scheme: 'XV Finance Commission',
      cost: '₹ 9,60,400',
    },
    {
      sno: 2,
      nameHi: 'ड्रेनेज चैनल निर्माण (Creation of Drainage Channel)',
      nameEn: 'Creation Of Drainage Channel For',
      year: '2025-2026',
      statusHi: 'पूर्ण (Completion of work)',
      statusEn: 'Completion of work',
      scheme: 'XV Finance Commission',
      cost: '₹ 5,94,300',
    },
    {
      sno: 3,
      nameHi: 'अमृत सरोवर / तालाब निर्माण कार्य',
      nameEn: 'Amrit Sarovar / Pond / Farm Pond',
      year: '2025-2026',
      statusHi: 'पूर्ण (Completion of work)',
      statusEn: 'Completion of work',
      scheme: 'XV Finance Commission',
      cost: '₹ 14,85,000',
    },
    {
      sno: 4,
      nameHi: 'पीसीसी सड़क निर्माण कार्य (Construction of Roads)',
      nameEn: 'Construction Of Roads',
      year: '2025-2026',
      statusHi: 'पूर्ण (Completion of work)',
      statusEn: 'Completion of work',
      scheme: 'XV Finance Commission',
      cost: '₹ 10,59,100',
    },
    {
      sno: 5,
      nameHi: 'सोलर स्ट्रीट लाइट स्थापना (Solar Street Lighting)',
      nameEn: 'Solar Street Lighting Installation',
      year: '2025-2026',
      statusHi: 'पूर्ण (Completion of work)',
      statusEn: 'Completion of work',
      scheme: 'XV Finance Commission',
      cost: '₹ 80,000',
    },
  ]

  // 3. Meri Panchayat -> Held-up / Incomplete Works (2022-2023)
  const heldUpWorks = [
    {
      sno: 1,
      nameHi: 'समूह परिवारों के लिए कार्य (For Group Of Households)',
      nameEn: 'For Group Of Households',
      year: '2022-2023',
      type: 'New/Fresh',
      registeredOn: '2022-03-23',
      scheme: 'XV Finance Commission',
    },
    {
      sno: 2,
      nameHi: 'निर्माण कार्य (Irman Ka Karya)',
      nameEn: 'Irman Ka Karya',
      year: '2022-2023',
      type: 'New/Fresh',
      registeredOn: '2022-03-17',
      scheme: 'XV Finance Commission',
    },
    {
      sno: 3,
      nameHi: 'छठ घाट हेतु सीढ़ी का निर्माण कार्य',
      nameEn: 'Chhat Ghat Hetu Shidhi Ka Nirman Karya',
      year: '2022-2023',
      type: 'New/Fresh',
      registeredOn: '2022-03-19',
      scheme: 'XV Finance Commission',
    },
  ]

  // 4. Meri Panchayat -> Funds Summary (2019-20 to 2025-26)
  const fundLedger = [
    { year: '2025-2026', opening: '₹ 0', receipt: '₹ 62,52,600', expenditure: '₹ 33,31,094', closing: '₹ 48,45,888' },
    { year: '2024-2025', opening: '₹ 0', receipt: '₹ 62,52,600', expenditure: '₹ 15,86,898', closing: '₹ 29,91,018' },
    { year: '2023-2024', opening: '₹ 0', receipt: '₹ 62,52,624', expenditure: '₹ 35,23,926', closing: '₹ 12,65,960' },
    { year: '2022-2023', opening: '₹ 0', receipt: '₹ 62,52,500', expenditure: '₹ 30,71,675', closing: '₹ 31,16,376' },
    { year: '2021-2022', opening: '₹ 0', receipt: '₹ 74,04,540', expenditure: '₹ 44,01,742', closing: '₹ 11,16,104' },
    { year: '2020-2021', opening: '₹ 0', receipt: '₹ 80,99,333', expenditure: '₹ 0', closing: '₹ 0' },
    { year: '2019-2020', opening: '₹ 0', receipt: '₹ 62,52,507', expenditure: '₹ 0', closing: '₹ 0' },
  ]

  // 5. Meri Panchayat -> Development Plans (2014-15 to 2025-26)
  const developmentPlans = [
    { year: '2025-2026', amount: '₹ 63,82,718', type: 'Main Plan', tied: '₹ 15,86,898', untied: '₹ 5,32,328', works: 4 },
    { year: '2024-2025', amount: '₹ 9,37,875', type: 'Supplementary Plan', tied: '₹ 35,23,926', untied: '₹ 5,99,495', works: 13 },
    { year: '2023-2024', amount: '₹ 62,52,624', type: 'Main Plan', tied: '₹ 35,23,926', untied: '₹ 14,10,618', works: 130 },
    { year: '2022-2023', amount: '₹ 23,51,200', type: 'Supplementary Plan', tied: '₹ 30,71,675', untied: '₹ 5,79,658', works: 8 },
    { year: '2022-2023', amount: '₹ 10,45,700', type: 'Main Plan', tied: '₹ 30,71,675', untied: '₹ 0', works: 3 },
    { year: '2021-2022', amount: '₹ 68,50,000', type: 'Supplementary Plan', tied: '₹ 44,01,742', untied: '₹ 12,31,768', works: 6 },
    { year: '2021-2022', amount: '₹ 27,50,000', type: 'Main Plan', tied: '₹ 44,01,742', untied: '₹ 13,65,302', works: 3 },
    { year: '2020-2021', amount: '₹ 64,00,100', type: 'Supplementary Plan', tied: '₹ 44,01,742', untied: '₹ 0', works: 14 },
    { year: '2020-2021', amount: '₹ 2,80,000', type: 'Main Plan', tied: '₹ 0', untied: '₹ 2,16,000', works: 2 },
    { year: '2019-2020', amount: '₹ 6,46,503', type: 'Supplementary Plan', tied: '₹ 0', untied: '₹ 0', works: 5 },
    { year: '2019-2020', amount: '₹ 9,00,000', type: 'Main Plan', tied: '₹ 0', untied: '₹ 4,87,333', works: 2 },
    { year: '2015-2016', amount: '₹ 93,02,640', type: 'Main Plan', tied: '₹ 0', untied: '₹ 0', works: 27 },
    { year: '2014-2015', amount: '₹ 64,00,000', type: 'Main Plan', tied: '₹ 0', untied: '₹ 0', works: 10 },
  ]

  // 6. Work Photo Slots (Bas public folder mein photo upload karke yahan file name badal dein)
  const workPhotoSlots = [
    {
      id: 1,
      photo: '/placeholder.jpg', // <-- Yahan '/work-1.jpg' likhein
      year: '2025-2026',
      cost: '₹ 9,60,400',
      titleHi: 'सड़क निर्माण कार्य (Construction of Roads)',
      titleEn: 'Construction Of Roads',
      scheme: 'XV Finance Commission',
    },
    {
      id: 2,
      photo: '/placeholder.jpg', // <-- Yahan '/work-2.jpg' likhein
      year: '2025-2026',
      cost: '₹ 5,94,300',
      titleHi: 'ड्रेनेज चैनल निर्माण (Drainage Channel)',
      titleEn: 'Creation Of Drainage Channel',
      scheme: 'XV Finance Commission',
    },
    {
      id: 3,
      photo: '/placeholder.jpg', // <-- Yahan '/work-3.jpg' likhein
      year: '2025-2026',
      cost: '₹ 14,85,000',
      titleHi: 'अमृत सरोवर / तालाब निर्माण कार्य',
      titleEn: 'Amrit Sarovar / Pond / Farm Pond',
      scheme: 'XV Finance Commission',
    },
    {
      id: 4,
      photo: '/placeholder.jpg', // <-- Yahan '/work-4.jpg' likhein
      year: '2025-2026',
      cost: '₹ 10,59,100',
      titleHi: 'पीसीसी सड़क निर्माण कार्य (Road CC)',
      titleEn: 'Construction Of Roads',
      scheme: 'XV Finance Commission',
    },
    {
      id: 5,
      photo: '/placeholder.jpg', // <-- Yahan '/work-5.jpg' likhein
      year: '2025-2026',
      cost: '₹ 80,000',
      titleHi: 'सोलर स्ट्रीट लाइट स्थापना',
      titleEn: 'Solar Street Lighting Installation',
      scheme: 'XV Finance Commission',
    },
    {
      id: 6,
      photo: '/placeholder.jpg', // <-- Yahan '/work-6.jpg' likhein
      year: 'GPDP / Ward 07',
      cost: '₹ 4,28,644',
      titleHi: 'उच्च विद्यालय भिखारीघाट में खुला जिम (Open Gym)',
      titleEn: 'Open Gym at High School Bhikharighat',
      scheme: 'eGramSwaraj Geo-Tagged',
    },
    {
      id: 7,
      photo: '/placeholder.jpg', // <-- Yahan '/work-7.jpg' likhein
      year: 'Code: 53672352',
      cost: '₹ 5,15,100',
      titleHi: 'नाला एवं पेवर ब्लॉक निर्माण कार्य',
      titleEn: 'Nala & Paver Block Construction',
      scheme: 'eGramSwaraj Geo-Tagged',
    },
    {
      id: 8,
      photo: '/placeholder.jpg', // <-- Yahan '/work-8.jpg' likhein
      year: '2022-2023',
      cost: 'XV Finance',
      titleHi: 'छठ घाट हेतु सीढ़ी का निर्माण कार्य',
      titleEn: 'Chhat Ghat Hetu Shidhi Ka Nirman Karya',
      scheme: 'XV Finance Commission',
    },
  ]

  // 7. eGramSwaraj -> Panchayat Representatives & Elected Ward Members (Text Only)
  const electedMembers = [
    { sno: 1, postHi: 'ग्राम मुखिया', postEn: 'Gram Mukhiya', nameHi: 'श्री बिहारी सदा', nameEn: 'SHRI BIHARI SADA', gender: 'Male', qual: '—' },
    { sno: 2, postHi: 'ग्राम कचहरी सरपंच', postEn: 'Gram Sarpanch', nameHi: 'श्री आशुतोष कुमार', nameEn: 'SHRI ASHUTOSH KUMAR', gender: 'Male', qual: '—' },
    { sno: 3, postHi: 'पंचायत समिति सदस्य', postEn: 'Panchayat Samiti Member', nameHi: 'श्रीमती ललिता देवी', nameEn: 'SMT. LALITA DEVI', gender: 'Female', qual: '—' },
    { sno: 4, postHi: 'वार्ड सदस्य — वार्ड नं. 01', postEn: 'Ward Member — Ward No 1', nameHi: 'अनीता देवी', nameEn: 'ANITA DEVI', gender: 'Female', qual: 'Illiterate' },
    { sno: 5, postHi: 'वार्ड सदस्य — वार्ड नं. 02', postEn: 'Ward Member — Ward No 2', nameHi: 'प्रमिला देवी', nameEn: 'PRAMILA DEVI', gender: 'Female', qual: 'Illiterate' },
    { sno: 6, postHi: 'वार्ड सदस्य — वार्ड नं. 03', postEn: 'Ward Member — Ward No 3', nameHi: 'राजा राम सदा', nameEn: 'RAJA RAM SADA', gender: 'Male', qual: 'Illiterate' },
    { sno: 7, postHi: 'वार्ड सदस्य — वार्ड नं. 04', postEn: 'Ward Member — Ward No 4', nameHi: 'सोनी देवी', nameEn: 'SONI DEVI', gender: 'Female', qual: 'Illiterate' },
    { sno: 8, postHi: 'वार्ड सदस्य — वार्ड नं. 05', postEn: 'Ward Member — Ward No 5', nameHi: 'संदीप कुमार', nameEn: 'SANDEEP KUMAR', gender: 'Male', qual: 'Illiterate' },
    { sno: 9, postHi: 'वार्ड सदस्य — वार्ड नं. 06', postEn: 'Ward Member — Ward No 6', nameHi: 'रेखा देवी', nameEn: 'REKHA DEVI', gender: 'Female', qual: 'Illiterate' },
    { sno: 10, postHi: 'वार्ड सदस्य — वार्ड नं. 07', postEn: 'Ward Member — Ward No 7', nameHi: 'लयुति कुमारी', nameEn: 'LAYUTI KUMARI', gender: 'Female', qual: 'Illiterate' },
    { sno: 11, postHi: 'वार्ड सदस्य — वार्ड नं. 08', postEn: 'Ward Member — Ward No 8', nameHi: 'छाया देवी', nameEn: 'CHHAYA DEVI', gender: 'Female', qual: 'Illiterate' },
    { sno: 12, postHi: 'वार्ड सदस्य — वार्ड नं. 09', postEn: 'Ward Member — Ward No 9', nameHi: 'धर्मेंद्र कुमार', nameEn: 'DHARMENDRA KUMAR', gender: 'Male', qual: 'Illiterate' },
    { sno: 13, postHi: 'वार्ड सदस्य — वार्ड नं. 10', postEn: 'Ward Member — Ward No 10', nameHi: 'यशोदा देवी', nameEn: 'YASHODA DEVI', gender: 'Female', qual: 'Primary' },
    { sno: 14, postHi: 'वार्ड सदस्य — वार्ड नं. 11', postEn: 'Ward Member — Ward No 11', nameHi: 'चुनीलाल पासवान', nameEn: 'CHUNILAL PASWAN', gender: 'Male', qual: 'Below Primary' },
    { sno: 15, postHi: 'वार्ड सदस्य — वार्ड नं. 12', postEn: 'Ward Member — Ward No 12', nameHi: 'कारी देवी', nameEn: 'KARI DEVI', gender: 'Male', qual: 'Below Primary' },
  ]

  return (
    <LangProvider initialLang={initialLang}>
      {themeCss && <style dangerouslySetInnerHTML={{ __html: themeCss }} />}
      <SiteHeader logoUrl={logoUrl} />
      <main>
        <Hero notices={data.notices} />

        {/* Meri Panchayat Complete Replica Section (2014 - 2026) */}
        <section id="village-profile" className="border-b border-border bg-secondary/20 py-12">
          <div className="mx-auto max-w-6xl space-y-10 px-4">
            
            {/* Meri Panchayat Header Banner */}
            <div className="flex flex-col justify-between gap-4 rounded-xl bg-[#003366] p-6 text-white shadow-md sm:flex-row sm:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                  <span>{initialLang === 'hi' ? 'मेरी पंचायत — आधिकारिक डेटा' : 'Meri Panchayat — Official Data'}</span>
                  <span>•</span>
                  <span>GP: 96646</span>
                </div>
                <h2 className="mt-2 font-heading text-2xl font-bold md:text-3xl">
                  {initialLang === 'hi' ? 'भिखारीघाट — ग्राम पंचायत प्रोफाइल एवं विकास कार्य' : 'Bhikharighat — Gram Panchayat Profile & Works'}
                </h2>
                <p className="mt-1 text-xs text-white/85 sm:text-sm">
                  {initialLang === 'hi'
                    ? 'BP: अलौली (2366) | ZP: खगड़िया (189) | State: बिहार | कुल वार्ड: 12'
                    : 'BP: Alauli (2366) | ZP: Khagaria (189) | State: Bihar | Total Wards: 12'}
                </p>
              </div>
              <a
                href="https://meripanchayat.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#003366] shadow-sm transition-opacity hover:opacity-90"
              >
                <span>{initialLang === 'hi' ? 'Meri Panchayat पोर्टल खोलें' : 'Open Meri Panchayat Portal'}</span>
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>

            {/* 1. Work Dashboard (Category-wise Overview) */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {initialLang === 'hi' ? 'कार्य डैशबोर्ड (Work Dashboard)' : 'Work Dashboard'}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {initialLang === 'hi'
                      ? 'कार्यों का श्रेणीवार विवरण (Overview of works, asset categories, and active counts)'
                      : 'Overview of works, asset categories, and active counts'}
                  </p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  {initialLang === 'hi' ? 'कुल कार्य: 28 (16 श्रेणियाँ)' : 'Total Works: 28 (16 Categories)'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {workCategories.map((cat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border border-border bg-background p-3 shadow-xs transition-colors hover:border-primary/50"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="text-xs font-medium text-muted-foreground">{idx + 1}</p>
                      <p className="truncate text-xs font-bold text-foreground sm:text-sm">
                        {initialLang === 'hi' ? cat.nameHi : cat.nameEn}
                      </p>
                    </div>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-heading text-sm font-extrabold text-primary">
                      {cat.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Recent Work Activities (2025-2026) */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {initialLang === 'hi' ? 'हाल के विकास कार्य (Recent Work Activities — 2025-2026)' : 'Recent Work Activities (2025-2026)'}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {initialLang === 'hi'
                      ? 'हाल की कार्य गतिविधियाँ, योजना एवं वित्तीय विवरण'
                      : 'Recent work activities, project status, schemes, and financial details'}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                  Total: 5
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-zinc-800 text-white">
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'क्र.सं.' : 'S.No.'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'कार्य का नाम (Name)' : 'Name'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'वर्ष (Year)' : 'Year'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'स्थिति (Status)' : 'Status'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'योजना (Scheme)' : 'Scheme'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'अनुमानित लागत' : 'Estimated Cost'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {recentWorks.map((work) => (
                      <tr key={work.sno} className="hover:bg-secondary/30">
                        <td className="p-3 font-medium text-muted-foreground">{work.sno}</td>
                        <td className="p-3 font-bold text-foreground">
                          {initialLang === 'hi' ? work.nameHi : work.nameEn}
                        </td>
                        <td className="p-3 font-semibold text-primary">{work.year}</td>
                        <td className="p-3">
                          <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                            {initialLang === 'hi' ? work.statusHi : work.statusEn}
                          </span>
                        </td>
                        <td className="p-3 font-medium text-primary">{work.scheme}</td>
                        <td className="p-3 font-bold text-foreground">{work.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. Work Photo Slots (8 Ready Cards to Add Photos) */}
            <div>
              <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {initialLang === 'hi' ? 'विकास कार्यों की तस्वीरें (Work Photo Gallery)' : 'Photos of Development Works'}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {initialLang === 'hi'
                      ? 'प्रत्येक कार्य की जियो-टैग एवं जमीनी तस्वीर (GitHub के public फोल्डर में फोटो डालकर यहाँ बदलें)'
                      : 'Geo-tagged & site photos of each work (Upload photos in public folder to update)'}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  {initialLang === 'hi' ? 'कुल फोटो स्लॉट: 8' : 'Total Photo Slots: 8'}
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {workPhotoSlots.map((slot) => (
                  <div key={slot.id} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                    <div className="relative aspect-video w-full overflow-hidden bg-muted">
                      <img
                        src={slot.photo}
                        alt={initialLang === 'hi' ? slot.titleHi : slot.titleEn}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-2 top-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white">
                        Slot #{slot.id}
                      </span>
                    </div>
                    <div className="p-3.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-primary">
                        <span>{slot.year}</span>
                        <span>{slot.cost}</span>
                      </div>
                      <h4 className="mt-1.5 font-heading text-sm font-bold leading-snug text-foreground">
                        {initialLang === 'hi' ? slot.titleHi : slot.titleEn}
                      </h4>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {slot.scheme}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Held-up / Incomplete Works (2022-2023) */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4">
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {initialLang === 'hi' ? 'अधूरे / रुके हुए कार्य (Held-up / Incomplete Works)' : 'Held-up / Incomplete Works'}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {initialLang === 'hi'
                    ? 'रुके हुए या अधूरे कार्यों का विवरण (Overview of held-up or incomplete activities)'
                    : 'Overview of held-up or incomplete activities, tracking status, and financial allocations'}
                </p>
              </div>

              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-zinc-800 text-white">
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'क्र.सं.' : 'S.No.'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'कार्य का नाम (Name)' : 'Name'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'वर्ष (Year)' : 'Year'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'गतिविधि प्रकार' : 'Activity Type'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'पंजीकरण तिथि' : 'Registered On'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'योजना (Scheme)' : 'Scheme'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {heldUpWorks.map((item) => (
                      <tr key={item.sno} className="hover:bg-secondary/30">
                        <td className="p-3 font-medium text-muted-foreground">{item.sno}</td>
                        <td className="p-3 font-bold text-foreground">
                          {initialLang === 'hi' ? item.nameHi : item.nameEn}
                        </td>
                        <td className="p-3 font-semibold text-primary">{item.year}</td>
                        <td className="p-3">
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                            {item.type}
                          </span>
                        </td>
                        <td className="p-3 text-muted-foreground">{item.registeredOn}</td>
                        <td className="p-3 font-medium text-primary">{item.scheme}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5. Funds Summary (2019-20 to 2025-26) */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4">
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {initialLang === 'hi' ? 'पंचायत निधि विवरण (Funds Summary: 2019-20 से 2025-26)' : 'Funds Summary (2019-20 to 2025-26)'}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {initialLang === 'hi'
                    ? 'प्रारंभिक शेष, प्राप्त राशि (Receipt), खर्च (Expenditure) एवं शेष राशि (Closing Balance)'
                    : 'Year-wise Opening Balance, Receipt, Expenditure, and Closing Balance'}
                </p>
              </div>

              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#003366] text-white">
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'वित्तीय वर्ष (Year)' : 'Financial Year'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'प्रारंभिक शेष (Opening)' : 'Opening Balance'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'प्राप्त राशि (Receipt)' : 'Receipt'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'खर्च राशि (Expenditure)' : 'Expenditure'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'शेष राशि (Closing)' : 'Closing Balance'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {fundLedger.map((row, idx) => (
                      <tr key={idx} className="hover:bg-secondary/30">
                        <td className="p-3 font-bold text-primary">{row.year}</td>
                        <td className="p-3 text-muted-foreground">{row.opening}</td>
                        <td className="p-3 font-bold text-foreground">{row.receipt}</td>
                        <td className="p-3 font-semibold text-amber-700">{row.expenditure}</td>
                        <td className="p-3 font-bold text-green-700">{row.closing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 6. Panchayat Development Plans (2014-15 to 2025-26) */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {initialLang === 'hi' ? 'पंचायत विकास योजना (Development Plans: 2014-15 से 2025-26)' : 'Panchayat Development Plans (2014-15 to 2025-26)'}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {initialLang === 'hi'
                      ? 'प्रत्येक वित्तीय वर्ष की मुख्य व पूरक योजना (Main & Supplementary Plan), आवंटित बजट एवं कुल कार्यों की संख्या'
                      : 'Year-wise Main & Supplementary Plans, Tied/Untied funds, and Total Works count'}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  {initialLang === 'hi' ? 'कुल योजना कार्य: 227' : 'Total Planned Works: 227'}
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-zinc-800 text-white">
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'वित्तीय वर्ष' : 'Financial Year'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'योजना बजट (Plan Amount)' : 'Plan Amount'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'योजना प्रकार' : 'Plan Type'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'टाइड निधि (Tied)' : 'Tied Fund'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'अनटाइड निधि (Untied)' : 'Untied Fund'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'कुल कार्य (Works)' : 'Total Works'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {developmentPlans.map((plan, idx) => (
                      <tr key={idx} className="hover:bg-secondary/30">
                        <td className="p-3 font-bold text-primary">{plan.year}</td>
                        <td className="p-3 font-bold text-foreground">{plan.amount}</td>
                        <td className="p-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              plan.type === 'Main Plan'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-purple-100 text-purple-800'
                            }`}
                          >
                            {plan.type}
                          </span>
                        </td>
                        <td className="p-3 text-muted-foreground">{plan.tied}</td>
                        <td className="p-3 text-muted-foreground">{plan.untied}</td>
                        <td className="p-3 font-extrabold text-primary">{plan.works}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 7. Panchayat Audit Report (15FC: 2021-2022) */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="mb-3 font-heading text-lg font-bold text-foreground">
                {initialLang === 'hi' ? 'पंचायत ऑडिट विवरण (Panchayat Audit)' : 'Panchayat Audit Summary'}
              </h3>
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="rounded-lg border border-border bg-background p-3">
                  <p className="text-xs text-muted-foreground">{initialLang === 'hi' ? 'योजना (Scheme)' : 'Scheme'}</p>
                  <p className="mt-1 font-bold text-primary">15FC (15th Finance)</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-3">
                  <p className="text-xs text-muted-foreground">{initialLang === 'hi' ? 'ऑडिट अवधि' : 'Period Under Audit'}</p>
                  <p className="mt-1 font-bold text-foreground">2021 – 2022</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-3">
                  <p className="text-xs text-muted-foreground">{initialLang === 'hi' ? 'प्रारंभ तिथि (Start Date)' : 'Start Date'}</p>
                  <p className="mt-1 font-bold text-foreground">23/04/2023</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-3">
                  <p className="text-xs text-muted-foreground">{initialLang === 'hi' ? 'समाप्ति तिथि (End Date)' : 'End Date'}</p>
                  <p className="mt-1 font-bold text-foreground">23/04/2023</p>
                </div>
              </div>
            </div>

            {/* 8. Official Elected Members List (Text Only - No Photos) */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4">
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {initialLang === 'hi' ? 'पंचायत प्रतिनिधि एवं निर्वाचित वार्ड सदस्य सूची (वार्ड 01 – 12)' : 'Panchayat Representatives & Elected Ward Members (Ward 01 – 12)'}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {initialLang === 'hi'
                    ? 'स्रोत: eGramSwaraj Panchayat Profile Report (ग्राम पंचायत भिखारीघाट)'
                    : 'Source: eGramSwaraj Panchayat Profile Report (GP Bhikharighat)'}
                </p>
              </div>

              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-zinc-800 text-white">
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'क्र.सं.' : 'S.No.'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'पद / वार्ड संख्या' : 'Post / Ward No.'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'सदस्य का पूरा नाम' : 'Member Full Name'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'लिंग (Gender)' : 'Gender'}</th>
                      <th className="p-3 font-semibold">{initialLang === 'hi' ? 'शैक्षणिक योग्यता' : 'Qualification'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {electedMembers.map((member) => (
                      <tr key={member.sno} className="hover:bg-secondary/30">
                        <td className="p-3 font-medium text-muted-foreground">{member.sno}</td>
                        <td className="p-3 font-semibold text-primary">
                          {initialLang === 'hi' ? member.postHi : member.postEn}
                        </td>
                        <td className="p-3 font-bold text-foreground">
                          {initialLang === 'hi' ? `${member.nameHi} (${member.nameEn})` : member.nameEn}
                        </td>
                        <td className="p-3 text-muted-foreground">{member.gender}</td>
                        <td className="p-3 text-muted-foreground">{member.qual}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
