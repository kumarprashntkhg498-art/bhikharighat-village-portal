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
