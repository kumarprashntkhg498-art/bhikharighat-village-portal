'use client'

import { useState, useEffect } from 'react'
import {
  Sprout,
  FileCheck2,
  HeartPulse,
  Phone,
  MessageCircle,
  ExternalLink,
  Plus,
  Trash2,
  Lock,
  Unlock,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from 'lucide-react'
import { useLang } from '@/components/lang-provider'

interface LocalContact {
  id: string
  category: 'service' | 'blood'
  titleHi: string
  titleEn: string
  personHi: string
  personEn: string
  badge: string
  phone: string
}

const DEFAULT_CONTACTS: LocalContact[] = [
  {
    id: 's1',
    category: 'service',
    titleHi: 'बिजली मिस्त्री (Lineman)',
    titleEn: 'Village Electrician',
    personHi: 'विद्युत उपकेंद्र अलौली / भिखारीघाट',
    personEn: 'Power Sub-Station Alauli',
    badge: '24x7 बिजली',
    phone: '1912',
  },
  {
    id: 's2',
    category: 'service',
    titleHi: 'आपातकालीन एम्बुलेंस सेवा',
    titleEn: 'Emergency Ambulance',
    personHi: 'सदर अस्पताल खगड़िया / अलौली',
    personEn: 'Sadar Hospital Khagaria',
    badge: 'मुफ़्त सेवा',
    phone: '102',
  },
  {
    id: 's3',
    category: 'service',
    titleHi: 'कृषि एवं खाद-बीज सलाह',
    titleEn: 'Agri & Seed Guidance',
    personHi: 'प्रशांत कुमार (AgriWithPrashant)',
    personEn: 'Prashant Kumar (AgriWithPrashant)',
    badge: 'खेती सलाह',
    phone: '',
  },
  {
    id: 'b1',
    category: 'blood',
    titleHi: 'आपातकालीन रक्तदाता',
    titleEn: 'Emergency Blood Donor',
    personHi: 'प्रशांत कुमार (भिखारीघाट)',
    personEn: 'Prashant Kumar (Bhikharighat)',
    badge: 'O+ Positive',
    phone: '',
  },
]

export function VillageServicesSection() {
  const { lang } = useLang()
  const [activeTab, setActiveTab] = useState<'kisan' | 'rtps' | 'emergency'>('kisan')
  const [contacts, setContacts] = useState<LocalContact[]>(DEFAULT_CONTACTS)
  const [showAllEmergency, setShowAllEmergency] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // नया नंबर या रक्तदाता जोड़ने के लिए फॉर्म स्टेट्स
  const [newCat, setNewCat] = useState<'service' | 'blood'>('service')
  const [newTitle, setNewTitle] = useState('')
  const [newPerson, setNewPerson] = useState('')
  const [newBadge, setNewBadge] = useState('')
  const [newPhone, setNewPhone] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('bkg_village_services_v1')
    if (saved) {
      try {
        setContacts(JSON.parse(saved))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  const saveContacts = (updated: LocalContact[]) => {
    setContacts(updated)
    localStorage.setItem('bkg_village_services_v1', JSON.stringify(updated))
  }

  const handleAdminToggle = () => {
    if (!isAdmin) {
      const pass = prompt(lang === 'hi' ? 'एडमिन पासवर्ड दर्ज करें:' : 'Enter Admin Password:')
      if (pass === '@8930') setIsAdmin(true)
      else if (pass !== null) alert(lang === 'hi' ? 'गलत पासवर्ड!' : 'Incorrect Password!')
    } else {
      setIsAdmin(false)
    }
  }

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPerson.trim() || !newPhone.trim()) return

    const item: LocalContact = {
      id: Date.now().toString(),
      category: newCat,
      titleHi: newCat === 'blood' ? 'आपातकालीन रक्तदाता' : newTitle.trim() || 'ग्राम सेवा',
      titleEn: newCat === 'blood' ? 'Blood Donor' : newTitle.trim() || 'Village Service',
      personHi: newPerson.trim(),
      personEn: newPerson.trim(),
      badge: newBadge.trim() || (newCat === 'blood' ? 'Blood Donor' : 'Available'),
      phone: newPhone.replace(/\D/g, ''),
    }

    saveContacts([item, ...contacts])
    setNewTitle('')
    setNewPerson('')
    setNewBadge('')
    setNewPhone('')
    setIsModalOpen(false)
  }

  const handleDelete = (id: string) => {
    if (confirm(lang === 'hi' ? 'इसे सूची से हटाएँ?' : 'Remove from list?')) {
      saveContacts(contacts.filter((c) => c.id !== id))
    }
  }

  const rtpsServices = [
    {
      nameHi: 'जाति, आय एवं निवास प्रमाण-पत्र (RTPS)',
      nameEn: 'Caste, Income & Residence Certificate',
      docsHi: 'आवश्यक कागज़: आधार कार्ड, स्व-घोषणा पत्र व पासपोर्ट फोटो',
      docsEn: 'Docs: Aadhaar Card, Self-Declaration & Photo',
      url: 'https://' + 'serviceonline.bihar.gov.' + 'in/',
    },
    {
      nameHi: 'जमीन की रसीद एवं दाखिल-खारिज (Bihar Bhumi)',
      nameEn: 'Land Receipt & Mutation (Dakhil-Kharij)',
      docsHi: 'आवश्यक कागज़: केवाला/खतियान, जमाबंदी नंबर व आधार कार्ड',
      docsEn: 'Docs: Land Deed, Jamabandi No. & Aadhaar',
      url: 'https://' + 'biharbhumi.bihar.gov.' + 'in/',
    },
    {
      nameHi: 'नया राशन कार्ड व नाम जोड़ने हेतु आवेदन',
      nameEn: 'New Ration Card & Member Addition',
      docsHi: 'आवश्यक कागज़: सभी सदस्यों का आधार, बैंक पासबुक व निवास प्रमाण',
      docsEn: 'Docs: Family Aadhaar, Bank Passbook & Residence Cert.',
      url: 'https://' + 'epds.bihar.gov.' + 'in/',
    },
    {
      nameHi: 'वृद्धा, विधवा एवं दिव्यांग पेंशन योजना',
      nameEn: 'Old Age, Widow & Disability Pension',
      docsHi: 'आवश्यक कागज़: आधार कार्ड, बैंक खाता व आयु प्रमाण पत्र',
      docsEn: 'Docs: Aadhaar Card, Bank Account & Age Proof',
      url: 'https://' + 'www.sspmis.bihar.gov.' + 'in/',
    },
  ]

  const visibleContacts = showAllEmergency ? contacts : contacts.slice(0, 4)

  return (
    <section id="village-help" className="border-t border-emerald-100 bg-[#F4F7F5] py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-2xl border border-emerald-200/80 bg-white p-4 sm:p-6 shadow-sm">
          {/* शीर्षक और 3 टैब बटन */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                {lang === 'hi'
                  ? 'ग्रामीण सहायता केंद्र (किसान, कागज़ात व इमरजेंसी)'
                  : 'Rural Help Center (Farmers, Certificates & Emergency)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {lang === 'hi'
                  ? 'खेती-मंडी भाव, घर बैठे सरकारी प्रमाण-पत्र और गाँव की आपातकालीन सेवाओं की पूरी जानकारी'
                  : 'Mandi rates, online Bihar certificates, and emergency village contacts'}
              </p>
            </div>

            {/* गुप्त एडमिन लॉक बटन (@8930) */}
            {activeTab === 'emergency' && (
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <Plus className="size-3.5" />
                    {lang === 'hi' ? 'नंबर / रक्तदाता जोड़ें' : 'Add Contact'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleAdminToggle}
                  title="Admin"
                  className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold border transition ${
                    isAdmin
                      ? 'bg-amber-400 text-slate-950 border-amber-500'
                      : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-700'
                  }`}
                >
                  {isAdmin ? <Unlock className="size-3.5" /> : <Lock className="size-3.5" />}
                </button>
              </div>
            )}
          </div>

          {/* 3 मुख्य टैब्स */}
          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F4F7F5] p-1.5 mb-6">
            <button
              type="button"
              onClick={() => setActiveTab('kisan')}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-xs sm:text-sm font-bold transition ${
                activeTab === 'kisan'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              <Sprout className="size-4 shrink-0" />
              <span>{lang === 'hi' ? 'किसान व मंडी' : 'Kisan & Mandi'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('rtps')}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-xs sm:text-sm font-bold transition ${
                activeTab === 'rtps'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              <FileCheck2 className="size-4 shrink-0" />
              <span>{lang === 'hi' ? 'RTPS कागज़ात' : 'RTPS Docs'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('emergency')}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-xs sm:text-sm font-bold transition ${
                activeTab === 'emergency'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              <HeartPulse className="size-4 shrink-0" />
              <span>{lang === 'hi' ? 'इमरजेंसी व खून' : 'Emergency & Blood'}</span>
            </button>
          </div>

          {/* टैब 1: किसान व मंडी भाव केंद्र */}
          {activeTab === 'kisan' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-emerald-200 bg-[#F7FBF8] p-4">
                  <span className="inline-block rounded-full bg-emerald-700/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 mb-1.5">
                    🌽 मक्का व गेहूँ सलाह
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-1">
                    {lang === 'hi' ? 'रबी व खरीफ फसल प्रबंधन' : 'Rabi & Kharif Crop Care'}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'hi'
                      ? 'मक्का में फॉल आर्मीवर्म कीट की रोकथाम और सिंचाई के सही समय पर संतुलित यूरिया व पोटाश का प्रयोग करें। मिट्टी जाँच के बाद ही खाद डालें।'
                      : 'Use balanced urea and potash at the right irrigation stage and protect maize from fall armyworm.'}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-[#F7FBF8] p-4">
                  <span className="inline-block rounded-full bg-emerald-700/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 mb-1.5">
                    🚜 सरकारी कृषि अनुदान
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-1">
                    {lang === 'hi' ? 'डीज़ल अनुदान, बीज व कृषि यंत्र' : 'Diesel Subsidy, Seeds & Tools'}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    {lang === 'hi'
                      ? 'बिहार कृषि विभाग (DBT Agriculture) से अनुदानित बीज, पंपसेट और फसल सहायता के लिए ऑनलाइन आवेदन करें।'
                      : 'Apply online for subsidized seeds, pump sets, and crop assistance via Bihar DBT Agriculture.'}
                  </p>
                  <a
                    href={'https://' + 'dbtagriculture.bihar.gov.' + 'in/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                  >
                    <span>DBT Agriculture पोर्टल खोलें</span>
                    <ExternalLink className="size-3" />
                  </a>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-[#F7FBF8] p-4">
                  <span className="inline-block rounded-full bg-emerald-700/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 mb-1.5">
                    📈 आज का मंडी भाव
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-1">
                    {lang === 'hi' ? 'खगड़िया व बिहार मंडी लाइव रेट' : 'Khagaria & Bihar Mandi Rates'}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    {lang === 'hi'
                      ? 'मक्का, गेहूँ, धान, सरसों और सब्जियों के ताज़ा सरकारी मंडी भाव सीधे भारत सरकार के Agmarknet पोर्टल पर देखें।'
                      : 'Check daily mandi prices for maize, wheat, paddy, and vegetables on Agmarknet.'}
                  </p>
                  <a
                    href={'https://' + 'agmarknet.gov.' + 'in/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                  >
                    <span>लाइव मंडी भाव देखें (Agmarknet)</span>
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* टैब 2: RTPS बिहार प्रमाण-पत्र व जमीन रसीद गाइड */}
          {activeTab === 'rtps' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {rtpsServices.map((srv, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAF9] p-4"
                >
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-1.5">
                      {lang === 'hi' ? srv.nameHi : srv.nameEn}
                    </h3>
                    <p className="flex items-start gap-1.5 text-xs text-slate-600 mb-3">
                      <CheckCircle2 className="size-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{lang === 'hi' ? srv.docsHi : srv.docsEn}</span>
                    </p>
                  </div>
                  <a
                    href={srv.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition"
                  >
                    <span>{lang === 'hi' ? 'ऑनलाइन आवेदन / जाँच करें' : 'Apply / Check Online'}</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* टैब 3: इमरजेंसी सेवाएँ व रक्तदाता सूची (Blood Group Directory) */}
          {activeTab === 'emergency' && (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {visibleContacts.map((item) => {
                  const cleanPhone = item.phone.replace(/\D/g, '')
                  const waUrl = 'https://' + 'wa.' + 'me/91' + cleanPhone

                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAF9] p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              item.category === 'blood'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {item.badge}
                          </span>
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          )}
                        </div>
                        <h3 className="font-bold text-sm text-slate-900">
                          {lang === 'hi' ? item.titleHi : item.titleEn}
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {lang === 'hi' ? item.personHi : item.personEn}
                        </p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex gap-2">
                        {cleanPhone ? (
                          <>
                            <a
                              href={`tel:${cleanPhone}`}
                              className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-700 py-1.5 px-2.5 text-xs font-semibold text-white hover:bg-emerald-800"
                            >
                              <Phone className="size-3.5" />
                              {cleanPhone.length <= 4 ? cleanPhone : lang === 'hi' ? 'कॉल' : 'Call'}
                            </a>
                            {cleanPhone.length >= 10 && (
                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl border border-emerald-700 bg-white py-1.5 px-2.5 text-xs font-semibold text-emerald-800"
                              >
                                <MessageCircle className="size-3.5" />
                                WhatsApp
                              </a>
                            )}
                          </>
                        ) : (
                          <span className="text-[11px] text-slate-400">
                            {lang === 'hi' ? 'नंबर जल्द जुड़ेगा' : 'Number coming soon'}
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {contacts.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllEmergency(!showAllEmergency)}
                  className="mt-4 w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-600 bg-emerald-50 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
                >
                  {showAllEmergency ? (
                    <>
                      <ChevronUp className="size-4" />
                      {lang === 'hi' ? 'कम दिखाएँ (Show Less)' : 'Show Less'}
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-4" />
                      {lang === 'hi'
                        ? `और सेवाएँ व रक्तदाता देखें (+${contacts.length - 4} More)`
                        : `View More (+${contacts.length - 4} More)`}
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* एडमिन द्वारा नया नंबर या रक्तदाता जोड़ने का पॉपअप */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleAddContact}
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl space-y-3"
          >
            <h3 className="text-lg font-bold text-emerald-900">
              {lang === 'hi' ? 'इमरजेंसी सेवा या रक्तदाता जोड़ें' : 'Add Service or Blood Donor'}
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">प्रकार चुनें</label>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as 'service' | 'blood')}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="service">ग्राम सेवा (बिजली मिस्त्री, डॉक्टर, खाद दुकान आदि)</option>
                <option value="blood">रक्तदाता (Emergency Blood Donor)</option>
              </select>
            </div>

            {newCat === 'service' && (
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="सेवा का नाम (जैसे: बिजली मिस्त्री / पशु डॉक्टर)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            )}

            <input
              type="text"
              required
              value={newPerson}
              onChange={(e) => setNewPerson(e.target.value)}
              placeholder="व्यक्ति का नाम व वार्ड (जैसे: राहुल कुमार, वार्ड 05)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={newBadge}
                onChange={(e) => setNewBadge(e.target.value)}
                placeholder={newCat === 'blood' ? 'ब्लड ग्रुप (जैसे: O+, B+)' : 'विशेषता (जैसे: 24x7)'}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="tel"
                required
                maxLength={10}
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="10 अंकों का मोबाइल नंबर"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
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
                className="rounded-xl bg-emerald-700 px-5 py-2 text-xs font-semibold text-white"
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
