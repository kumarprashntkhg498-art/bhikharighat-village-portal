import { createClient as createSupabase } from '@supabase/supabase-js'
import type { PortalData, Settings } from './types'

const DEFAULT_SETTINGS: Settings = {
  id: 1,
  admin_name_hi: 'प्रशांत कुमार',
  admin_name_en: 'Prashant Kumar',
  admin_role_hi: 'पोर्टल एडमिन',
  admin_role_en: 'Portal Admin',
  admin_phone: '8298468110',
  admin_email: 'kumarprashntkhg498@gmail.com',
  admin_instagram: 'kumar-.-viratt',
  admin_photo_url: null,
  cafe_name_hi: 'सोनाली साइबर कैफे',
  cafe_name_en: 'Sonali Cyber Cafe',
  cafe_phone: '7494034775',
}

/** Public data only, read with the anon key (RLS restricts to public rows). */
export async function getPortalData(): Promise<PortalData> {
  const supabase = createSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false },
  })

  const [settings, notices, workDone, books, gallery, schemes, team, status] = await Promise.all([
    supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
    supabase.from('notices').select('id,text_hi,text_en,active').eq('active', true).order('created_at', { ascending: false }),
    supabase.from('work_done').select('*').order('created_at', { ascending: false }),
    supabase.from('books').select('*').order('class_num').order('sort'),
    supabase
      .from('gallery_photos')
      .select('id,uploader_name,caption,photo_url,approved,likes,created_at')
      .eq('approved', true)
      .order('created_at', { ascending: false })
      .limit(60),
    supabase.from('schemes').select('*').order('sort'),
    supabase.from('team_members').select('*').order('sort'),
    supabase.from('village_status').select('*').order('sort'),
  ])

  return {
    settings: (settings.data as Settings | null) ?? DEFAULT_SETTINGS,
    notices: notices.data ?? [],
    workDone: workDone.data ?? [],
    books: books.data ?? [],
    gallery: gallery.data ?? [],
    schemes: schemes.data ?? [],
    team: team.data ?? [],
    status: status.data ?? [],
  }
}
