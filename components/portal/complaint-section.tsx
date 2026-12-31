'use client'

import { useState } from 'react'
import {
  Camera,
  ClipboardPen,
  Loader2,
  Search,
  CheckCircle2,
  Clock,
  Copy,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { toast } from 'sonner'
import { useLang } from '@/components/lang-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { createClient } from '@/lib/supabase/client'
import { isMediaUrl, isValidImage, uploadToMedia } from '@/lib/media'
import { SectionHeading } from './section-heading'
import type { WorkDone } from '@/lib/types'

interface TrackedComplaint {
  id: string
  description: string
  status?: string
  resolved?: boolean
  created_at?: string
  photo_url?: string | null
}

export function ComplaintSection({ workDone }: { workDone: WorkDone[] }) {
  const { t, pick, lang } = useLang()
  const c = t.complaint
  const [sending, setSending] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [generatedToken, setGeneratedToken] = useState<string | null>(null)

  // टोकन स्टेटस ट्रैकिंग के लिए स्टेट्स
  const [tokenQuery, setTokenQuery] = useState('')
  const [tracking, setTracking] = useState(false)
  const [trackedData, setTrackedData] = useState<TrackedComplaint | 'NOT_FOUND' | null>(null)

  // मोबाइल पर लंबा न लगे इसलिए Before/After में More बटन
  const [showAllWorks, setShowAllWorks] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const rawDesc = String(data.get('description') ?? '').trim()
    const photo = data.get('photo') as File | null

    if (!/^[0-9+ -]{6,15}$/.test(phone)) return toast.error(c.invalidPhone)
    if (photo && photo.size > 0 && !isValidImage(photo)) return toast.error(c.invalidImage)

    // यूज़र के लिए 4 अंकों का यूनिक टोकन नंबर बनाएँ
    const randomNum = Math.floor(1000 + Math.random() * 9000)
    const token = `BKG-${randomNum}`

    // टोकन को विवरण के साथ सेव करें ताकि आपके /admin में भी दिखे और यूज़र ट्रैक भी कर सके
    const descriptionWithToken = `[Token: ${token}] ${rawDesc}`

    setSending(true)
    try {
      const supabase = createClient()
      const photo_url =
        photo && photo.size > 0 ? await uploadToMedia(supabase, 'complaints', photo) : null

      const { error } = await supabase
        .from('complaints')
        .insert({ name, phone, description: descriptionWithToken, photo_url })

      if (error) throw error

      toast.success(c.success)
      setGeneratedToken(token)
      setTokenQuery(token)
      form.reset()
      setPreview(null)
    } catch {
      toast.error(c.error)
    } finally {
      setSending(false)
    }
  }

  // Supabase डेटाबेस से लाइव स्टेटस (Pending या Resolved) चेक करना
  async function handleTrackStatus(e: React.FormEvent) {
    e.preventDefault()
    const cleanToken = tokenQuery.trim().toUpperCase()
    if (!cleanToken) return

    setTracking(true)
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('complaints')
        .select('id, description, status, resolved, created_at, photo_url')
        .ilike('description', `%[Token: ${cleanToken}]%`)
        .limit(1)
        .maybeSingle()

      if (error || !data) {
        setTrackedData('NOT_FOUND')
      } else {
        setTrackedData(data as TrackedComplaint)
      }
    } catch {
      setTrackedData('NOT_FOUND')
    } finally {
      setTracking(false)
    }
  }

  function copyToken(token: string) {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(token)
      toast.success(
        lang === 'hi'
          ? `टोकन ${token} कॉपी हो गया! इसे सुरक्षित रखें।`
          : `Token ${token} copied!`
      )
    }
  }

  // शुरू में सिर्फ 2 विकास कार्य दिखेंगे, बाकी 'More' दबाने पर
  const visibleWorks = showAllWorks ? workDone : workDone.slice(0, 2)

  return (
    <section id="complaint" aria-labelledby="complaint-title" className="mx-auto max-w-6xl px-4 py-14">
      <SectionHeading id="complaint-title" icon={ClipboardPen} title={c.heading} lead={c.lead} />

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        {/* बायाँ हिस्सा (2 कॉलम): शिकायत फॉर्म + टोकन टिकट + लाइव स्टेटस ट्रैकिंग */}
        <div className="flex flex-col gap-5 lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="c-name">{c.name}</Label>
              <Input id="c-name" name="name" required maxLength={100} autoComplete="name" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="c-phone">{c.phone}</Label>
              <Input
                id="c-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                maxLength={15}
                autoComplete="tel"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="c-desc">{c.description}</Label>
              <Textarea
                id="c-desc"
                name="description"
                required
                minLength={5}
                maxLength={2000}
                rows={4}
                placeholder={c.descriptionPlaceholder}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="c-photo">{c.photo}</Label>
              <label
                htmlFor="c-photo"
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-input bg-muted p-3 text-sm text-muted-foreground hover:bg-secondary"
              >
                {preview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={preview || '/placeholder.svg'}
                    alt=""
                    className="size-14 rounded-md object-cover"
                  />
                ) : (
                  <Camera className="size-6 text-primary" aria-hidden="true" />
                )}
                <span>{c.photoHint}</span>
              </label>
              <input
                id="c-photo"
                name="photo"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  setPreview(f ? URL.createObjectURL(f) : null)
                }}
              />
            </div>
            <Button type="submit" size="lg" disabled={sending} className="mt-1">
              {sending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {sending ? c.sending : c.submit}
            </Button>

            {/* शिकायत दर्ज होने के बाद मिलने वाला यूनिक टोकन बॉक्स */}
            {generatedToken && (
              <div className="mt-2 rounded-xl border-2 border-dashed border-emerald-600 bg-emerald-50 p-3.5 text-center">
                <p className="text-xs font-semibold text-emerald-900">
                  {lang === 'hi'
                    ? '✅ शिकायत सीधे Admin को भेज दी गई है! आपका टोकन नंबर:'
                    : '✅ Sent to Admin! Your Tracking Token:'}
                </p>
                <div className="my-1.5 flex items-center justify-center gap-2">
                  <span className="text-xl font-extrabold tracking-wider text-emerald-800">
                    {generatedToken}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToken(generatedToken)}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <Copy className="size-3" /> Copy
                  </button>
                </div>
                <p className="text-[11px] text-slate-600">
                  {lang === 'hi'
                    ? 'नीचे स्टेटस बॉक्स में यह नंबर डालकर कभी भी प्रगति देखें।'
                    : 'Enter this token below anytime to check live status.'}
                </p>
              </div>
            )}
          </form>

          {/* टोकन से लाइव स्टेटस चेक करने का बॉक्स (नाम और नंबर यहाँ पूरी तरह गुप्त रहेगा) */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
            <h4 className="font-heading text-sm font-bold text-emerald-950 mb-1">
              {lang === 'hi'
                ? '🔍 अपनी शिकायत की स्थिति (Status) जाँचें'
                : '🔍 Track Your Complaint Status'}
            </h4>
            <p className="text-xs text-muted-foreground mb-3">
              {lang === 'hi'
                ? 'टोकन नंबर डालें (आपकी पहचान यहाँ गुप्त रखी गई है)'
                : 'Enter token number (Your personal details remain private)'}
            </p>
            <form onSubmit={handleTrackStatus} className="flex gap-2">
              <Input
                value={tokenQuery}
                onChange={(e) => setTokenQuery(e.target.value)}
                placeholder="BKG-1234"
                className="bg-white uppercase font-semibold"
              />
              <Button type="submit" disabled={tracking} variant="default">
                {tracking ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />}
                <span className="ml-1">{lang === 'hi' ? 'जाँचें' : 'Track'}</span>
              </Button>
            </form>

            {trackedData && trackedData !== 'NOT_FOUND' && (
              <div className="mt-3 rounded-xl border border-emerald-200 bg-white p-3 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{tokenQuery.toUpperCase()}</span>
                  {trackedData.status === 'resolved' || trackedData.resolved ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      <CheckCircle2 className="size-3" />
                      {lang === 'hi' ? 'समाधान हो गया (Resolved)' : 'Resolved'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      <Clock className="size-3" />
                      {lang === 'hi' ? 'समीक्षा / कार्य प्रगति पर (Pending)' : 'Pending / In Progress'}
                    </span>
                  )}
                </div>
                <p className="text-slate-700">
                  {trackedData.description.replace(/^\[Token:\s*BKG-\d+\]\s*/i, '')}
                </p>
                {trackedData.created_at && (
                  <p className="text-[11px] text-muted-foreground">
                    {lang === 'hi' ? 'दर्ज तिथि: ' : 'Submitted: '}
                    {new Date(trackedData.created_at).toLocaleDateString('hi-IN')}
                  </p>
                )}
              </div>
            )}

            {trackedData === 'NOT_FOUND' && (
              <p className="mt-3 rounded-lg bg-red-50 p-2.5 text-xs font-medium text-red-700 border border-red-200">
                {lang === 'hi'
                  ? '❌ यह टोकन नंबर नहीं मिला। कृपया सही टोकन डालें।'
                  : '❌ Token not found. Please verify your token.'}
              </p>
            )}
          </div>
        </div>

        {/* दायाँ हिस्सा (3 कॉलम): Before & After विकास कार्य (2 आइटम के बाद 'More' बटन) */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          <h3 className="font-heading text-xl font-bold text-foreground">{c.workHeading}</h3>
          {workDone.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
              {c.noWork}
            </p>
          ) : (
            <>
              <ul className="flex flex-col gap-4">
                {visibleWorks.map((w) => (
                  <li key={w.id} className="overflow-hidden rounded-xl border border-border bg-card">
                    <div className="grid grid-cols-2">
                      <BeforeAfter url={w.before_url} label={c.before} tone="before" />
                      <BeforeAfter url={w.after_url} label={c.after} tone="after" />
                    </div>
                    <p className="p-3 font-medium text-foreground">{pick(w, 'title')}</p>
                  </li>
                ))}
              </ul>

              {workDone.length > 2 && (
                <button
                  type="button"
                  onClick={() => setShowAllWorks(!showAllWorks)}
                  className="mt-1 w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-600 bg-emerald-50 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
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
                        ? `और पूर्ण कार्य देखें (+${workDone.length - 2} More)`
                        : `View More Works (+${workDone.length - 2} More)`}
                    </>
                  )}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function BeforeAfter({
  url,
  label,
  tone,
}: {
  url: string | null
  label: string
  tone: 'before' | 'after'
}) {
  return (
    <figure className="relative aspect-[4/3] bg-muted">
      {isMediaUrl(url) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url || '/placeholder.svg'}
          alt=""
          loading="lazy"
          className="size-full object-cover"
        />
      )}
      <figcaption
        className={
          tone === 'before'
            ? 'absolute left-2 top-2 rounded bg-foreground/80 px-2 py-0.5 text-xs font-semibold text-background'
            : 'absolute left-2 top-2 rounded bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground'
        }
      >
        {label}
      </figcaption>
    </figure>
  )
}
