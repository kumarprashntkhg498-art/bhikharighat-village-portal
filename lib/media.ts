import type { SupabaseClient } from '@supabase/supabase-js'

const MIME_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/heic': 'heic',
  'image/heif': 'heif',
  'image/gif': 'gif',
  'application/pdf': 'pdf',
}

export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'image/gif']

export function isValidImage(file: File) {
  return IMAGE_TYPES.includes(file.type) && file.size <= MAX_UPLOAD_BYTES
}

export async function uploadToMedia(supabase: SupabaseClient, folder: string, file: File) {
  const nameExt = file.name.includes('.') ? file.name.split('.').pop()!.toLowerCase() : ''
  const ext = MIME_EXT[file.type] ?? nameExt
  if (!ext) throw new Error('Unsupported file type')
  const path = `${folder}/${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage
    .from('media')
    .upload(path, file, { contentType: file.type || undefined, upsert: false })
  if (error) throw error
  return supabase.storage.from('media').getPublicUrl(path).data.publicUrl
}

/** Only render images that live in this project's storage bucket. */
export function isMediaUrl(url: string | null | undefined): url is string {
  if (!url) return false
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL
  return !!base && url.startsWith(`${base}/storage/v1/object/public/media/`)
}
