'use client'

import { useState, useEffect } from 'react'
import { Phone, MessageCircle, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { createClient } from '@/lib/supabase/client'

interface OfficialMember {
  id: string
  subject_hi: string
  subject_en: string
  title_hi: string
  title_en: string
  url?: string | null
  cover_url?: string | null
  sort?: number
}

const FALLBACK_MEMBERS: OfficialMember[] = [
  {
    id: '1',
    subject_hi: 'वर्तमान ग्राम मुखिया',
    subject_en: 'Current Gram Mukhiya',
    title_hi: 'श्री बिहारी सदा',
    title_en: 'Shri Bihari Sada',
    url: '',
    cover_url: '',
  },
  {
    id: '2',
    subject_hi: 'वर्तमान पंचायत समिति सदस्य',
    subject_en: 'Current Panchayat Samiti',
    title_hi: 'श्रीमती ललिता देवी',
    title_en: 'Smt. Lalita Devi',
    url: '',
    cover_url: '',
  },
  {
    id: '3',
    subject_hi: 'वर्तमान ग्राम कचहरी सरपंच',
    subject_en: 'Current Gram Sarpanch',
    title_hi: 'श्री आशुतोष कुमार',
    title_en: 'Shri Ashutosh Kumar',
    url: '',
    cover_url: '',
  },
]

export function OfficialMembersSection() {
  const { lang } = useLang()
  const [members, setMembers] = useState<OfficialMember[]>(FALLBACK_MEMBERS)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    async function fetchOfficialMembers() {
      try {
        const supabase = createClient()
        // सिर्फ class_num = 99 वाले Official Members ही लोड होंगे (Team से बिल्कुल अलग)
        const { data } = await supabase
          .from('books')
          .select('*')
          .eq('class_num', 99)
          .order('sort', { ascending: true })

        if (data && data.length > 0) {
          setMembers(data as OfficialMember[])
        }
      } catch (e) {
        console.error(e)
      }
    }
    fetchOfficialMembers()
  }, [])

  const visibleMembers = showAll ? members : members.slice(0, 3)

  return (
    <section id="official-members" className="border-t border-emerald-100 bg-[#F4F7F5] py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-2xl border border-emerald-100 bg-white p-4 sm:p-6 shadow-sm">
          <div className="mb-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {lang === 'hi' ? 'ग्राम पंचायत प्रतिनिधि' : 'Panchayat Representatives'}
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
              {lang === 'hi'
                ? 'आधिकारिक ग्राम सदस्य (Official Village Members)'
                : 'Official Village Members'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleMembers.map((member) => {
              const cleanPhone = (member.url || '').replace(/\D/g, '')
              const whatsappUrl = 'https://' + 'wa.' + 'me/91' + cleanPhone

              return (
                <div
                  key={member.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAF9] p-4 shadow-sm hover:border-emerald-300 transition"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-emerald-600/30 bg-emerald-100 flex items-center justify-center">
                      {member.cover_url ? (
                        <img
                          src={member.cover_url}
                          alt={member.title_hi}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-xl font-bold text-emerald-800">
                          {(member.title_hi || 'भ').charAt(0)}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-md bg-emerald-700/10 px-2 py-0.5 text-[11px] font-bold text-emerald-800 mb-1">
                        {lang === 'hi' ? member.subject_hi : member.subject_en || member.subject_hi}
                      </span>
                      <h3 className="truncate text-base font-bold text-slate-900">
                        {lang === 'hi' ? member.title_hi : member.title_en || member.title_hi}
                      </h3>
                      <p className="truncate text-xs text-slate-500">
                        {lang === 'hi' ? 'ग्राम पंचायत भिखारीघाट' : 'Gram Panchayat Bhikharighat'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 pt-3 border-t border-slate-200/80">
                    {cleanPhone ? (
                      <>
                        <a
                          href={`tel:${cleanPhone}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 py-2 px-3 text-xs font-semibold text-white hover:bg-emerald-800 transition"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          {lang === 'hi' ? 'कॉल करें' : 'Call'}
                        </a>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-700 bg-white py-2 px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                      </>
                    ) : (
                      <div className="w-full text-center text-xs text-slate-400 py-1">
                        {lang === 'hi' ? 'संपर्क नंबर जल्द अपडेट होगा' : 'Contact number coming soon'}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {members.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="mt-4 w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-600 bg-emerald-50/70 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
            >
              {showAll ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  {lang === 'hi' ? 'कम सदस्य दिखाएँ (Show Less)' : 'Show Less'}
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  {lang === 'hi'
                    ? `सभी ग्राम सदस्य देखें (+${members.length - 3} More)`
                    : `View All Members (+${members.length - 3} More)`}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
