'use client'

import { useState } from 'react'
import { Camera, ClipboardPen, Loader2 } from 'lucide-react'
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

export function ComplaintSection({ workDone }: { workDone: WorkDone[] }) {
  const { t, pick } = useLang()
  const c = t.complaint
  const [sending, setSending] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const description = String(data.get('description') ?? '').trim()
    const photo = data.get('photo') as File | null

    if (!/^[0-9+ -]{6,15}$/.test(phone)) return toast.error(c.invalidPhone)
    if (photo && photo.size > 0 && !isValidImage(photo)) return toast.error(c.invalidImage)

    setSending(true)
    try {
      const supabase = createClient()
      const photo_url = photo && photo.size > 0 ? await uploadToMedia(supabase, 'complaints', photo) : null
      const { error } = await supabase.from('complaints').insert({ name, phone, description, photo_url })
      if (error) throw error
      toast.success(c.success)
      form.reset()
      setPreview(null)
    } catch {
      toast.error(c.error)
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="complaint" aria-labelledby="complaint-title" className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading id="complaint-title" icon={ClipboardPen} title={c.heading} lead={c.lead} />

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm lg:col-span-2"
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="c-name">{c.name}</Label>
            <Input id="c-name" name="name" required maxLength={100} autoComplete="name" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="c-phone">{c.phone}</Label>
            <Input id="c-phone" name="phone" type="tel" inputMode="tel" required maxLength={15} autoComplete="tel" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="c-desc">{c.description}</Label>
            <Textarea
              id="c-desc"
              name="description"
              required
              minLength={5}
              maxLength={2000}
              rows={5}
              placeholder={c.descriptionPlaceholder}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="c-photo">{c.photo}</Label>
            <label
              htmlFor="c-photo"
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-input bg-muted p-3 text-sm text-muted-foreground hover:bg-secondary"
            >
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview || "/placeholder.svg"} alt="" className="size-14 rounded-md object-cover" />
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
          <Button type="submit" size="lg" disabled={sending} className="mt-2">
            {sending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {sending ? c.sending : c.submit}
          </Button>
        </form>

        <div className="flex flex-col gap-4 lg:col-span-3">
          <h3 className="font-heading text-xl font-bold text-foreground">{c.workHeading}</h3>
          {workDone.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
              {c.noWork}
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {workDone.map((w) => (
                <li key={w.id} className="overflow-hidden rounded-xl border border-border bg-card">
                  <div className="grid grid-cols-2">
                    <BeforeAfter url={w.before_url} label={c.before} tone="before" />
                    <BeforeAfter url={w.after_url} label={c.after} tone="after" />
                  </div>
                  <p className="p-3 font-medium text-foreground">{pick(w, 'title')}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

function BeforeAfter({ url, label, tone }: { url: string | null; label: string; tone: 'before' | 'after' }) {
  return (
    <figure className="relative aspect-[4/3] bg-muted">
      {isMediaUrl(url) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url || "/placeholder.svg"} alt="" loading="lazy" className="size-full object-cover" />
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
