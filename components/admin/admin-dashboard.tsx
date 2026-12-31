'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import { dictionaries } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { CrudSection } from './crud-section'
import { ComplaintsPanel, GalleryPanel } from './moderation'
import { SettingsPanel } from './settings-panel'
import { SignOutButton } from './sign-out-button'

const categoryOptions = Object.entries(dictionaries.en.schemes.categories).map(([value, label]) => ({
  value,
  label: `${value}. ${label}`,
}))

const TABS = [
  { id: 'complaints', label: 'Complaints' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'work', label: 'Work Done' },
  { id: 'notices', label: 'Notices' },
  { id: 'books', label: 'E-Library' },
  { id: 'schemes', label: 'Schemes' },
  { id: 'status', label: 'Village Status' },
  { id: 'team', label: 'Team' },
  { id: 'official', label: 'Official Members' },
  { id: 'settings', label: 'Settings & Village Profile' },
] as const

type TabId = (typeof TABS)[number]['id']

export function AdminDashboard({ email }: { email: string }) {
  const [tab, setTab] = useState<TabId>('complaints')

  return (
    <div className="min-h-svh bg-secondary/40">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="font-heading text-lg font-bold">Admin Panel</p>
            <p className="text-xs text-muted-foreground">{email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-primary hover:bg-secondary"
            >
              View portal
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </Link>
            <SignOutButton />
          </div>
        </div>
        <nav aria-label="Admin sections" className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? 'page' : undefined}
              className={cn(
                'shrink-0 border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors',
                tab === t.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {tab === 'complaints' && <ComplaintsPanel />}
        {tab === 'gallery' && <GalleryPanel />}

        {tab === 'settings' && (
          <div className="space-y-10">
            <SettingsPanel />

            <div className="border-t border-border pt-8">
              <CrudSection
                table="work_done"
                title="Village Profile Works & Photos Upload (eGramSwaraj Photos)"
                folder="work"
                order={[{ column: 'created_at', ascending: false }]}
                defaults={{}}
                summary={(r) => ({ primary: String(r.title_en), secondary: String(r.title_hi) })}
                fields={[
                  { key: 'title_hi', label: 'Work Title & Year (Hindi - जैसे: 2025-26: पीसीसी सड़क निर्माण)', type: 'text', required: true },
                  { key: 'title_en', label: 'Work Title & Cost (English - e.g. 2025-26: PCC Road - ₹ 9,60,400)', type: 'text', required: true },
                  { key: 'before_url', label: 'Before Photo (Optional)', type: 'image' },
                  { key: 'after_url', label: 'Work / Geo-Tag Photo', type: 'image' },
                ]}
              />
            </div>

            <div className="border-t border-border pt-8">
              <CrudSection
                table="books"
                title="Village Profile PDF Documents Upload (2014–2026 Reports)"
                folder="books"
                order={[{ column: 'sort' }]}
                defaults={{ class_num: 9, kind: 'book', subject_hi: 'पंचायत रिपोर्ट', subject_en: 'Panchayat Report', sort: 1 }}
                summary={(r) =>
                  Number(r.class_num) === 9
                    ? { primary: `${r.title_hi} (${r.title_en})`, secondary: `PDF: ${r.url}` }
                    : { primary: `[Class ${r.class_num}] ${r.title_en}`, secondary: 'Student Book' }
                }
                fields={[
                  { key: 'title_hi', label: 'PDF Title (Hindi - जैसे: 2025-26 विकास कार्य रिपोर्ट)', type: 'text', required: true },
                  { key: 'title_en', label: 'PDF Title (English - e.g. 2025-26 Works Report)', type: 'text', required: true },
                  { key: 'url', label: 'Upload Panchayat PDF or Paste Link', type: 'pdf', required: true, wide: true },
                  { key: 'sort', label: 'Sort order', type: 'number' },
                ]}
              />
            </div>
          </div>
        )}

        {tab === 'work' && (
          <CrudSection
            table="work_done"
            title="Work Done (Before / After)"
            folder="work"
            order={[{ column: 'created_at', ascending: false }]}
            defaults={{}}
            summary={(r) => ({ primary: String(r.title_en), secondary: String(r.title_hi) })}
            fields={[
              { key: 'title_hi', label: 'Title (Hindi)', type: 'text', required: true },
              { key: 'title_en', label: 'Title (English)', type: 'text', required: true },
              { key: 'before_url', label: 'Before photo', type: 'image' },
              { key: 'after_url', label: 'After photo', type: 'image' },
            ]}
          />
        )}
        {tab === 'notices' && (
          <CrudSection
            table="notices"
            title="Notice Board"
            folder="notices"
            order={[{ column: 'created_at', ascending: false }]}
            defaults={{ active: true }}
            summary={(r) => ({ primary: String(r.text_en), secondary: r.active ? 'Active' : 'Hidden' })}
            fields={[
              { key: 'text_hi', label: 'Notice (Hindi)', type: 'textarea', required: true },
              { key: 'text_en', label: 'Notice (English)', type: 'textarea', required: true },
              { key: 'active', label: 'Show on website', type: 'bool' },
            ]}
          />
        )}
        {tab === 'books' && (
          <CrudSection
            table="books"
            title="Student E-Library"
            folder="books"
            order={[{ column: 'class_num' }, { column: 'sort' }]}
            defaults={{ class_num: 1, kind: 'book', sort: 0 }}
            summary={(r) => ({
              primary: `Class ${r.class_num} · ${r.subject_en} · ${r.title_en}`,
              secondary: `${r.kind} · ${r.url}`,
            })}
            fields={[
              {
                key: 'class_num',
                label: 'Class',
                type: 'select',
                options: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ value: String(n), label: `Class ${n}` })),
              },
              {
                key: 'kind',
                label: 'Type',
                type: 'select',
                options: [
                  { value: 'book', label: 'Book' },
                  { value: 'notes', label: 'Notes' },
                  { value: 'paper', label: 'Question paper' },
                ],
              },
              { key: 'subject_hi', label: 'Subject (Hindi)', type: 'text', required: true },
              { key: 'subject_en', label: 'Subject (English)', type: 'text', required: true },
              { key: 'title_hi', label: 'Title (Hindi)', type: 'text', required: true },
              { key: 'title_en', label: 'Title (English)', type: 'text', required: true },
              { key: 'url', label: 'PDF link or upload', type: 'pdf', required: true, wide: true },
              { key: 'sort', label: 'Sort order', type: 'number' },
            ]}
          />
        )}
        {tab === 'schemes' && (
          <CrudSection
            table="schemes"
            title="Government Schemes"
            folder="schemes"
            order={[{ column: 'category' }, { column: 'sort' }]}
            defaults={{ category: 1, sort: 100 }}
            summary={(r) => ({ primary: String(r.name_en), secondary: `Category ${r.category} · ${r.apply_url}` })}
            fields={[
              { key: 'category', label: 'Category', type: 'select', options: categoryOptions, wide: true },
              { key: 'name_hi', label: 'Name (Hindi)', type: 'text', required: true },
              { key: 'name_en', label: 'Name (English)', type: 'text', required: true },
              { key: 'desc_hi', label: 'Description (Hindi)', type: 'textarea' },
              { key: 'desc_en', label: 'Description (English)', type: 'textarea' },
              { key: 'apply_url', label: 'Apply link', type: 'url', required: true },
              { key: 'sort', label: 'Sort order', type: 'number' },
            ]}
          />
        )}
        {tab === 'status' && (
          <CrudSection
            table="village_status"
            title="Village Status"
            folder="status"
            order={[{ column: 'sort' }]}
            defaults={{ status: 'available', sort: 100 }}
            summary={(r) => ({ primary: String(r.title_en), secondary: String(r.status) })}
            fields={[
              { key: 'title_hi', label: 'Facility (Hindi)', type: 'text', required: true },
              { key: 'title_en', label: 'Facility (English)', type: 'text', required: true },
              {
                key: 'status',
                label: 'Status',
                type: 'select',
                options: [
                  { value: 'available', label: 'Available' },
                  { value: 'pending', label: 'Pending' },
                ],
              },
              { key: 'sort', label: 'Sort order', type: 'number' },
            ]}
          />
        )}
        {tab === 'team' && (
          <CrudSection
            table="team_members"
            title="Team AgriWithPrashant"
            folder="team"
            order={[{ column: 'sort' }]}
            defaults={{ sort: 100 }}
            summary={(r) =>
              Number(r.sort) >= 200
                ? { primary: `[Official Member] ${r.name_hi}`, secondary: `${r.role_hi} · ${r.phone || 'No Phone'}` }
                : { primary: String(r.name_en), secondary: `${r.role_en} · ${r.phone}` }
            }
            fields={[
              { key: 'photo_url', label: 'Photo', type: 'image', wide: true },
              { key: 'name_hi', label: 'Name (Hindi)', type: 'text', required: true },
              { key: 'name_en', label: 'Name (English)', type: 'text', required: true },
              { key: 'role_hi', label: 'Role (Hindi)', type: 'text', required: true },
              { key: 'role_en', label: 'Role (English)', type: 'text', required: true },
              { key: 'phone', label: 'Phone', type: 'text' },
              { key: 'sort', label: 'Sort order (Team के लिए 1 से 199 रखें)', type: 'number' },
            ]}
          />
        )}

                {tab === 'official' && (
          <CrudSection
            table="books"
            title="Official Village Members (मुखिया, पंचायत समिति, सरपंच व वार्ड सदस्य)"
            folder="team"
            order={[{ column: 'sort' }]}
            defaults={{ class_num: 99, kind: 'book', url: '', sort: 1 }}
            summary={(r) =>
              Number(r.class_num) === 99
                ? {
                    primary: `${r.title_hi} (${r.subject_hi})`,
                    secondary: `Contact: ${r.url || 'Not Added'} · Order: ${r.sort}`,
                  }
                : { primary: `[E-Library / PDF] ${r.title_en}`, secondary: 'Library Item (इसे न छेड़ें)' }
            }
            fields={[
              { key: 'cover_url', label: 'प्रतिनिधि की फोटो अपलोड करें (Picture)', type: 'image', wide: true },
              { key: 'subject_hi', label: 'पद (Position - हिंदी में, जैसे: वर्तमान ग्राम मुखिया)', type: 'text', required: true },
              { key: 'subject_en', label: 'Position (English - e.g. Current Gram Mukhiya)', type: 'text', required: true },
              { key: 'title_hi', label: 'सदस्य का नाम (हिंदी में)', type: 'text', required: true },
              { key: 'title_en', label: 'Member Name (English)', type: 'text', required: true },
              { key: 'url', label: 'मोबाइल नंबर (Contact Number)', type: 'text' },
              { key: 'sort', label: 'क्रम संख्या (1, 2, 3...)', type: 'number' },
            ]}
          />
        )}
