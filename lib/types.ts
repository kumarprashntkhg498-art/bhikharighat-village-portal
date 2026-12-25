export type Lang = 'hi' | 'en'

export type Settings = {
  id: number
  admin_name_hi: string
  admin_name_en: string
  admin_role_hi: string
  admin_role_en: string
  admin_phone: string
  admin_email: string
  admin_instagram: string
  admin_photo_url: string | null
  cafe_name_hi: string
  cafe_name_en: string
  cafe_phone: string
}

export type Notice = { id: string; text_hi: string; text_en: string; active: boolean }

export type WorkDone = {
  id: string
  title_hi: string
  title_en: string
  before_url: string | null
  after_url: string | null
}

export type Book = {
  id: string
  class_num: number
  subject_hi: string
  subject_en: string
  title_hi: string
  title_en: string
  kind: 'book' | 'notes' | 'paper'
  url: string
  sort: number
}

export type GalleryPhoto = {
  id: string
  uploader_name: string
  caption: string
  photo_url: string
  approved: boolean
  likes: number
  created_at: string
}

export type Scheme = {
  id: string
  category: number
  name_hi: string
  name_en: string
  desc_hi: string
  desc_en: string
  apply_url: string
  sort: number
}

export type TeamMember = {
  id: string
  name_hi: string
  name_en: string
  role_hi: string
  role_en: string
  phone: string
  photo_url: string | null
  sort: number
}

export type VillageStatus = {
  id: string
  title_hi: string
  title_en: string
  status: 'available' | 'pending'
  sort: number
}

export type Complaint = {
  id: string
  name: string
  phone: string
  description: string
  photo_url: string | null
  status: 'pending' | 'resolved'
  created_at: string
}

export type PortalData = {
  settings: Settings
  notices: Notice[]
  workDone: WorkDone[]
  books: Book[]
  gallery: GalleryPhoto[]
  schemes: Scheme[]
  team: TeamMember[]
  status: VillageStatus[]
}
