'use client'

import { useState, useEffect } from 'react'
import {
  ShieldAlert,
  Search,
  CheckCircle2,
  Clock,
  Copy,
  Lock,
  Unlock,
  ChevronDown,
  ChevronUp,
  Send,
  Trash2,
  Camera,
  X,
} from 'lucide-react'
import { useLang } from '@/components/lang-provider'

interface ComplaintItem {
  token: string
  category: string
  ward: string
  description: string
  photo?: string
  status: string
  date: string
}

interface WorkDoneItem {
  id?: string | number
  title_hi?: string
  title_en?: string
  description_hi?: string
  description_en?: string
  before_url?: string
  after_url?: string
  [key: string]: unknown
}

const SAMPLE_COMPLAINTS: Record<string, ComplaintItem> = {
  'BKG-101': {
    token: 'BKG-101',
    category: 'सड़क व नाली (Road & Drainage)',
    ward: 'वार्ड नं. 03',
    description: 'मुख्य गली की नाली जाम है और पानी सड़क पर बह रहा है।',
    status: 'जाँच चल रही है',
    date: '30/12/2026',
  },
  'BKG-102': {
    token: 'BKG-102',
    category: 'स्ट्रीट लाइट (Street Light)',
    ward: 'वार्ड नं. 01',
    description: 'चौक के पास सोलर स्ट्रीट लाइट खराब है।',
    status: 'समाधान हो गया',
    date: '28/12/2026',
  },
}

