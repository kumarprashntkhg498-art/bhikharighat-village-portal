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
{themeCss && <style dangerouslySetInnerHTML={{ __html: themeCss }} />}
{initialLang === 'hi' ? 'गाँव की लोकेशन' : 'Village Location'}
{initialLang === 'hi' ? 'हमारा गाँव नक्शे पर — भिखारीघाट' : 'Bhikharighat on Map'}
{initialLang === 'hi'
? 'ग्राम- भिखारीघाट, पोस्ट- बुधवा, थाना- अलौली, जिला- खगड़िया, बिहार - 848203'
: 'Village Bhikharighat, Post Budhwa, PS Alauli, Dist. Khagaria, Bihar - 848203'}
{initialLang === 'hi' ? 'Google Maps में रास्ता देखें' : 'Open in Google Maps'}
)
}
