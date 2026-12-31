'use client'

import { useState, useEffect } from 'react'
import { Phone, MessageCircle, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { createClient } from '@/lib/supabase/client'

export interface OfficialMember {
  id: string
  roleHi: string
  roleEn: string
  nameHi: string
  nameEn: string
  ward: string
  phone: string
  photo: string
}

export const DEFAULT_OFFICIAL_MEMBERS: OfficialMember[] = [
  {
    id: '1',
    roleHi: 'वर्तमान ग्राम मुखिया',
    roleEn: 'Current Gram Mukhiya',
    nameHi: 'श्री बिहारी सदा',
    nameEn: 'Shri Bihari Sada',
    ward: 'ग्राम पंचायत भिखारीघाट',
    phone: '',
    photo: '',
  },
  {
    id: '2',
    roleHi: 'वर्तमान पंचायत समिति सदस्य',
    roleEn: 'Current Panchayat Samiti',
    nameHi: 'श्रीमती ललिता देवी',
    nameEn: 'Smt. Lalita Devi',
    ward: 'ग्राम पंचायत भिखारीघाट',
    phone: '',
    photo: '',
  },
  {
    id: '3',
    roleHi: 'वर्तमान ग्राम कचहरी सरपंच',
    roleEn: 'Current Gram Sarpanch',
    nameHi: 'श्री आशुतोष कुमार',
    nameEn: 'Shri Ashutosh Kumar',
    ward: 'ग्राम कचहरी भिखारीघाट',
    phone: '',
    photo: '',
  },
  {
    id: '4',
    roleHi: 'वार्ड सदस्य — वार्ड नं. 01',
    roleEn: 'Ward Member — Ward 01',
    nameHi: 'अनीता देवी',
    nameEn: 'Anita Devi',
    ward: 'वार्ड नं. 01',
    phone: '',
    photo: '',
  },
  {
    id: '5',
    roleHi: 'वार्ड सदस्य — वार्ड नं. 02',
    roleEn: 'Ward Member — Ward 02',
    nameHi: 'प्रमिला देवी',
    nameEn: 'Pramila Devi',
    ward: 'वार्ड नं. 02',
    phone: '',
    photo: '',
  },
]

export function OfficialMembersSection() {
  const { lang } = useLang()
  const [members, setMembers] = useState<OfficialMember[]>(DEFAULT_OFFICIAL_MEMBERS)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    // Supabase की settings टेबल से पब्लिक डेटा लोड करें ताकि सभी गाँव वालों को दिखे
    async function loadMembers() {
      try {
        const supabase = createClient()
        const { data } = await supabase
          .from('settings')
          .select('value')
          .eq('key', 'official_village_members')
          .maybeSingle()

        if (data?.value) {
          const parsed = typeof data.value === 'string' ? JSON.parse(data.value) : data.value
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMembers(parsed)
          }
        }
      } catch (e) {
        console.error(e)
      }
    }
    loadMembers()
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
              const cleanPhone = (member.phone || '').replace(/\D/g, '')
              return (
                <div
                  key={member.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAF9] p-4 shadow-sm hover:border-emerald-300 transition"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-emerald-600/30 bg-emerald-100 flex items-center justify-center">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={member.nameHi}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-xl font-bold text-emerald-800">
                          {member.nameHi.charAt(0) || 'भ'}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-md bg-emerald-700/10 px-2 py-0.5 text-[11px] font-bold text-emerald-800 mb-1">
                        {lang === 'hi' ? member.roleHi : member.roleEn}
                      </span>
                      <h3 className="truncate text-base font-bold text-slate-900">
                        {lang === 'hi' ? member.nameHi : member.nameEn || member.nameHi}
                      </h3>
                      <p className="truncate text-xs text-slate-500">{member.ward}</p>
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
                          href={`https://wa.me{cleanPhone}`}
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

