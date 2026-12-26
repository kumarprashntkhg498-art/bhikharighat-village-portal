import { cookies } from 'next/headers'
import { MapPin, ExternalLink, Upload, FileText } from 'lucide-react'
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

  // Filter out category 99 (Pratinidhi) from regular government schemes
  const regularSchemes = data.schemes.filter((s: any) => Number(s.category) !== 99)
  // Filter out class 9 (Village PDFs) from Student E-Library
  const studentBooks = data.books.filter((b: any) => Number(b.class_num) !== 9)
  const villagePdfs = data.books.filter((b: any) => Number(b.class_num) === 9)

  // Separate Mukhiya, Sarpanch & Pratinidhi (category === 99) — Completely separate from Team!
  const adminLeaders = data.schemes
    .filter((s: any) => Number(s.category) === 99)
    .map((l: any) => ({
      nameHi: String(l.name_hi ?? ''),
      nameEn: String(l.name_en ?? ''),
      postHi: String(l.desc_hi ?? ''),
      postEn: String(l.desc_en ?? ''),
      photo: String(l.apply_url || '/placeholder-user.jpg'),
    }))

  const defaultLeaders = [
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
  ]

  const bottomLeaders = adminLeaders.length > 0 ? adminLeaders : defaultLeaders

  const workCategories = [
    { nameHi: 'अमृत सरोवर', nameEn: 'Amrit Sarovar', count: 1 },
    { nameHi: 'संपर्क पथ (Approach Road)', nameEn: 'Approach Road', count: 1 },
    { nameHi: 'चारदीवारी (Boundary Wall)', nameEn: 'Boundary Wall / Shed', count: 1 },
    { nameHi: 'सोख्ता गड्ढा (Soak Pit)', nameEn: 'Community Soak Pit', count: 2 },
    { nameHi: 'चेक डैम निर्माण', nameEn: 'Check Dam', count: 1 },
    { nameHi: 'नाली निर्माण (Drainage)', nameEn: 'Drainage', count: 5 },
    { nameHi: 'ड्रेनेज चैनल', nameEn: 'Drainage Channel', count: 2 },
    { nameHi: 'कचरा प्रबंधन (MRF)', nameEn: 'Material Recovery Facility', count: 2 },
    { nameHi: 'प्लास्टिक कचरा प्रबंधन', nameEn: 'Plastic Waste Mgmt', count: 1 },
    { nameHi: 'वर्षा जल संचयन', nameEn: 'Rain Water Harvesting', count: 1 },
    { nameHi: 'पीसीसी सड़क (Road CC)', nameEn: 'Road CC', count: 4 },
    { nameHi: 'स्टेडियम / खेल क्लब', nameEn: 'Stadium / Sports Club', count: 1 },
    { nameHi: 'स्ट्रीट लाइट', nameEn: 'Street Light', count: 3 },
    { nameHi: 'शौचालय (Toilet)', nameEn: 'Toilet', count: 1 },
    { nameHi: 'कचरा संग्रहण', nameEn: 'Waste Collection', count: 1 },
    { nameHi: 'कुआँ (Well)', nameEn: 'Well', count: 1 },
  ]

  const recentWorks = [
    { sno: 1, nameHi: 'सड़क निर्माण कार्य (Construction of Roads)', nameEn: 'Construction Of Roads', year: '2025-2026', statusHi: 'कार्य सृजित', statusEn: 'Creation of work', scheme: 'XV Finance Commission', cost: '₹ 9,60,400' },
    { sno: 2, nameHi: 'ड्रेनेज चैनल निर्माण (Drainage Channel)', nameEn: 'Creation Of Drainage Channel For', year: '2025-2026', statusHi: 'पूर्ण', statusEn: 'Completion of work', scheme: 'XV Finance Commission', cost: '₹ 5,94,300' },
    { sno: 3, nameHi: 'अमृत सरोवर / तालाब निर्माण कार्य', nameEn: 'Amrit Sarovar / Pond / Farm Pond', year: '2025-2026', statusHi: 'पूर्ण', statusEn: 'Completion of work', scheme: 'XV Finance Commission', cost: '₹ 14,85,000' },
    { sno: 4, nameHi: 'पीसीसी सड़क निर्माण कार्य (Road CC)', nameEn: 'Construction Of Roads', year: '2025-2026', statusHi: 'पूर्ण', statusEn: 'Completion of work', scheme: 'XV Finance Commission', cost: '₹ 10,59,100' },
    { sno: 5, nameHi: 'सोलर स्ट्रीट लाइट स्थापना', nameEn: 'Solar Street Lighting Installation', year: '2025-2026', statusHi: 'पूर्ण', statusEn: 'Completion of work', scheme: 'XV Finance Commission', cost: '₹ 80,000' },
  ]

  // Admin Panel (Work Done) se upload hui photos
  const adminWorkPhotos = (data.workDone as Array<Record<string, unknown>>)
    .filter((w) => w.after_url || w.before_url)
    .map((w, index) => ({
      id: `admin-${index + 1}`,
      photo: String(w.after_url || w.before_url || '/placeholder.jpg'),
      year: 'Admin Uploaded',
      cost: 'Verified',
      titleHi: String(w.title_hi ?? 'विकास कार्य'),
      titleEn: String(w.title_en ?? 'Development Work'),
    }))

  const defaultWorkPhotoSlots = [
    { id: '1', photo: '/placeholder.jpg', year: '2025-2026', cost: '₹ 9,60,400', titleHi: 'सड़क निर्माण कार्य', titleEn: 'Construction Of Roads' },
    { id: '2', photo: '/placeholder.jpg', year: '2025-2026', cost: '₹ 5,94,300', titleHi: 'ड्रेनेज चैनल निर्माण', titleEn: 'Drainage Channel' },
    { id: '3', photo: '/placeholder.jpg', year: '2025-2026', cost: '₹ 14,85,000', titleHi: 'अमृत सरोवर / तालाब निर्माण', titleEn: 'Amrit Sarovar / Pond' },
    { id: '4', photo: '/placeholder.jpg', year: '2025-2026', cost: '₹ 10,59,100', titleHi: 'पीसीसी सड़क निर्माण (Road CC)', titleEn: 'Road CC Construction' },
    { id: '5', photo: '/placeholder.jpg', year: '2025-2026', cost: '₹ 80,000', titleHi: 'सोलर स्ट्रीट लाइट स्थापना', titleEn: 'Solar Street Lights' },
    { id: '6', photo: '/placeholder.jpg', year: 'GPDP / Ward 07', cost: '₹ 4,28,644', titleHi: 'उच्च विद्यालय में खुला जिम (Open Gym)', titleEn: 'Open Gym High School' },
    { id: '7', photo: '/placeholder.jpg', year: 'Code: 53672352', cost: '₹ 5,15,100', titleHi: 'नाला एवं पेवर ब्लॉक कार्य', titleEn: 'Nala & Paver Block' },
    { id: '8', photo: '/placeholder.jpg', year: '2022-2023', cost: 'XV Finance', titleHi: 'छठ घाट हेतु सीढ़ी निर्माण', titleEn: 'Chhat Ghat Stairs' },
  ]

  const combinedWorkPhotos = [...adminWorkPhotos, ...defaultWorkPhotoSlots]

  const heldUpWorks = [
    { sno: 1, nameHi: 'समूह परिवारों के लिए कार्य (For Group Of Households)', nameEn: 'For Group Of Households', year: '2022-2023', registeredOn: '2022-03-23', scheme: 'XV Finance Commission' },
    { sno: 2, nameHi: 'निर्माण कार्य (Irman Ka Karya)', nameEn: 'Irman Ka Karya', year: '2022-2023', registeredOn: '2022-03-17', scheme: 'XV Finance Commission' },
    { sno: 3, nameHi: 'छठ घाट हेतु सीढ़ी का निर्माण कार्य', nameEn: 'Chhat Ghat Hetu Shidhi Ka Nirman Karya', year: '2022-2023', registeredOn: '2022-03-19', scheme: 'XV Finance Commission' },
  ]

  const fundLedger = [
    { year: '2025-2026', receipt: '₹ 62,52,600', expenditure: '₹ 33,31,094', closing: '₹ 48,45,888' },
    { year: '2024-2025', receipt: '₹ 62,52,600', expenditure: '₹ 15,86,898', closing: '₹ 29,91,018' },
    { year: '2023-2024', receipt: '₹ 62,52,624', expenditure: '₹ 35,23,926', closing: '₹ 12,65,960' },
    { year: '2022-2023', receipt: '₹ 62,52,500', expenditure: '₹ 30,71,675', closing: '₹ 31,16,376' },
    { year: '2021-2022', receipt: '₹ 74,04,540', expenditure: '₹ 44,01,742', closing: '₹ 11,16,104' },
    { year: '2020-2021', receipt: '₹ 80,99,333', expenditure: '₹ 0', closing: '₹ 0' },
    { year: '2019-2020', receipt: '₹ 62,52,507', expenditure: '₹ 0', closing: '₹ 0' },
  ]

  const developmentPlans = [
    { year: '2025-2026', amount: '₹ 63,82,718', type: 'Main Plan', works: 4 },
    { year: '2024-2025', amount: '₹ 9,37,875', type: 'Supplementary Plan', works: 13 },
    { year: '2023-2024', amount: '₹ 62,52,624', type: 'Main Plan', works: 130 },
    { year: '2022-2023', amount: '₹ 23,51,200', type: 'Supplementary Plan', works: 8 },
    { year: '2022-2023', amount: '₹ 10,45,700', type: 'Main Plan', works: 3 },
    { year: '2021-2022', amount: '₹ 68,50,000', type: 'Supplementary Plan', works: 6 },
    { year: '2021-2022', amount: '₹ 27,50,000', type: 'Main Plan', works: 3 },
    { year: '2020-2021', amount: '₹ 64,00,100', type: 'Supplementary Plan', works: 14 },
    { year: '2020-2021', amount: '₹ 2,80,000', type: 'Main Plan', works: 2 },
    { year: '2019-2020', amount: '₹ 6,46,503', type: 'Supplementary Plan', works: 5 },
    { year: '2019-2020', amount: '₹ 9,00,000', type: 'Main Plan', works: 2 },
    { year: '2015-2016', amount: '₹ 93,02,640', type: 'Main Plan', works: 27 },
    { year: '2014-2015', amount: '₹ 64,00,000', type: 'Main Plan', works: 10 },
  ]

  const electedMembers = [
    { sno: 1, postHi: 'ग्राम मुखिया', postEn: 'Gram Mukhiya', nameHi: 'श्री बिहारी सदा', nameEn: 'SHRI BIHARI SADA', qual: '—' },
    { sno: 2, postHi: 'ग्राम कचहरी सरपंच', postEn: 'Gram Sarpanch', nameHi: 'श्री आशुतोष कुमार', nameEn: 'SHRI ASHUTOSH KUMAR', qual: '—' },
    { sno: 3, postHi: 'पंचायत समिति सदस्य', postEn: 'Panchayat Samiti Member', nameHi: 'श्रीमती ललिता देवी', nameEn: 'SMT. LALITA DEVI', qual: '—' },
    { sno: 4, postHi: 'वार्ड सदस्य — वार्ड नं. 01', postEn: 'Ward Member — Ward No 1', nameHi: 'अनीता देवी', nameEn: 'ANITA DEVI', qual: 'Illiterate' },
    { sno: 5, postHi: 'वार्ड सदस्य — वार्ड नं. 02', postEn: 'Ward Member — Ward No 2', nameHi: 'प्रमिला देवी', nameEn: 'PRAMILA DEVI', qual: 'Illiterate' },
    { sno: 6, postHi: 'वार्ड सदस्य — वार्ड नं. 03', postEn: 'Ward Member — Ward No 3', nameHi: 'राजा राम सदा', nameEn: 'RAJA RAM SADA', qual: 'Illiterate' },
    { sno: 7, postHi: 'वार्ड सदस्य — वार्ड नं. 04', postEn: 'Ward Member — Ward No 4', nameHi: 'सोनी देवी', nameEn: 'SONI DEVI', qual: 'Illiterate' },
    { sno: 8, postHi: 'वार्ड सदस्य — वार्ड नं. 05', postEn: 'Ward Member — Ward No 5', nameHi: 'संदीप कुमार', nameEn: 'SANDEEP KUMAR', qual: 'Illiterate' },
    { sno: 9, postHi: 'वार्ड सदस्य — वार्ड नं. 06', postEn: 'Ward Member — Ward No 6', nameHi: 'रेखा देवी', nameEn: 'REKHA DEVI', qual: 'Illiterate' },
    { sno: 10, postHi: 'वार्ड सदस्य — वार्ड नं. 07', postEn: 'Ward Member — Ward No 7', nameHi: 'लयुति कुमारी', nameEn: 'LAYUTI KUMARI', qual: 'Illiterate' },
    { sno: 11, postHi: 'वार्ड सदस्य — वार्ड नं. 08', postEn: 'Ward Member — Ward No 8', nameHi: 'छाया देवी', nameEn: 'CHHAYA DEVI', qual: 'Illiterate' },
    { sno: 12, postHi: 'वार्ड सदस्य — वार्ड नं. 09', postEn: 'Ward Member — Ward No 9', nameHi: 'धर्मेंद्र कुमार', nameEn: 'DHARMENDRA KUMAR', qual: 'Illiterate' },
    { sno: 13, postHi: 'वार्ड सदस्य — वार्ड नं. 10', postEn: 'Ward Member — Ward No 10', nameHi: 'यशोदा देवी', nameEn: 'YASHODA DEVI', qual: 'Primary' },
    { sno: 14, postHi: 'वार्ड सदस्य — वार्ड नं. 11', postEn: 'Ward Member — Ward No 11', nameHi: 'चुनीलाल पासवान', nameEn: 'CHUNILAL PASWAN', qual: 'Below Primary' },
    { sno: 15, postHi: 'वार्ड सदस्य — वार्ड नं. 12', postEn: 'Ward Member — Ward No 12', nameHi: 'कारी देवी', nameEn: 'KARI DEVI', qual: 'Below Primary' },
  ]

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

              <div className="flex w-52 shrink-0 flex-col items-center">
                <div className="h-56 w-48 overflow-hidden border border-gray-300 bg-white p-1 shadow-xs">
                  <img
                    src={typeof settings?.admin_photo_url === 'string' && settings.admin_photo_url ? settings.admin_photo_url : '/admin.jpg'}
                    alt="Prashant Kumar"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-2.5 text-center">
                  <p className="text-base font-bold text-[#0b3d91]">
                    {initialLang === 'hi' ? (settings?.admin_name_hi as string || 'प्रशांत कुमार') : (settings?.admin_name_en as string || 'Prashant Kumar')}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-gray-700">
                    {initialLang === 'hi'
                      ? (settings?.admin_role_hi as string || 'संस्थापक एवं संचालक, अपना भिखारीघाट')
                      : (settings?.admin_role_en as string || 'Founder & Admin, Apna Bhikharighat')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meri Panchayat Section — Click-to-Expand Accordions */}
        <section id="village-profile" className="border-b border-border bg-secondary/20 py-10">
          <div className="mx-auto max-w-6xl space-y-4 px-4">
            
            {/* Header Banner */}
            <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl bg-[#003366] p-5 text-white shadow-md sm:flex-row sm:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                  <span>{initialLang === 'hi' ? 'मेरी पंचायत डैशबोर्ड' : 'Meri Panchayat Dashboard'}</span>
                  <span>•</span>
                  <span>GP: 96646</span>
                </div>
                <h2 className="mt-1.5 font-heading text-xl font-bold md:text-2xl">
                  {initialLang === 'hi' ? 'भिखारीघाट — ग्राम पंचायत प्रोफाइल (2014–2026)' : 'Bhikharighat — Gram Panchayat Profile (2014–2026)'}
                </h2>
                <p className="mt-0.5 text-xs text-white/85">
                  {initialLang === 'hi'
                    ? 'नीचे दिए गए किसी भी ऑप्शन पर क्लिक करके उसकी जानकारी देखें (Click any option below)'
                    : 'Click on any option below to view its details'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="/admin"
                  className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-bold text-zinc-950 shadow-sm transition-opacity hover:opacity-90 sm:text-sm"
                >
                  <Upload className="size-4" />
                  <span>{initialLang === 'hi' ? 'Admin से Photo/PDF जोड़ें' : 'Edit / Upload in Admin'}</span>
                </a>
                <a
                  href="https://meripanchayat.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#003366] shadow-sm transition-opacity hover:opacity-90 sm:text-sm"
                >
                  <span>{initialLang === 'hi' ? 'Meri Panchayat' : 'Meri Panchayat'}</span>
                  <ExternalLink className="size-4" />
                </a>
              </div>
            </div>

            {/* Option 1: Work Dashboard */}
            <details className="group rounded-xl border border-border bg-card shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-heading text-base font-bold text-foreground hover:bg-secondary/40">
                <span>1. {initialLang === 'hi' ? 'कार्य डैशबोर्ड (Work Dashboard — 16 श्रेणियाँ, कुल 28 कार्य)' : 'Work Dashboard (16 Categories, 28 Works)'}</span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'खोलें / बंद करें ▼' : 'Toggle ▼'}
                </span>
              </summary>
              <div className="border-t border-border p-4">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {workCategories.map((cat, idx) => (
                    <div key={idx} className="flex items-center justify-between rounded-lg border border-border bg-background p-3">
                      <span className="truncate pr-2 text-xs font-bold">{initialLang === 'hi' ? cat.nameHi : cat.nameEn}</span>
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-xs font-extrabold text-primary">{cat.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </details>

            {/* Option 2: Recent Work Activities (2025-2026) */}
            <details className="group rounded-xl border border-border bg-card shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-heading text-base font-bold text-foreground hover:bg-secondary/40">
                <span>2. {initialLang === 'hi' ? 'हाल के विकास कार्य (Recent Work Activities — 2025-26)' : 'Recent Work Activities (2025-26)'}</span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'खोलें / बंद करें ▼' : 'Toggle ▼'}
                </span>
              </summary>
              <div className="overflow-x-auto border-t border-border p-4">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-zinc-800 text-white">
                      <th className="p-2.5">S.No.</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'कार्य का नाम' : 'Work Name'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'वर्ष' : 'Year'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'स्थिति' : 'Status'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'लागत (₹)' : 'Cost'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {recentWorks.map((w) => (
                      <tr key={w.sno}>
                        <td className="p-2.5">{w.sno}</td>
                        <td className="p-2.5 font-bold">{initialLang === 'hi' ? w.nameHi : w.nameEn}</td>
                        <td className="p-2.5 text-primary">{w.year}</td>
                        <td className="p-2.5">{initialLang === 'hi' ? w.statusHi : w.statusEn}</td>
                        <td className="p-2.5 font-bold">{w.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            {/* Option 3: Work Photos & Uploaded PDF Reports */}
            <details className="group rounded-xl border border-border bg-card shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-heading text-base font-bold text-foreground hover:bg-secondary/40">
                <span>3. {initialLang === 'hi' ? 'विकास कार्यों की तस्वीरें एवं PDF रिपोर्ट (Photos & PDFs)' : 'Development Work Photos & PDFs'}</span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'खोलें / बंद करें ▼' : 'Toggle ▼'}
                </span>
              </summary>
              <div className="space-y-6 border-t border-border p-4">
                {/* Uploaded PDF Reports (from Settings -> Village Profile PDFs) */}
                {villagePdfs.length > 0 && (
                  <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                    <h4 className="mb-2.5 text-sm font-bold text-primary">
                      {initialLang === 'hi' ? 'अपलोड की गई पंचायत PDF रिपोर्ट्स (Download PDF)' : 'Uploaded Panchayat PDF Reports'}
                    </h4>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {villagePdfs.map((pdf: any) => (
                        <a
                          key={pdf.id}
                          href={pdf.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-lg border border-border bg-white p-3 text-xs font-bold text-foreground shadow-2xs hover:border-primary"
                        >
                          <span className="flex items-center gap-2 truncate">
                            <FileText className="size-4 shrink-0 text-red-600" />
                            <span className="truncate">{initialLang === 'hi' ? pdf.title_hi : pdf.title_en}</span>
                          </span>
                          <span className="ml-2 shrink-0 text-primary">PDF ↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Work Photo Cards */}
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                  {combinedWorkPhotos.map((slot) => (
                    <div key={slot.id} className="overflow-hidden rounded-lg border border-border bg-background">
                      <div className="relative aspect-video w-full bg-muted">
                        <img src={slot.photo} alt={slot.titleEn} className="h-full w-full object-cover" />
                      </div>
                      <div className="p-3">
                        <div className="flex justify-between text-[11px] font-semibold text-primary">
                          <span>{slot.year}</span>
                          <span>{slot.cost}</span>
                        </div>
                        <p className="mt-1 text-xs font-bold">{initialLang === 'hi' ? slot.titleHi : slot.titleEn}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </details>

            {/* Option 4: Held-up / Incomplete Works */}
            <details className="group rounded-xl border border-border bg-card shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-heading text-base font-bold text-foreground hover:bg-secondary/40">
                <span>4. {initialLang === 'hi' ? 'अधूरे / रुके हुए कार्य (Held-up / Incomplete Works)' : 'Held-up / Incomplete Works'}</span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'खोलें / बंद करें ▼' : 'Toggle ▼'}
                </span>
              </summary>
              <div className="overflow-x-auto border-t border-border p-4">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-zinc-800 text-white">
                      <th className="p-2.5">S.No.</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'कार्य का नाम' : 'Work Name'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'वर्ष' : 'Year'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'पंजीकरण तिथि' : 'Registered On'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'योजना' : 'Scheme'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {heldUpWorks.map((item) => (
                      <tr key={item.sno}>
                        <td className="p-2.5">{item.sno}</td>
                        <td className="p-2.5 font-bold">{initialLang === 'hi' ? item.nameHi : item.nameEn}</td>
                        <td className="p-2.5 text-primary">{item.year}</td>
                        <td className="p-2.5">{item.registeredOn}</td>
                        <td className="p-2.5">{item.scheme}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            {/* Option 5: Funds Summary (2019-20 to 2025-26) */}
            <details className="group rounded-xl border border-border bg-card shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-heading text-base font-bold text-foreground hover:bg-secondary/40">
                <span>5. {initialLang === 'hi' ? 'पंचायत निधि विवरण (Funds Summary: 2019-20 से 2025-26)' : 'Funds Summary (2019-20 to 2025-26)'}</span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'खोलें / बंद करें ▼' : 'Toggle ▼'}
                </span>
              </summary>
              <div className="overflow-x-auto border-t border-border p-4">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#003366] text-white">
                      <th className="p-2.5">{initialLang === 'hi' ? 'वित्तीय वर्ष' : 'Year'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'प्राप्त राशि (Receipt)' : 'Receipt'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'खर्च राशि (Expenditure)' : 'Expenditure'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'शेष राशि (Closing)' : 'Closing'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {fundLedger.map((r, i) => (
                      <tr key={i}>
                        <td className="p-2.5 font-bold text-primary">{r.year}</td>
                        <td className="p-2.5 font-bold">{r.receipt}</td>
                        <td className="p-2.5 font-semibold text-amber-700">{r.expenditure}</td>
                        <td className="p-2.5 font-bold text-green-700">{r.closing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            {/* Option 6: Development Plans (2014-15 to 2025-26) */}
            <details className="group rounded-xl border border-border bg-card shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-heading text-base font-bold text-foreground hover:bg-secondary/40">
                <span>6. {initialLang === 'hi' ? 'पंचायत विकास योजना (Development Plans: 2014-15 से 2025-26)' : 'Development Plans (2014-15 to 2025-26)'}</span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'खोलें / बंद करें ▼' : 'Toggle ▼'}
                </span>
              </summary>
              <div className="overflow-x-auto border-t border-border p-4">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-zinc-800 text-white">
                      <th className="p-2.5">{initialLang === 'hi' ? 'वर्ष' : 'Year'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'योजना बजट' : 'Plan Amount'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'प्रकार' : 'Type'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'कुल कार्य' : 'Works'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {developmentPlans.map((p, i) => (
                      <tr key={i}>
                        <td className="p-2.5 font-bold text-primary">{p.year}</td>
                        <td className="p-2.5 font-bold">{p.amount}</td>
                        <td className="p-2.5">{p.type}</td>
                        <td className="p-2.5 font-extrabold text-primary">{p.works}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            {/* Option 7: Panchayat Audit */}
            <details className="group rounded-xl border border-border bg-card shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-heading text-base font-bold text-foreground hover:bg-secondary/40">
                <span>7. {initialLang === 'hi' ? 'पंचायत ऑडिट विवरण (Panchayat Audit — 15FC)' : 'Panchayat Audit (15FC)'}</span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'खोलें / बंद करें ▼' : 'Toggle ▼'}
                </span>
              </summary>
              <div className="grid gap-4 border-t border-border p-4 sm:grid-cols-4">
                <div className="rounded-lg border border-border bg-background p-3">
                  <p className="text-xs text-muted-foreground">Scheme</p>
                  <p className="mt-1 font-bold text-primary">15FC (15th Finance)</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-3">
                  <p className="text-xs text-muted-foreground">Period Under Audit</p>
                  <p className="mt-1 font-bold">2021 – 2022</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-3">
                  <p className="text-xs text-muted-foreground">Start Date</p>
                  <p className="mt-1 font-bold">23/04/2023</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-3">
                  <p className="text-xs text-muted-foreground">End Date</p>
                  <p className="mt-1 font-bold">23/04/2023</p>
                </div>
              </div>
            </details>

            {/* Option 8: Elected Ward Members (Ward 01 - 12) */}
            <details className="group rounded-xl border border-border bg-card shadow-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-heading text-base font-bold text-foreground hover:bg-secondary/40">
                <span>8. {initialLang === 'hi' ? 'पंचायत प्रतिनिधि एवं निर्वाचित वार्ड सदस्य (वार्ड 01 – 12)' : 'Elected Representatives & Ward Members (1–12)'}</span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'खोलें / बंद करें ▼' : 'Toggle ▼'}
                </span>
              </summary>
              <div className="overflow-x-auto border-t border-border p-4">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-zinc-800 text-white">
                      <th className="p-2.5">S.No.</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'पद / वार्ड' : 'Post / Ward'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'सदस्य का नाम' : 'Member Name'}</th>
                      <th className="p-2.5">{initialLang === 'hi' ? 'योग्यता' : 'Qualification'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {electedMembers.map((m) => (
                      <tr key={m.sno}>
                        <td className="p-2.5">{m.sno}</td>
                        <td className="p-2.5 font-semibold text-primary">{initialLang === 'hi' ? m.postHi : m.postEn}</td>
                        <td className="p-2.5 font-bold">{initialLang === 'hi' ? `${m.nameHi} (${m.nameEn})` : m.nameEn}</td>
                        <td className="p-2.5 text-muted-foreground">{m.qual}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

          </div>
        </section>

        <ComplaintSection workDone={data.workDone} />
        <LibrarySection books={studentBooks} />
        <GallerySection photos={data.gallery} />
        <SchemesSection schemes={regularSchemes} settings={data.settings} />
        <VillageStatusSection items={data.status} />
        <HelplineSection />
        {/* Team AgriWithPrashant — Bilkul Alag */}
        <TeamSection settings={data.settings} team={data.team} />

        {/* Sabse Niche: Mukhiya, Sarpanch & Panchayat Pratinidhi (Team se Bilkul Alag) */}
        <section id="panchayat-leaders" className="border-t border-border bg-white py-12">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {initialLang === 'hi' ? 'ग्राम पंचायत भिखारीघाट' : 'Gram Panchayat Bhikharighat'}
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold text-foreground md:text-3xl">
                  {initialLang === 'hi' ? 'मुखिया, सरपंच एवं पंचायत प्रतिनिधि' : 'Mukhiya, Sarpanch & Panchayat Pratinidhi'}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {initialLang === 'hi'
                    ? 'ग्राम पंचायत के निर्वाचित जनप्रतिनिधि (Settings & Village Profile से संपादित करें)'
                    : 'Elected Panchayat Representatives (Manage in Admin -> Settings & Village Profile)'}
                </p>
              </div>
              <a
                href="/admin"
                className="inline-flex w-fit items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold text-primary transition-colors hover:bg-primary/20 sm:text-sm"
              >
                <Upload className="size-4" />
                <span>{initialLang === 'hi' ? 'Admin Settings से बदलें' : 'Edit in Admin Settings'}</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
              {bottomLeaders.map((leader, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-4 text-center shadow-xs"
                >
                  <div className="h-52 w-44 overflow-hidden border border-gray-300 bg-white p-1">
                    <img
                      src={leader.photo}
                      alt={initialLang === 'hi' ? leader.nameHi : leader.nameEn}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-2.5">
                    <p className="text-base font-bold text-[#0b3d91]">
                      {initialLang === 'hi' ? leader.nameHi : leader.nameEn}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-gray-700">
                      {initialLang === 'hi' ? leader.postHi : leader.postEn}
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
              
