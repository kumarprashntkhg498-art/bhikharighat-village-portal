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
  Edit2,
  Store,
} from 'lucide-react'
import { useLang } from '@/components/lang-provider'

interface MandiRate {
  id: string
  district: 'Khagaria' | 'Begusarai' | 'Saharsa'
  cropHi: string
  cropEn: string
  marketHi: string
  marketEn: string
  minPrice: string
  maxPrice: string
  modalPrice: string
  date: string
}

interface MandiTrader {
  id: string
  nameHi: string
  nameEn: string
  cropsHi: string
  cropsEn: string
  locationHi: string
  locationEn: string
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

const DEFAULT_TRADERS: MandiTrader[] = [
  {
    id: 'tr-1',
    nameHi: 'पंकज साह (Pankaj Sah)',
    nameEn: 'Pankaj Sah',
    cropsHi: 'अनाज एवं तिलहन: मक्का, गेहूँ, धान व सरसों/तेलहन',
    cropsEn: 'Cereal & Oilseed: Maize, Wheat, Paddy & Oilseeds',
    locationHi: 'भिखारीघाट (स्थानीय खरीद एवं मंडी भाव संपर्क)',
    locationEn: 'Bhikharighat (Local Grain & Oilseed Buyer)',
    phone: '8404861677',
  },
]

const DEFAULT_REGIONAL_MANDI: MandiRate[] = [
  {
    id: 'khg-1',
    district: 'Khagaria',
    cropHi: 'मक्का (Maize)',
    cropEn: 'Maize',
    marketHi: 'खगड़िया मंडी',
    marketEn: 'Khagaria Mandi',
    minPrice: '₹ 2,160',
    maxPrice: '₹ 2,340',
    modalPrice: '₹ 2,265',
    date: 'आज का भाव',
  },
  {
    id: 'khg-2',
    district: 'Khagaria',
    cropHi: 'गेहूँ (Wheat)',
    cropEn: 'Wheat',
    marketHi: 'खगड़िया मंडी',
    marketEn: 'Khagaria Mandi',
    minPrice: '₹ 2,390',
    maxPrice: '₹ 2,560',
    modalPrice: '₹ 2,480',
    date: 'आज का भाव',
  },
  {
    id: 'khg-3',
    district: 'Khagaria',
    cropHi: 'धान (Paddy)',
    cropEn: 'Paddy (Common)',
    marketHi: 'खगड़िया / अलौली',
    marketEn: 'Khagaria / Alauli',
    minPrice: '₹ 2,220',
    maxPrice: '₹ 2,380',
    modalPrice: '₹ 2,300',
    date: 'आज का भाव',
  },
  {
    id: 'khg-4',
    district: 'Khagaria',
    cropHi: 'सरसों / तिलहन (Oilseed)',
    cropEn: 'Mustard / Oilseed',
    marketHi: 'खगड़िया मंडी',
    marketEn: 'Khagaria Mandi',
    minPrice: '₹ 5,400',
    maxPrice: '₹ 5,850',
    modalPrice: '₹ 5,650',
    date: 'आज का भाव',
  },
  {
    id: 'beg-1',
    district: 'Begusarai',
    cropHi: 'मक्का (Maize)',
    cropEn: 'Maize',
    marketHi: 'बेगूसराय मंडी',
    marketEn: 'Begusarai Mandi',
    minPrice: '₹ 2,180',
    maxPrice: '₹ 2,360',
    modalPrice: '₹ 2,280',
    date: 'आज का भाव',
  },
  {
    id: 'beg-2',
    district: 'Begusarai',
    cropHi: 'गेहूँ (Wheat)',
    cropEn: 'Wheat',
    marketHi: 'बेगूसराय मंडी',
    marketEn: 'Begusarai Mandi',
    minPrice: '₹ 2,400',
    maxPrice: '₹ 2,580',
    modalPrice: '₹ 2,495',
    date: 'आज का भाव',
  },
  {
    id: 'sah-1',
    district: 'Saharsa',
    cropHi: 'मक्का (Maize)',
    cropEn: 'Maize',
    marketHi: 'सहरसा मंडी',
    marketEn: 'Saharsa Mandi',
    minPrice: '₹ 2,140',
    maxPrice: '₹ 2,320',
    modalPrice: '₹ 2,240',
    date: 'आज का भाव',
  },
  {
    id: 'sah-2',
    district: 'Saharsa',
    cropHi: 'धान (Paddy)',
    cropEn: 'Paddy (Common)',
    marketHi: 'सहरसा मंडी',
    marketEn: 'Saharsa Mandi',
    minPrice: '₹ 2,240',
    maxPrice: '₹ 2,410',
    modalPrice: '₹ 2,325',
    date: 'आज का भाव',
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

  const [selectedDistrict, setSelectedDistrict] = useState<'ALL' | 'Khagaria' | 'Begusarai' | 'Saharsa'>('ALL')
  const [mandiRates, setMandiRates] = useState<MandiRate[]>(DEFAULT_REGIONAL_MANDI)
  const [traders, setTraders] = useState<MandiTrader[]>(DEFAULT_TRADERS)
  const [isLiveSynced, setIsLiveSynced] = useState(false)
  const [lastUpdatedDate, setLastUpdatedDate] = useState<string>('')
  const [mandiSearch, setMandiSearch] = useState('')
  const [showAllMandi, setShowAllMandi] = useState(false)
  const [editingRate, setEditingRate] = useState<MandiRate | null>(null)
  const [addingTrader, setAddingTrader] = useState(false)

  const [trName, setTrName] = useState('')
  const [trCrops, setTrCrops] = useState('')
  const [trLocation, setTrLocation] = useState('')
  const [trPhone, setTrPhone] = useState('')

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

    const savedRates = localStorage.getItem('bkg_regional_mandi_v2')
    if (savedRates) {
      try {
        setMandiRates(JSON.parse(savedRates))
      } catch (e) {
        console.error(e)
      }
    }

    const savedTraders = localStorage.getItem('bkg_mandi_traders_v1')
    if (savedTraders) {
      try {
        setTraders(JSON.parse(savedTraders))
      } catch (e) {
        console.error(e)
      }
    }

    async function autoFetchRegionalMandi() {
      try {
        const res = await fetch('/api/mandi')
        const data = await res.json()

        if (Array.isArray(data?.records) && data.records.length > 0) {
          const matched: MandiRate[] = data.records
            .filter((rec: Record<string, string>) => {
              const d = (rec.district || '').toLowerCase()
              return d.includes('khagaria') || d.includes('begusarai') || d.includes('saharsa')
            })
            .map((rec: Record<string, string>, idx: number) => {
              const dLower = (rec.district || '').toLowerCase()
              const dist: 'Khagaria' | 'Begusarai' | 'Saharsa' = dLower.includes('begusarai')
                ? 'Begusarai'
                : dLower.includes('saharsa')
                ? 'Saharsa'
                : 'Khagaria'

              return {
                id: `gov-${idx}`,
                district: dist,
                cropHi: `${rec.commodity} (${rec.variety || 'सामान्य'})`,
                cropEn: `${rec.commodity} (${rec.variety || 'Common'})`,
                marketHi: `${rec.market} (${rec.district})`,
                marketEn: `${rec.market} (${rec.district})`,
                minPrice: `₹ ${rec.min_price}`,
                maxPrice: `₹ ${rec.max_price}`,
                modalPrice: `₹ ${rec.modal_price}`,
                date: rec.arrival_date || todayStr,
              }
            })

          if (matched.length > 0) {
            setMandiRates(matched)
            setIsLiveSynced(true)
            if (matched[0]?.date) setLastUpdatedDate(matched[0].date)
          }
        }
      } catch (e) {
        console.error('Regional mandi auto sync:', e)
      }
    }

    autoFetchRegionalMandi()

    const savedContacts = localStorage.getItem('bkg_village_services_v1')
    if (savedContacts) {
      try {
        setContacts(JSON.parse(savedContacts))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  const saveMandiRates = (updated: MandiRate[]) => {
    setMandiRates(updated)
    localStorage.setItem('bkg_regional_mandi_v2', JSON.stringify(updated))
  }

  const saveTraders = (updated: MandiTrader[]) => {
    setTraders(updated)
    localStorage.setItem('bkg_mandi_traders_v1', JSON.stringify(updated))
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

  const handleSaveRate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingRate || !editingRate.cropHi.trim()) return

    const exists = mandiRates.some((r) => r.id === editingRate.id)
    const updated = exists
      ? mandiRates.map((r) => (r.id === editingRate.id ? editingRate : r))
      : [editingRate, ...mandiRates]

    saveMandiRates(updated)
    setEditingRate(null)
  }

  const handleSaveTrader = (e: React.FormEvent) => {
    e.preventDefault()
    if (!trName.trim() || !trPhone.trim()) return

    const item: MandiTrader = {
      id: Date.now().toString(),
      nameHi: trName.trim(),
      nameEn: trName.trim(),
      cropsHi: trCrops.trim() || 'मक्का, गेहूँ, धान एवं तिलहन',
      cropsEn: trCrops.trim() || 'Maize, Wheat, Paddy & Oilseeds',
      locationHi: trLocation.trim() || 'भिखारीघाट',
      locationEn: trLocation.trim() || 'Bhikharighat',
      phone: trPhone.replace(/\D/g, ''),
    }

    saveTraders([...traders, item])
    setTrName('')
    setTrCrops('')
    setTrLocation('')
    setTrPhone('')
    setAddingTrader(false)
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

  const filteredMandi = mandiRates.filter((r) => {
    if (selectedDistrict !== 'ALL' && r.district !== selectedDistrict) return false
    if (!mandiSearch.trim()) return true
    const q = mandiSearch.toLowerCase()
    return (
      r.cropHi.toLowerCase().includes(q) ||
      r.cropEn.toLowerCase().includes(q) ||
      r.marketHi.toLowerCase().includes(q)
    )
  })

  const visibleMandi = showAllMandi || mandiSearch.trim() ? filteredMandi : filteredMandi.slice(0, 5)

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
                  ? 'ग्रामीण सहायता केंद्र (दैनिक मंडी भाव, बिहार सेवाएँ व इमरजेंसी)'
                  : 'Rural Help Center (Daily Mandi Rates, Bihar Services & Emergency)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {lang === 'hi'
                  ? 'बिना किसी लॉगिन के खगड़िया, बेगूसराय व सहरसा मंडी के आज के भाव और खरीद संपर्क यहीं देखें'
                  : 'No login required: Today’s Khagaria, Begusarai & Saharsa mandi rates & buyer contact right here'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isAdmin && activeTab === 'kisan' && (
                <>
                  <button
                    type="button"
                    onClick={() => setAddingTrader(true)}
                    className="inline-flex items-center gap-1 rounded-xl bg-sky-700 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-800"
                  >
                    <Plus className="size-3.5" />
                    {lang === 'hi' ? 'व्यापारी जोड़ें' : 'Add Buyer'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingRate({
                        id: Date.now().toString(),
                        district: selectedDistrict === 'ALL' ? 'Khagaria' : selectedDistrict,
                        cropHi: '',
                        cropEn: '',
                        marketHi: 'खगड़िया मंडी',
                        marketEn: 'Khagaria Mandi',
                        minPrice: '₹ ',
                        maxPrice: '₹ ',
                        modalPrice: '₹ ',
                        date: lastUpdatedDate || 'आज का भाव',
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <Plus className="size-3.5" />
                    {lang === 'hi' ? 'फसल भाव जोड़ें' : 'Add Rate'}
                  </button>
                </>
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

          {/* टैब 1: सीधे वेबसाइट पर दैनिक मंडी भाव की पूरी टेबल + पंकज साह संपर्क */}
          {activeTab === 'kisan' && (
            <div className="space-y-5">
              {/* जिला चुनने के 4 बटन + लाइव तारीख बैज */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'ALL', labelHi: 'सभी (खगड़िया, बेगूसराय, सहरसा)', labelEn: 'All 3 Districts' },
                    { id: 'Khagaria', labelHi: '📍 खगड़िया मंडी', labelEn: '📍 Khagaria' },
                    { id: 'Begusarai', labelHi: '📍 बेगूसराय मंडी', labelEn: '📍 Begusarai' },
                    { id: 'Saharsa', labelHi: '📍 सहरसा मंडी', labelEn: '📍 Saharsa' },
                  ].map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setSelectedDistrict(d.id as 'ALL' | 'Khagaria' | 'Begusarai' | 'Saharsa')
                        setShowAllMandi(false)
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition ${
                        selectedDistrict === d.id
                          ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                          : 'bg-[#F8FAF9] text-slate-700 border-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      {lang === 'hi' ? d.labelHi : d.labelEn}
                    </button>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-800 border border-emerald-200">
                  <RefreshCw className="size-3" />
                  {isLiveSynced
                    ? `Live: ${lastUpdatedDate}`
                    : `${lang === 'hi' ? 'अपडेट' : 'Updated'}: ${lastUpdatedDate}`}
                </span>
              </div>

              {/* फसल सर्च बॉक्स */}
              <div className="relative">
                <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={mandiSearch}
                  onChange={(e) => setMandiSearch(e.target.value)}
                  placeholder={
                    lang === 'hi'
                      ? 'यहीं फसल खोजें (जैसे: मक्का, गेहूँ, धान, सरसों, तिलहन)...'
                      : 'Search crop right here (e.g. Maize, Wheat, Paddy, Oilseed)...'
                  }
                  className="w-full rounded-xl border border-slate-300 bg-[#F8FAF9] pl-9 pr-3 py-2 text-xs sm:text-sm outline-none focus:border-emerald-600"
                />
              </div>

              {/* दैनिक मंडी भाव की पूरी टेबल (बिना किसी बाहरी साइट पर गए) */}
              <div className="overflow-x-auto rounded-2xl border border-emerald-200 shadow-2xs">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-emerald-800 text-white">
                      <th className="p-3">{lang === 'hi' ? 'फसल (Commodity)' : 'Commodity'}</th>
                      <th className="p-3">{lang === 'hi' ? 'मंडी / जिला' : 'Mandi / District'}</th>
                      <th className="p-3">{lang === 'hi' ? 'न्यूनतम (Min/Qtl)' : 'Min / Qtl'}</th>
                      <th className="p-3">{lang === 'hi' ? 'अधिकतम (Max/Qtl)' : 'Max / Qtl'}</th>
                      <th className="p-3">{lang === 'hi' ? 'आज का भाव (Modal)' : 'Today Rate'}</th>
                      {isAdmin && <th className="p-3">Edit</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {visibleMandi.map((rate) => (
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
                        {isAdmin && (
                          <td className="p-3 flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingRate(rate)}
                              className="rounded bg-sky-600 p-1 text-white"
                            >
                              <Edit2 className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => saveMandiRates(mandiRates.filter((r) => r.id !== rate.id))}
                              className="rounded bg-red-600 p-1 text-white"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {!mandiSearch.trim() && filteredMandi.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowAllMandi(!showAllMandi)}
                  className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-600 bg-emerald-50 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
                >
                  {showAllMandi ? (
                    <>
                      <ChevronUp className="size-4" />
                      {lang === 'hi' ? 'कम फसलें दिखाएँ (Show Less)' : 'Show Less'}
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-4" />
                      {lang === 'hi'
                        ? `और फसलों के भाव देखें (+${filteredMandi.length - 5} More)`
                        : `View All Mandi Rates (+${filteredMandi.length - 5} More)`}
                    </>
                  )}
                </button>
              )}

              {/* अनाज एवं तिलहन (Maize, Wheat, Dhan, Oilseed) मंडी भाव व बिक्री संपर्क */}
              <div className="rounded-2xl border border-emerald-200 bg-[#F7FBF8] p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Store className="size-4 text-emerald-800" />
                  <h3 className="font-bold text-sm sm:text-base text-emerald-950">
                    {lang === 'hi'
                      ? 'अनाज एवं तिलहन (मक्का, गेहूँ, धान, तेलहन) भाव व बिक्री संपर्क'
                      : 'Cereal & Oilseed (Maize, Wheat, Paddy, Oilseed) Mandi Contact'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {traders.map((tr) => {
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
                              {lang === 'hi' ? tr.locationHi : tr.locationEn}
                            </span>
                            {isAdmin && tr.id !== 'tr-1' && (
                              <button
                                type="button"
                                onClick={() => saveTraders(traders.filter((x) => x.id !== tr.id))}
                                className="text-red-600"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            )}
                          </div>
                          <p className="font-bold text-base text-slate-900 mt-1">
                            {lang === 'hi' ? tr.nameHi : tr.nameEn}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {lang === 'hi' ? tr.cropsHi : tr.cropsEn}
                          </p>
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

      {/* एडमिन द्वारा मंडी भाव एडिट करने का पॉपअप */}
      {editingRate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSaveRate}
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl space-y-3"
          >
            <h3 className="text-lg font-bold text-emerald-900">मंडी भाव अपडेट करें</h3>
            <select
              value={editingRate.district}
              onChange={(e) =>
                setEditingRate({
                  ...editingRate,
                  district: e.target.value as 'Khagaria' | 'Begusarai' | 'Saharsa',
                })
              }
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="Khagaria">खगड़िया (Khagaria)</option>
              <option value="Begusarai">बेगूसराय (Begusarai)</option>
              <option value="Saharsa">सहरसा (Saharsa)</option>
            </select>
            <input
              type="text"
              required
              value={editingRate.cropHi}
              onChange={(e) =>
                setEditingRate({ ...editingRate, cropHi: e.target.value, cropEn: e.target.value })
              }
              placeholder="फसल का नाम (जैसे: मक्का / गेहूँ)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={editingRate.marketHi}
              onChange={(e) =>
                setEditingRate({ ...editingRate, marketHi: e.target.value, marketEn: e.target.value })
              }
              placeholder="मंडी का नाम (जैसे: खगड़िया मंडी)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={editingRate.minPrice}
                onChange={(e) => setEditingRate({ ...editingRate, minPrice: e.target.value })}
                placeholder="न्यूनतम ₹"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={editingRate.maxPrice}
                onChange={(e) => setEditingRate({ ...editingRate, maxPrice: e.target.value })}
                placeholder="अधिकतम ₹"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                value={editingRate.modalPrice}
                onChange={(e) => setEditingRate({ ...editingRate, modalPrice: e.target.value })}
                placeholder="औसत भाव ₹"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingRate(null)}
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

      {/* नया व्यापारी जोड़ने का पॉपअप */}
      {addingTrader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSaveTrader}
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl space-y-3"
          >
            <h3 className="text-lg font-bold text-emerald-900">नया फसल खरीद / व्यापारी संपर्क जोड़ें</h3>
            <input
              type="text"
              required
              value={trName}
              onChange={(e) => setTrName(e.target.value)}
              placeholder="व्यापारी का नाम (जैसे: पंकज साह)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={trCrops}
              onChange={(e) => setTrCrops(e.target.value)}
              placeholder="फसलें (जैसे: मक्का, गेहूँ, धान एवं तिलहन)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={trLocation}
                onChange={(e) => setTrLocation(e.target.value)}
                placeholder="स्थान (जैसे: भिखारीघाट)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="tel"
                required
                maxLength={10}
                value={trPhone}
                onChange={(e) => setTrPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="10 अंकों का नंबर"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAddingTrader(false)}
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
