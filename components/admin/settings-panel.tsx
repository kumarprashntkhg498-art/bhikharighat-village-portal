'use client'

import useSWR from 'swr'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { RecordForm, type Field } from './record-form'
import type { Settings } from '@/lib/types'

const FIELDS: Field[] = [
  { key: 'admin_photo_url', label: 'Admin photo', type: 'image', wide: true },
  { key: 'admin_name_hi', label: 'Admin name (Hindi)', type: 'text', required: true },
  { key: 'admin_name_en', label: 'Admin name (English)', type: 'text', required: true },
  { key: 'admin_role_hi', label: 'Admin role (Hindi)', type: 'text', required: true },
  { key: 'admin_role_en', label: 'Admin role (English)', type: 'text', required: true },
  { key: 'admin_phone', label: 'Admin phone', type: 'text', required: true },
  { key: 'admin_email', label: 'Admin email (shown publicly)', type: 'text', required: true },
  { key: 'admin_instagram', label: 'Instagram handle', type: 'text', required: true },
  { key: 'cafe_phone', label: 'Cyber cafe phone', type: 'text', required: true },
  { key: 'cafe_name_hi', label: 'Cyber cafe name (Hindi)', type: 'text', required: true },
  { key: 'cafe_name_en', label: 'Cyber cafe name (English)', type: 'text', required: true },
]

export function SettingsPanel() {
  const { data, isLoading, mutate } = useSWR<Settings>(['admin', 'settings'], async () => {
    const { data, error } = await createClient().from('site_settings').select('*').eq('id', 1).single()
    if (error) throw error
    return data
  })

  if (isLoading || !data) return <Loader2 className="size-5 animate-spin text-muted-foreground" aria-label="Loading" />

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-xl font-bold">Profile & Contact Settings</h2>
      <RecordForm
        fields={FIELDS}
        initial={data}
        folder="profile"
        submitLabel="Save settings"
        onSubmit={async (values) => {
          const { error } = await createClient()
            .from('site_settings')
            .update({ ...values, updated_at: new Date().toISOString() })
            .eq('id', 1)
          if (error) return void toast.error(error.message)
          toast.success('Settings saved')
          mutate()
        }}
      />
    </section>
  )
}
'use client'

import useSWR from 'swr'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { RecordForm, type Field } from './record-form'
import type { Settings } from '@/lib/types'

const FIELDS: Field[] = [
  { key: 'site_logo_url', label: 'Website Logo (Header photo/logo)', type: 'image', wide: true },
  {
    key: 'theme_color',
    label: 'Website Theme Color',
    type: 'select',
    wide: true,
    options: [
      { value: 'green', label: 'Village Emerald Green (Default)' },
      { value: 'saffron', label: 'Kesariya / Saffron Orange' },
      { value: 'blue', label: 'Royal Blue' },
      { value: 'maroon', label: 'Crimson Maroon' },
      { value: 'teal', label: 'Deep Teal' },
    ],
  },
  { key: 'admin_photo_url', label: 'Admin photo (Profile)', type: 'image', wide: true },
  { key: 'admin_name_hi', label: 'Admin name (Hindi)', type: 'text', required: true },
  { key: 'admin_name_en', label: 'Admin name (English)', type: 'text', required: true },
  { key: 'admin_role_hi', label: 'Admin role (Hindi)', type: 'text', required: true },
  { key: 'admin_role_en', label: 'Admin role (English)', type: 'text', required: true },
  { key: 'admin_phone', label: 'Admin phone', type: 'text', required: true },
  { key: 'admin_email', label: 'Admin email (shown publicly)', type: 'text', required: true },
  { key: 'admin_instagram', label: 'Instagram handle', type: 'text', required: true },
  { key: 'cafe_phone', label: 'Cyber cafe phone', type: 'text', required: true },
  { key: 'cafe_name_hi', label: 'Cyber cafe name (Hindi)', type: 'text', required: true },
  { key: 'cafe_name_en', label: 'Cyber cafe name (English)', type: 'text', required: true },
]

export function SettingsPanel() {
  const { data, isLoading, mutate } = useSWR<Settings>(['admin', 'settings'], async () => {
    const { data, error } = await createClient().from('site_settings').select('*').eq('id', 1).single()
    if (error) throw error
    return data
  })

  if (isLoading || !data) return <Loader2 className="size-5 animate-spin text-muted-foreground" aria-label="Loading" />

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-xl font-bold">Website Logo, Theme & Profile Settings</h2>
      <RecordForm
        fields={FIELDS}
        initial={{ theme_color: 'green', ...data }}
        folder="profile"
        submitLabel="Save settings"
        onSubmit={async (values) => {
          const { error } = await createClient()
            .from('site_settings')
            .update({ ...values, updated_at: new Date().toISOString() })
            .eq('id', 1)
          if (error) return void toast.error(error.message)
          toast.success('Settings saved')
          mutate()
        }}
      />
    </section>
  )
}
