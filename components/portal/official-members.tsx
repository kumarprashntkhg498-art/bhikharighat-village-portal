'use client'

import { useState, useEffect } from 'react'
import {
  Phone,
  MessageCircle,
  UserPlus,
  Edit2,
  Trash2,
  Lock,
  Unlock,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
} from 'lucide-react'
import { useLang } from '@/components/lang-provider'

interface Member {
  id: string
  roleHi: string
  roleEn: string
  nameHi: string
  nameEn: string
  ward: string
  phone: string
  photo: string
}

// YAHAN SABHI MEMBERS KA 10-DIGIT MOBILE NUMBER BHAR DEIN TAAKI SABKO LIVE DIKHE
const DEFAULT_MEMBERS: Member[] = [
  {
    id: '1',
    roleHi: 'वर्तमान ग्राम मुखिया',
    roleEn: 'Current Gram Mukhiya',
    nameHi: 'श्री बिहारी सदा',
    nameEn: 'Shri Bihari Sada',
    ward: 'ग्राम पंचायत भिखारीघाट',
    phone: '9876543210', // <-- Mukhiya ji ka asli 10-digit number yahan dalein
    photo: '',
  },
  {
    id: '2',
    roleHi: 'वर्तमान पंचायत समिति सदस्य',
    roleEn: 'Current Panchayat Samiti',
    nameHi: 'श्रीमती ललिता देवी',
    nameEn: 'Smt. Lalita Devi',
    ward: 'ग्राम पंचायत भिखारीघाट',
    phone: '9876543211', // <-- Panchayat Samiti ka asli 10-digit number yahan dalein
    photo: '',
  },
  {
    id: '3',
    roleHi: 'वर्तमान ग्राम कचहरी सरपंच',
    roleEn: 'Current Gram Sarpanch',
    nameHi: 'श्री आशुतोष कुमार',
    nameEn: 'Shri Ashutosh Kumar',
    ward: 'ग्राम कचहरी भिखारीघाट',
    phone: '9876543212', // <-- Sarpanch ji ka asli 10-digit number yahan dalein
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
  const [members, setMembers] = useState<Member[]>(DEFAULT_MEMBERS)
  const [showAll, setShowAll] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [editingMember, setEditingMember] = useState<Member | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('bkg_official_members_final')
    if (saved) {
      try {
        setMembers(JSON.parse(saved))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  const saveToStorage = (updated: Member[]) => {
    setMembers(updated)
    localStorage.setItem('bkg_official_members_final', JSON.stringify(updated))
  }

  const handleAdminToggle = () => {
    if (!isAdmin) {
      const pass = prompt(
        lang === 'hi' ? 'एडमिन पासवर्ड दर्ज करें:' : 'Enter Admin Password:'
      )
      if (pass === '@8930') {
        setIsAdmin(true)
      } else if (pass !== null) {
        alert(lang === 'hi' ? 'गलत पासवर्ड!' : 'Incorrect Password!')
      }
    } else {
      setIsAdmin(false)
    }
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !editingMember) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const maxSize = 400
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        const ctx = canvas.getContext('2d')
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height)
        setEditingMember({ ...editingMember, photo: canvas.toDataURL('image/jpeg', 0.8) })
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const openAddModal = () => {
    setEditingMember({
      id: Date.now().toString(),
      roleHi: 'वार्ड सदस्य',
      roleEn: 'Ward Member',
      nameHi: '',
      nameEn: '',
      ward: 'वार्ड नं. ',
      phone: '',
      photo: '',
    })
    setIsModalOpen(true)
  }

  const openEditModal = (member: Member) => {
    setEditingMember({ ...member })
    setIsModalOpen(true)
  }

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingMember || !editingMember.nameHi.trim()) return

    const exists = members.some((m) => m.id === editingMember.id)
    const updated = exists
      ? members.map((m) => (m.id === editingMember.id ? editingMember : m))
      : [...members, editingMember]

    saveToStorage(updated)
    setIsModalOpen(false)
    setEditingMember(null)
  }

  const handleDelete = (id: string) => {
    if (confirm(lang === 'hi' ? 'क्या आप इस सदस्य को हटाना चाहते हैं?' : 'Delete this member?')) {
      saveToStorage(members.filter((m) => m.id !== id))
    }
  }

  const visibleMembers = showAll ? members : members.slice(0, 3)

  return (
    <section id="official-members" className="border-t border-emerald-100 bg-[#F4F7F5] py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-2xl border border-emerald-100 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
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

            <div className="flex items-center gap-2">
              {isAdmin && (
                <button
                  type="button"
                  onClick={openAddModal}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition"
                >
                  <UserPlus className="w-4 h-4" />
                  {lang === 'hi' ? 'सदस्य जोड़ें' : 'Add Member'}
                </button>
              )}

              {/* एडमिन लॉक बटन */}
              <button
                type="button"
                onClick={handleAdminToggle}
                title="Admin Login"
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold border transition ${
                  isAdmin
                    ? 'bg-amber-400 text-slate-950 border-amber-500'
                    : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-700'
                }`}
              >
                {isAdmin ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                {isAdmin && <span>{lang === 'hi' ? 'लॉक करें' : 'Lock'}</span>}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleMembers.map((member) => {
              const cleanPhone = (member.phone || '').replace(/\D/g, '')
              const whatsappUrl = `https://wa.me{cleanPhone}`

              return (
                <div
                  key={member.id}
                  className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAF9] p-4 shadow-sm hover:border-emerald-300 transition"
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
                          {(member.nameHi || 'भ').charAt(0)}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-md bg-emerald-700/10 px-2 py-0.5 text-[11px] font-bold text-emerald-800 mb-1">
                        {lang === 'hi' ? member.roleHi : member.roleEn || member.roleHi}
                      </span>
                      <h3 className="truncate text-base font-bold text-slate-900">
                        {lang === 'hi' ? member.nameHi : member.nameEn || member.nameHi}
                      </h3>
                      <p className="truncate text-xs text-slate-500">{member.ward}</p>

                      {/* स्क्रीन पर साफ दिखने वाला मोबाइल नंबर */}
                      {cleanPhone && (
                        <p className="mt-1 text-sm font-bold text-emerald-800 tracking-wide">
                          +91 {cleanPhone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 pt-3 border-t border-slate-200/80">
                    {cleanPhone ? (
                      <>
                        <a
                          href={`tel:+91${cleanPhone}`}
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

                  {isAdmin && (
                    <div className="mt-2.5 flex justify-end gap-2 pt-2 border-t border-dashed border-amber-300">
                      <button
                        type="button"
                        onClick={() => openEditModal(member)}
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-sky-700"
                      >
                        <Edit2 className="w-3 h-3" />
                        {lang === 'hi' ? 'एडिट / फोटो' : 'Edit / Photo'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(member.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-700"
                      >
                        <Trash2 className="w-3 h-3" />
                        {lang === 'hi' ? 'हटाएँ' : 'Delete'}
                      </button>
                    </div>
                  )}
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

      {isModalOpen && editingMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSaveMember}
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl space-y-3"
          >
            <h3 className="text-lg font-bold text-emerald-900">
              {lang === 'hi' ? 'प्रतिनिधि विवरण व फोटो अपडेट करें' : 'Update Member Details'}
            </h3>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  पद (हिंदी में) *
                </label>
                <input
                  type="text"
                  required
                  value={editingMember.roleHi}
                  onChange={(e) => setEditingMember({ ...editingMember, roleHi: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Post (English)
                </label>
                <input
                  type="text"
                  value={editingMember.roleEn}
                  onChange={(e) => setEditingMember({ ...editingMember, roleEn: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  नाम (हिंदी में) *
                </label>
                <input
                  type="text"
                  required
                  value={editingMember.nameHi}
                  onChange={(e) => setEditingMember({ ...editingMember, nameHi: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Name (English)
                </label>
                <input
                  type="text"
                  value={editingMember.nameEn}
                  onChange={(e) => setEditingMember({ ...editingMember, nameEn: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  वार्ड / क्षेत्र
                </label>
                <input
                  type="text"
                  value={editingMember.ward}
                  onChange={(e) => setEditingMember({ ...editingMember, ward: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  मोबाइल नंबर (Contact)
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={editingMember.phone}
                  onChange={(e) =>
                    setEditingMember({ ...editingMember, phone: e.target.value.replace(/\D/g, '') })
                  }
                  placeholder="10 अंकों का नंबर"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                फोटो अपलोड करें (Picture Upload)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:font-semibold file:text-emerald-700"
              />
              {editingMember.photo && (
                <img
                  src={editingMember.photo}
                  alt="Preview"
                  className="mt-2 h-16 w-16 rounded-xl object-cover border"
                />
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-xl bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
              >
                रद्द करें
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                सेव करें
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}
