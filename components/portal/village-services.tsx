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
  Search,
  RefreshCw,
  Store,
  Edit2,
} from 'lucide-react'
import { useLang } from '@/components/lang-provider'

interface GovtMandiRate {
  id: string
  district: string
  cropHi: string
  cropEn: string
  marketHi: string
  marketEn: string
  minPrice: string
  maxPrice: string
  modalPrice: string
  date: string
}

interface LocalBuyer {
  id: string
  districtHi: string
  districtEn: string
  nameHi: string
  nameEn: string
  cropsHi: string
  cropsEn: string
  todayRateNote: string
  phone: string
}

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

const DEFAULT_BUYERS: LocalBuyer[] = [
  {
    id: 'tr-1',
    districtHi: 'खगड़िया (भिखारीघाट)',
    districtEn: 'Khagaria (Bhikharighat)',
    nameHi: 'पंकज साह (Pankaj Sah)',
    nameEn: 'Pankaj Sah',
    cropsHi: 'मक्का, गेहूँ, धान एवं सरसों/तिलहन (Cereal & Oilseed)',
    cropsEn: 'Maize, Wheat, Paddy & Oilseeds',
    todayRateNote: 'ताज़ा खरीद भाव जानने हेतु सीधे कॉल करें',
    phone: '8404861677',
  },
]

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

  // भाग 1: खगड़िया, बेगूसराय व सहरसा स्थानीय खरीद एवं मंडी संपर्क
  const [buyers, setBuyers] = useState<LocalBuyer[]>(DEFAULT_BUYERS)
  const [editingBuyer, setEditingBuyer] = useState<LocalBuyer | null>(null)

  // भाग 2: भारत सरकार (Agmarknet) लाइव बिहार मंडी भाव
  const [govtRates, setGovtRates] = useState<GovtMandiRate[]>([])
  const [loadingGovt, setLoadingGovt] = useState(true)
  const [isLiveSynced, setIsLiveSynced] = useState(false)
  const [lastUpdatedDate, setLastUpdatedDate] = useState<string>('')
  const [mandiSearch, setMandiSearch] = useState('')
  const [showAllGovt, setShowAllGovt] = useState(false)

  // भाग 3: इमरजेंसी व रक्तदाता
  const [contacts, setContacts] = useState<LocalContact[]>(DEFAULT_CONTACTS)
  const [showAllEmergency, setShowAllEmergency] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [newCat, setNewCat] = useState<'service' | 'blood'>('service')
  const [newTitle, setNewTitle] = useState('')
  const [newPerson, setNewPerson] = useState('')
  const [newBadge, setNewBadge] = useState('')
  const [newPhone, setNewPhone] = useState('')

  useEffect(() => {
    const todayStr = new Date().toLocaleDateString('hi-IN')
    setLastUpdatedDate(todayStr)

    const savedBuyers = localStorage.getItem('bkg_local_buyers_v2')
    if (savedBuyers) {
      try {
        setBuyers(JSON.parse(savedBuyers))
      } catch (e) {
        console.error(e)
      }
    }

    async function fetchOfficialBiharMandi() {
      setLoadingGovt(true)
      try {
        const publicKey = '579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b'
        const apiUrl =
          'https://' +
          'api.data.gov.' +
          `in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=${publicKey}&format=json&filters[state]=Bihar&limit=200`

        const res = await fetch(apiUrl)
        const data = await res.json()

        if (Array.isArray(data?.records) && data.records.length > 0) {
          const allBihar: GovtMandiRate[] = data.records.map(
            (rec: Record<string, string>, idx: number) => ({
              id: `gov-${idx}`,
              district: (rec.district || '').trim(),
              cropHi: `${rec.commodity} (${rec.variety || 'सामान्य'})`,
              cropEn: `${rec.commodity} (${rec.variety || 'Common'})`,
              marketHi: `${rec.market}, ${rec.district}`,
              marketEn: `${rec.market}, ${rec.district}`,
              minPrice: `₹ ${rec.min_price}`,
              maxPrice: `₹ ${rec.max_price}`,
              modalPrice: `₹ ${rec.modal_price}`,
              date: rec.arrival_date || todayStr,
            })
          )
          setGovtRates(allBihar)
          setIsLiveSynced(true)
          if (allBihar[0]?.date) setLastUpdatedDate(allBihar[0].date)
        }
      } catch (e) {
        console.error('Official govt mandi sync:', e)
      } finally {
        setLoadingGovt(false)
      }
    }

    fetchOfficialBiharMandi()

    const savedContacts = localStorage.getItem('bkg_village_services_v1')
    if (savedContacts) {
      try {
        setContacts(JSON.parse(savedContacts))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  const saveBuyers = (updated: LocalBuyer[]) => {
    setBuyers(updated)
    localStorage.setItem('bkg_local_buyers_v2', JSON.stringify(updated))
  }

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

  const handleSaveBuyer = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingBuyer || !editingBuyer.nameHi.trim() || !editingBuyer.phone.trim()) return

    const exists = buyers.some((b) => b.id === editingBuyer.id)
    const updated = exists
      ? buyers.map((b) => (b.id === editingBuyer.id ? editingBuyer : b))
      : [...buyers, editingBuyer]

    saveBuyers(updated)
    setEditingBuyer(null)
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

  const handleDeleteContact = (id: string) => {
    if (confirm(lang === 'hi' ? 'इसे सूची से हटाएँ?' : 'Remove from list?')) {
      saveContacts(contacts.filter((c) => c.id !== id))
    }
  }

  const filteredGovt = govtRates.filter((r) => {
    if (!mandiSearch.trim()) return true
    const q = mandiSearch.toLowerCase()
    return (
      r.cropHi.toLowerCase().includes(q) ||
      r.cropEn.toLowerCase().includes(q) ||
      r.marketHi.toLowerCase().includes(q) ||
      r.district.toLowerCase().includes(q)
    )
  })

  const visibleGovt = showAllGovt || mandiSearch.trim() ? filteredGovt : filteredGovt.slice(0, 8)

  const rtpsServices = [
    {
      nameHi: 'MeriPehchaan — एक लॉगिन से सभी बिहार सरकारी सेवाएँ',
      nameEn: 'MeriPehchaan — Single Login for All Bihar Services',
      docsHi: 'राशन कार्ड, दाखिल-खारिज, RTPS और भू-समाधान के लिए एक ही सरकारी पोर्टल',
      docsEn: 'Single window access for Ration Card, Mutation, RTPS & Bhu Samadhan',
      url: 'https://' + 'meripehchaan.gov.' + 'in/',
    },
    {
      nameHi: 'जाति, आय एवं निवास प्रमाण-पत्र (RTPS ServicePlus)',
      nameEn: 'Caste, Income & Residence Certificate (RTPS)',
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
      nameHi: 'भू-समाधान बिहार (जमीन विवाद समाधान पोर्टल)',
      nameEn: 'Bhu Samadhan Bihar (Land Dispute Portal)',
      docsHi: 'जमीन अतिक्रमण या सीमा विवाद की ऑनलाइन शिकायत व स्थिति देखें',
      docsEn: 'Online grievance and status for land disputes in Bihar',
      url: 'https://' + 'bhusamadhan.bihar.gov.' + 'in/',
    },
    {
      nameHi: 'नया राशन कार्ड व नाम जोड़ने हेतु आवेदन (EPDS)',
      nameEn: 'New Ration Card & Member Addition (EPDS)',
      docsHi: 'आवश्यक कागज़: सभी सदस्यों का आधार, बैंक पासबुक व निवास प्रमाण',
      docsEn: 'Docs: Family Aadhaar, Bank Passbook & Residence Cert.',
      url: 'https://' + 'epds.bihar.gov.' + 'in/',
    },
    {
      nameHi: 'वृद्धा, विधवा एवं दिव्यांग पेंशन योजना (SSPMIS)',
      nameEn: 'Old Age, Widow & Disability Pension (SSPMIS)',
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
          {/* शीर्षक और गुप्त एडमिन लॉक (@8930) */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                {lang === 'hi'
                  ? 'ग्रामीण सहायता केंद्र (मंडी भाव, बिहार सेवाएँ व इमरजेंसी)'
                  : 'Rural Help Center (Mandi Rates, Bihar Services & Emergency)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {lang === 'hi'
                  ? 'खगड़िया, बेगूसराय व सहरसा खरीद संपर्क और भारत सरकार (Agmarknet) का लाइव बिहार मंडी डेटा'
                  : 'Khagaria, Begusarai & Saharsa buyer contacts + Auto live Agmarknet Bihar mandi rates'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isAdmin && activeTab === 'kisan' && (
                <button
                  type="button"
                  onClick={() =>
                    setEditingBuyer({
                      id: Date.now().toString(),
                      districtHi: 'खगड़िया / बेगूसराय / सहरसा',
                      districtEn: 'Khagaria / Begusarai / Saharsa',
                      nameHi: '',
                      nameEn: '',
                      cropsHi: 'मक्का, गेहूँ, धान एवं तिलहन',
                      cropsEn: 'Maize, Wheat, Paddy & Oilseeds',
                      todayRateNote: '',
                      phone: '',
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  <Plus className="size-3.5" />
                  {lang === 'hi' ? 'मंडी व्यापारी / भाव जोड़ें' : 'Add Mandi Buyer'}
                </button>
              )}
              {isAdmin && activeTab === 'emergency' && (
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
              <span>{lang === 'hi' ? 'दैनिक मंडी भाव' : 'Daily Mandi'}</span>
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
              <span>{lang === 'hi' ? 'बिहार सेवाएँ' : 'Bihar Services'}</span>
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

          {/* टैब 1: खगड़िया, बेगूसराय व सहरसा संपर्क + सरकारी लाइव बिहार मंडी भाव */}
          {activeTab === 'kisan' && (
            <div className="space-y-6">
              {/* भाग A: खगड़िया, बेगूसराय व सहरसा क्षेत्रीय मंडी एवं खरीद संपर्क */}
              <div className="rounded-2xl border border-emerald-200 bg-[#F7FBF8] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Store className="size-4 text-emerald-800" />
                    <h3 className="font-bold text-sm sm:text-base text-emerald-950">
                      {lang === 'hi'
                        ? 'खगड़िया, बेगूसराय व सहरसा — अनाज एवं तिलहन (मक्का, गेहूँ, धान, तेलहन) खरीद संपर्क'
                        : 'Khagaria, Begusarai & Saharsa — Cereal & Oilseed Buyer Contact'}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {buyers.map((tr) => {
                    const cleanPhone = tr.phone.replace(/\D/g, '')
                    const waUrl = 'https://' + 'wa.' + 'me/91' + cleanPhone
                    return (
                      <div
                        key={tr.id}
                        className="flex flex-col justify-between rounded-xl border border-emerald-300 bg-white p-3.5 shadow-2xs"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                              {lang === 'hi' ? tr.districtHi : tr.districtEn}
                            </span>
                            {isAdmin && (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setEditingBuyer(tr)}
                                  className="text-sky-700 hover:text-sky-900"
                                >
                                  <Edit2 className="size-3.5" />
                                </button>
                                {tr.id !== 'tr-1' && (
                                  <button
                                    type="button"
                                    onClick={() => saveBuyers(buyers.filter((x) => x.id !== tr.id))}
                                    className="text-red-600"
                                  >
                                    <Trash2 className="size-3.5" />
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                          <p className="font-bold text-base text-slate-900 mt-1">
                            {lang === 'hi' ? tr.nameHi : tr.nameEn}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {lang === 'hi' ? tr.cropsHi : tr.cropsEn}
                          </p>
                          {tr.todayRateNote && (
                            <p className="mt-1.5 inline-block rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-bold text-amber-950">
                              {tr.todayRateNote}
                            </p>
                          )}
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-2">
                          <a
                            href={`tel:${cleanPhone}`}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 py-2 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
                          >
                            <Phone className="size-3.5" />
                            <span>
                              {lang === 'hi' ? `कॉल करें (${tr.phone})` : `Call (${tr.phone})`}
                            </span>
                          </a>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1 rounded-xl border border-emerald-700 bg-white py-2 px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                          >
                            <MessageCircle className="size-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    )
                  })}

                  {/* सरकारी मंडी व किसान हेल्पलाइन कार्ड */}
                  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                    <div>
                      <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                        {lang === 'hi' ? 'आधिकारिक सरकारी मंडी हेल्पलाइन' : 'Official Govt Mandi Helplines'}
                      </span>
                      <p className="font-bold text-sm text-slate-900 mt-1">
                        {lang === 'hi'
                          ? 'राष्ट्रीय कृषि बाज़ार (e-NAM) व किसान कॉल सेंटर'
                          : 'e-NAM Mandi & Kisan Call Center'}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {lang === 'hi'
                          ? 'सरकारी मंडी भाव व MSP खरीद की जानकारी हेतु निःशुल्क कॉल करें।'
                          : 'Toll-free support for official mandi rates & MSP procurement.'}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap gap-2">
                      <a
                        href="tel:18002700224"
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-slate-900 py-2 px-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        <Phone className="size-3.5" />
                        <span>e-NAM: 1800-270-0224</span>
                      </a>
                      <a
                        href="tel:18001801551"
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-50 py-2 px-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                      >
                        <Phone className="size-3.5" />
                        <span>किसान: 1800-180-1551</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* भाग B: भारत सरकार (Agmarknet) लाइव बिहार मंडी भाव (100% Real Auto Daily) */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-sm sm:text-base text-slate-900">
                    {lang === 'hi'
                      ? '📊 भारत सरकार (Agmarknet) लाइव बिहार मंडी भाव (दैनिक ऑटो अपडेट)'
                      : '📊 Govt of India (Agmarknet) Live Bihar Mandi Rates'}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 border border-emerald-200">
                    <RefreshCw className="size-3" />
                    {isLiveSynced
                      ? `Official Live: ${lastUpdatedDate}`
                      : `Agmarknet: ${lastUpdatedDate}`}
                  </span>
                </div>

                <div className="relative">
                  <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={mandiSearch}
                    onChange={(e) => setMandiSearch(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'बिहार की मंडी या फसल खोजें (जैसे: Maize, Wheat, Paddy, Mustard, Purnia, Patna)...'
                        : 'Search Bihar mandi or crop (e.g. Maize, Wheat, Paddy, Purnia)...'
                    }
                    className="w-full rounded-xl border border-slate-300 bg-[#F8FAF9] pl-9 pr-3 py-2 text-xs sm:text-sm outline-none focus:border-emerald-600"
                  />
                </div>

                {loadingGovt ? (
                  <div className="rounded-2xl border border-emerald-100 bg-[#F8FAF9] py-8 text-center text-xs sm:text-sm text-slate-600">
                    {lang === 'hi'
                      ? 'भारत सरकार (Agmarknet) से बिहार की लाइव मंडियों के असली भाव लोड हो रहे हैं...'
                      : 'Loading real official Agmarknet Bihar mandi rates...'}
                  </div>
                ) : visibleGovt.length > 0 ? (
                  <>
                    <div className="overflow-x-auto rounded-2xl border border-emerald-200 shadow-2xs">
                      <table className="w-full border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-emerald-800 text-white">
                            <th className="p-3">{lang === 'hi' ? 'फसल (Commodity)' : 'Commodity'}</th>
                            <th className="p-3">{lang === 'hi' ? 'मंडी / जिला' : 'Mandi / District'}</th>
                            <th className="p-3">{lang === 'hi' ? 'न्यूनतम (Min/Qtl)' : 'Min / Qtl'}</th>
                            <th className="p-3">{lang === 'hi' ? 'अधिकतम (Max/Qtl)' : 'Max / Qtl'}</th>
                            <th className="p-3">{lang === 'hi' ? 'सरकारी भाव (Modal)' : 'Official Rate'}</th>
                            <th className="p-3">{lang === 'hi' ? 'तारीख' : 'Date'}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                          {visibleGovt.map((rate) => (
                            <tr key={rate.id} className="hover:bg-emerald-50/50">
                              <td className="p-3 font-bold text-slate-900">
                                {lang === 'hi' ? rate.cropHi : rate.cropEn}
                              </td>
                              <td className="p-3 text-slate-600">
                                {lang === 'hi' ? rate.marketHi : rate.marketEn}
                              </td>
                              <td className="p-3 text-slate-700">{rate.minPrice}</td>
                              <td className="p-3 font-semibold text-emerald-800">{rate.maxPrice}</td>
                              <td className="p-3 font-extrabold text-emerald-700">{rate.modalPrice}</td>
                              <td className="p-3 text-xs text-slate-500">{rate.date}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {!mandiSearch.trim() && filteredGovt.length > 8 && (
                      <button
                        type="button"
                        onClick={() => setShowAllGovt(!showAllGovt)}
                        className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-600 bg-emerald-50 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
                      >
                        {showAllGovt ? (
                          <>
                            <ChevronUp className="size-4" />
                            {lang === 'hi' ? 'कम मंडियाँ दिखाएँ (Show Less)' : 'Show Less'}
                          </>
                        ) : (
                          <>
                            <ChevronDown className="size-4" />
                            {lang === 'hi'
                              ? `बिहार की सभी लाइव मंडियों के भाव देखें (+${filteredGovt.length - 8} More)`
                              : `View All Live Bihar Mandi Rates (+${filteredGovt.length - 8} More)`}
                          </>
                        )}
                      </button>
                    )}
                  </>
                ) : (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-center text-xs text-amber-900">
                    {lang === 'hi'
                      ? 'अभी सरकारी सर्वर अपडेट हो रहा है—ताज़ा भाव के लिए ऊपर पंकज साह (भिखारीघाट) से सीधे बात करें।'
                      : 'Official server updating—contact Pankaj Sah (Bhikharighat) above for today’s rate.'}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* टैब 2: बिहार की प्रमुख सेवाएँ एक ही जगह */}
          {activeTab === 'rtps' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {rtpsServices.map((srv, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAF9] p-4"
                >
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 mb-1.5">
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
                    <span>{lang === 'hi' ? 'सीधे पोर्टल खोलें' : 'Open Direct Portal'}</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* टैब 3: इमरजेंसी सेवाएँ व रक्तदाता सूची */}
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
                              onClick={() => handleDeleteContact(item.id)}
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

      {/* एडमिन द्वारा व्यापारी या आज का पक्का भाव अपडेट करने का पॉपअप */}
      {editingBuyer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSaveBuyer}
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl space-y-3"
          >
            <h3 className="text-lg font-bold text-emerald-900">मंडी व्यापारी व आज का पक्का भाव अपडेट करें</h3>
            <input
              type="text"
              required
              value={editingBuyer.districtHi}
              onChange={(e) =>
                setEditingBuyer({
                  ...editingBuyer,
                  districtHi: e.target.value,
                  districtEn: e.target.value,
                })
              }
              placeholder="जिला / मंडी (जैसे: खगड़िया / बेगूसराय / सहरसा)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={editingBuyer.nameHi}
              onChange={(e) =>
                setEditingBuyer({ ...editingBuyer, nameHi: e.target.value, nameEn: e.target.value })
              }
              placeholder="व्यापारी का नाम (जैसे: पंकज साह)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={editingBuyer.cropsHi}
              onChange={(e) =>
                setEditingBuyer({ ...editingBuyer, cropsHi: e.target.value, cropsEn: e.target.value })
              }
              placeholder="फसलें (जैसे: मक्का, गेहूँ, धान एवं तिलहन)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={editingBuyer.todayRateNote}
              onChange={(e) => setEditingBuyer({ ...editingBuyer, todayRateNote: e.target.value })}
              placeholder="आज का पक्का भाव (जैसे: मक्का ₹2280/क्विंटल, गेहूँ ₹2480)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="tel"
              required
              maxLength={10}
              value={editingBuyer.phone}
              onChange={(e) =>
                setEditingBuyer({ ...editingBuyer, phone: e.target.value.replace(/\D/g, '') })
              }
              placeholder="10 अंकों का मोबाइल नंबर"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingBuyer(null)}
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

      {/* नया इमरजेंसी नंबर या रक्तदाता जोड़ने का पॉपअप */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleAddContact}
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl space-y-3"
          >
            <h3 className="text-lg font-bold text-emerald-900">
              {lang === 'hi' ? 'इमरजेंसी सेवा या रक्तदाता जोड़ें' : 'Add Service or Blood Donor'}
            </h3>

            <select
              value={newCat}
              onChange={(e) => setNewCat(e.target.value as 'service' | 'blood')}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="service">ग्राम सेवा (बिजली मिस्त्री, डॉक्टर, खाद दुकान आदि)</option>
              <option value="blood">रक्तदाता (Emergency Blood Donor)</option>
            </select>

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