export function ComplaintSection({ workDone = [] }: { workDone?: WorkDoneItem[] }) {
  const { lang } = useLang()

  const [category, setCategory] = useState('सड़क मरम्मत (Road Repair)')
  const [ward, setWard] = useState('')
  const [description, setDescription] = useState('')
  const [photo, setPhoto] = useState<string>('')
  const [generatedToken, setGeneratedToken] = useState<string | null>(null)

  const [searchToken, setSearchToken] = useState('')
  const [trackedResult, setTrackedResult] = useState<ComplaintItem | 'NOT_FOUND' | null>(null)

  const [complaints, setComplaints] = useState<Record<string, ComplaintItem>>(SAMPLE_COMPLAINTS)
  const [isAdmin, setIsAdmin] = useState(false)
  const [showAllWorks, setShowAllWorks] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('bkg_portal_complaints_v2')
    if (saved) {
      try {
        setComplaints(JSON.parse(saved))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  const saveComplaints = (updated: Record<string, ComplaintItem>) => {
    setComplaints(updated)
    try {
      localStorage.setItem('bkg_portal_complaints_v2', JSON.stringify(updated))
    } catch (e) {
      console.error('Storage limit exceeded', e)
    }
  }

  // फोटो को कंप्रेस करके सेव करने का फंक्शन ताकि फोन पर तेज़ चले
  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const maxWidth = 700
        const scale = Math.min(1, maxWidth / img.width)
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        const ctx = canvas.getContext('2d')
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height)
        setPhoto(canvas.toDataURL('image/jpeg', 0.7))
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault()
    if (!description.trim()) return

    const randomCode = Math.floor(1000 + Math.random() * 9000)
    const newToken = `BKG-${randomCode}`

    const newEntry: ComplaintItem = {
      token: newToken,
      category,
      ward: ward.trim() || 'भिखारीघाट',
      description: description.trim(),
      photo: photo || undefined,
      status: 'शिकायत दर्ज हो गई है (समीक्षा में)',
      date: new Date().toLocaleDateString('hi-IN'),
    }

    const updated = { ...complaints, [newToken]: newEntry }
    saveComplaints(updated)
    setGeneratedToken(newToken)
    setSearchToken(newToken)
    setTrackedResult(newEntry)
    setWard('')
    setDescription('')
    setPhoto('')
  }

  const handleCopyToken = (token: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(token)
      alert(
        lang === 'hi'
          ? `टोकन नंबर ${token} कॉपी हो गया! इसे सुरक्षित रखें।`
          : `Token ${token} copied! Keep it safe to track status.`
      )
    }
  }

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = searchToken.trim().toUpperCase()
    if (!clean) return
    if (complaints[clean]) {
      setTrackedResult(complaints[clean])
    } else {
      setTrackedResult('NOT_FOUND')
    }
  }

  const toggleAdmin = () => {
    if (!isAdmin) {
      const pass = prompt(
        lang === 'hi'
          ? 'एडमिन पासवर्ड डालें (डिफ़ॉल्ट: 1234):'
          : 'Enter Admin Password (Default: 1234):'
      )
      if (pass === '1234') setIsAdmin(true)
      else if (pass !== null) alert(lang === 'hi' ? 'गलत पासवर्ड!' : 'Wrong Password!')
    } else {
      setIsAdmin(false)
    }
  }

  const handleStatusChange = (token: string, newStatus: string) => {
    const updated = {
      ...complaints,
      [token]: {
        ...complaints[token],
        status: newStatus,
        date: new Date().toLocaleDateString('hi-IN'),
      },
    }
    saveComplaints(updated)
    if (trackedResult && trackedResult !== 'NOT_FOUND' && trackedResult.token === token) {
      setTrackedResult(updated[token])
    }
  }

  const handleDeleteComplaint = (token: string) => {
    if (confirm(lang === 'hi' ? 'इस शिकायत को हटाएँ?' : 'Delete this complaint?')) {
      const copy = { ...complaints }
      delete copy[token]
      saveComplaints(copy)
    }
  }

  const visibleWorks = showAllWorks ? workDone : workDone.slice(0, 4)

  return (
    <section id="complaints" className="border-b border-emerald-100 bg-[#F4F7F5] py-10">
      <div className="mx-auto max-w-6xl px-4 space-y-8">
        <div className="rounded-2xl border border-emerald-200/80 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 mb-1">
                <ShieldAlert className="size-3.5" />
                <span>{lang === 'hi' ? '100% गुप्त पहचान सुरक्षा' : '100% Anonymous & Secure'}</span>
              </div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                {lang === 'hi'
                  ? 'ग्राम समस्या शिकायत एवं लाइव स्टेटस ट्रैकिंग'
                  : 'Village Grievance & Live Status Tracking'}
              </h2>
            </div>

            <button
              type="button"
              onClick={toggleAdmin}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold border transition ${
                isAdmin
                  ? 'bg-amber-400 text-slate-950 border-amber-500'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
            >
              {isAdmin ? <Unlock className="size-3.5" /> : <Lock className="size-3.5" />}
              {isAdmin
                ? lang === 'hi'
                  ? 'एडिट बंद करें'
                  : 'Exit Admin'
                : lang === 'hi'
                ? 'एडमिन अपडेट'
                : 'Admin Update'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* बायाँ हिस्सा: नई शिकायत + फोटो अपलोड + टोकन जनरेटर */}
            <div className="rounded-2xl border border-emerald-100 bg-[#F7FBF8] p-4 sm:p-5">
              <h3 className="font-bold text-base sm:text-lg text-emerald-950 mb-1">
                {lang === 'hi' ? '1. नई शिकायत दर्ज करें' : '1. Submit a New Complaint'}
              </h3>
              <p className="text-xs text-slate-600 mb-4">
                {lang === 'hi'
                  ? 'आपका नाम या मोबाइल नंबर नहीं लिया जाएगा। सबमिट करते ही टोकन नंबर मिलेगा।'
                  : 'No name or phone required. Receive an instant tracking token upon submission.'}
              </p>

              <form onSubmit={handleSubmitComplaint} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {lang === 'hi' ? 'समस्या का प्रकार' : 'Issue Category'}
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:border-emerald-600"
                    >
                      <option value="सड़क मरम्मत (Road Repair)">सड़क मरम्मत (Road Repair)</option>
                      <option value="नाली निर्माण / सफाई (Drainage)">नाली निर्माण / सफाई (Drainage)</option>
                      <option value="स्ट्रीट लाइट / बिजली (Street Light)">स्ट्रीट लाइट / बिजली</option>
                      <option value="सरकारी योजना सहायता (Schemes)">सरकारी योजना सहायता</option>
                      <option value="आपसी विवाद समाधान (Dispute)">आपसी विवाद समाधान</option>
                      <option value="अन्य समस्या (Other)">अन्य समस्या</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {lang === 'hi' ? 'वार्ड नंबर / टोला' : 'Ward No. / Area'}
                    </label>
                    <input
                      type="text"
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      placeholder={lang === 'hi' ? 'जैसे: वार्ड 04, मंदिर के पास' : 'e.g. Ward 04'}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'hi' ? 'समस्या का पूरा विवरण *' : 'Describe the Issue *'}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'अपनी समस्या विस्तार से लिखें ताकि समाधान जल्दी हो सके...'
                        : 'Write details of your issue...'
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:border-emerald-600"
                  />
                </div>

                {/* फोटो अपलोड बॉक्स (Camera या Gallery से) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'hi' ? 'समस्या की फोटो अपलोड करें (वैकल्पिक)' : 'Upload Issue Photo (Optional)'}
                  </label>

                  {!photo ? (
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-emerald-400 bg-white py-3 px-4 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 transition">
                      <Camera className="size-4 text-emerald-700" />
                      <span>
                        {lang === 'hi'
                          ? 'फोटो खींचें या गैलरी से चुनें (Upload Photo)'
                          : 'Take Photo or Choose from Gallery'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoSelect}
                        className="hidden"
                      />
                    </label>
                  ) : (
                    <div className="relative w-fit rounded-xl border border-emerald-300 bg-white p-1.5">
                      <img
                        src={photo}
                        alt="Uploaded Preview"
                        className="h-28 w-44 rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setPhoto('')}
                        className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-red-600 text-white shadow"
                        title="Remove Photo"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 py-2.5 px-5 text-sm font-semibold text-white hover:bg-emerald-800 transition shadow-sm"
                >
                  <Send className="size-4" />
                  {lang === 'hi' ? 'शिकायत दर्ज करें और टोकन पाएँ' : 'Submit & Get Token'}
                </button>
              </form>

              {generatedToken && (
                <div className="mt-4 rounded-xl border-2 border-dashed border-emerald-600 bg-emerald-50 p-3.5 text-center">
                  <p className="text-xs font-semibold text-emerald-900">
                    {lang === 'hi'
                      ? '✅ शिकायत दर्ज हो गई! आपका टोकन नंबर:'
                      : '✅ Complaint Registered! Your Token:'}
                  </p>
                  <div className="my-1.5 flex items-center justify-center gap-2">
                    <span className="text-xl font-extrabold tracking-wider text-emerald-800">
                      {generatedToken}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyToken(generatedToken)}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      <Copy className="size-3" /> Copy
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    {lang === 'hi'
                      ? 'इस नंबर को नोट कर लें—दाईं तरफ डालकर कभी भी लाइव स्थिति देखें।'
                      : 'Save this token to check live progress anytime.'}
                  </p>
                </div>
              )}
            </div>

            {/* दायाँ हिस्सा: टोकन नंबर से लाइव स्टेटस ट्रैक करें */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-1">
                  {lang === 'hi' ? '2. शिकायत की लाइव स्थिति (Status) देखें' : '2. Track Live Complaint Status'}
                </h3>
                <p className="text-xs text-slate-600 mb-4">
                  {lang === 'hi'
                    ? 'अपना टोकन नंबर डालें (उदाहरण: BKG-101 या अपना नया टोकन डालें)'
                    : 'Enter your token number (e.g. BKG-101)'}
                </p>

                <form onSubmit={handleTrack} className="flex gap-2">
                  <input
                    type="text"
                    value={searchToken}
                    onChange={(e) => setSearchToken(e.target.value)}
                    placeholder="BKG-101"
                    className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold uppercase outline-none focus:border-emerald-600"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 transition"
                  >
                    <Search className="size-4" />
                    {lang === 'hi' ? 'स्टेटस देखें' : 'Track'}
                  </button>
                </form>

                {trackedResult && trackedResult !== 'NOT_FOUND' && (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2">
                    <div className="flex items-center justify-between border-b border-emerald-200/80 pb-2">
                      <span className="text-xs font-extrabold text-emerald-950">
                        टोकन: {trackedResult.token}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {trackedResult.status.includes('समाधान') ? (
                          <CheckCircle2 className="size-3" />
                        ) : (
                          <Clock className="size-3" />
                        )}
                        {trackedResult.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700">
                      <strong>श्रेणी:</strong> {trackedResult.category} ({trackedResult.ward})
                    </p>
                    <p className="text-xs text-slate-700">
                      <strong>विवरण:</strong> {trackedResult.description}
                    </p>
                    {trackedResult.photo && (
                      <div className="pt-1">
                        <img
                          src={trackedResult.photo}
                          alt="Complaint Evidence"
                          className="h-32 w-full max-w-xs rounded-lg border border-emerald-200 object-cover"
                        />
                      </div>
                    )}
                    <p className="text-[11px] text-slate-500">
                      अंतिम अपडेट: {trackedResult.date} • पहचान 100% गुप्त
                    </p>
                  </div>
                )}

                {trackedResult === 'NOT_FOUND' && (
                  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                    {lang === 'hi'
                      ? '❌ यह टोकन नंबर नहीं मिला। कृपया सही टोकन डालें (जैसे BKG-101)।'
                      : '❌ Token not found. Please check your token number.'}
                  </div>
                )}
              </div>

              {isAdmin && (
                <div className="mt-5 border-t border-dashed border-amber-400 pt-4">
                  <h4 className="text-xs font-bold text-amber-900 mb-2.5">
                    🛠️ एडमिन पैनल: सभी शिकायतों का स्टेटस बदलें
                  </h4>
                  <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                    {Object.values(complaints)
                      .reverse()
                      .map((c) => (
                        <div
                          key={c.token}
                          className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs space-y-1.5"
                        >
                          <div className="flex items-center justify-between font-bold text-slate-800">
                            <span>
                              {c.token} • {c.ward}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleDeleteComplaint(c.token)}
                              className="text-red-600 hover:text-red-800"
                              title="Delete"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                          <p className="text-slate-600 line-clamp-2">{c.description}</p>
                          {c.photo && (
                            <img
                              src={c.photo}
                              alt="Uploaded"
                              className="h-20 w-32 rounded-md border object-cover"
                            />
                          )}
                          <select
                            value={c.status}
                            onChange={(e) => handleStatusChange(c.token, e.target.value)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-emerald-900"
                          >
                            <option value="शिकायत दर्ज हो गई है (समीक्षा में)">
                              शिकायत दर्ज हो गई है (समीक्षा में)
                            </option>
                            <option value="जाँच चल रही है">जाँच चल रही है</option>
                            <option value="कार्य प्रगति पर है">कार्य प्रगति पर है</option>
                            <option value="समाधान हो गया">समाधान हो गया</option>
                          </select>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* नीचे: पूर्ण हुए विकास कार्य (4 आइटम के बाद 'More' बटन के साथ) */}
        {workDone && workDone.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 mb-4">
              {lang === 'hi'
                ? '✅ समाधान व पूर्ण हुए ग्राम कार्य (Completed Works)'
                : '✅ Resolved & Completed Village Works'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleWorks.map((item, idx) => (
                <div
                  key={item.id ?? idx}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAF9] p-3 shadow-2xs"
                >
                  {(item.after_url || item.before_url) && (
                    <img
                      src={String(item.after_url || item.before_url)}
                      alt={String(item.title_hi || 'Work')}
                      className="h-32 w-full rounded-lg object-cover mb-2.5"
                    />
                  )}
                  <h4 className="font-bold text-sm text-slate-900 line-clamp-2">
                    {lang === 'hi'
                      ? String(item.title_hi || item.title_en || 'विकास कार्य')
                      : String(item.title_en || item.title_hi || 'Development Work')}
                  </h4>
                  {(item.description_hi || item.description_en) && (
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {lang === 'hi'
                        ? String(item.description_hi || '')
                        : String(item.description_en || '')}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {workDone.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllWorks(!showAllWorks)}
                className="mt-4 w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-600 bg-emerald-50 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
              >
                {showAllWorks ? (
                  <>
                    <ChevronUp className="size-4" />
                    {lang === 'hi' ? 'कम कार्य दिखाएँ (Show Less)' : 'Show Less'}
                  </>
                ) : (
                  <>
                    <ChevronDown className="size-4" />
                    {lang === 'hi'
                      ? `और पूर्ण कार्य देखें (+${workDone.length - 4} More)`
                      : `View More Works (+${workDone.length - 4} More)`}
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
