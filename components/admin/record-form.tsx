'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { createClient } from '@/lib/supabase/client'
import { MAX_UPLOAD_BYTES, isMediaUrl, uploadToMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

export type Field = {
  key: string
  label: string
  type: 'text' | 'textarea' | 'number' | 'url' | 'select' | 'bool' | 'image' | 'pdf'
  options?: { value: string; label: string }[]
  required?: boolean
  wide?: boolean
}

export function RecordForm({
  fields,
  initial,
  folder,
  onSubmit,
  onCancel,
  submitLabel = 'Save',
}: {
  fields: Field[]
  initial: Record<string, unknown>
  folder: string
  onSubmit: (values: Record<string, unknown>) => Promise<void>
  onCancel?: () => void
  submitLabel?: string
}) {
  const [values, setValues] = useState<Record<string, unknown>>(() =>
    Object.fromEntries(fields.map((f) => [f.key, initial[f.key] ?? (f.type === 'bool' ? false : '')])),
  )
  const [files, setFiles] = useState<Record<string, File | null>>({})
  const [saving, setSaving] = useState(false)

  const set = (key: string, v: unknown) => setValues((s) => ({ ...s, [key]: v }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const supabase = createClient()
      const out: Record<string, unknown> = {}
      for (const f of fields) {
        let v = values[f.key]
        const file = files[f.key]
        if (file) {
          if (file.size > MAX_UPLOAD_BYTES) throw new Error('File is larger than 15 MB')
          v = await uploadToMedia(supabase, folder, file)
        }
        if (f.type === 'number') v = Number(v)
        if ((f.type === 'image' || f.type === 'pdf') && v === '') v = null
        if (f.type === 'pdf' && f.required && !v) throw new Error(`${f.label} is required`)
        out[f.key] = v
      }
      await onSubmit(out)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-xl border border-primary/30 bg-card p-4 shadow-sm md:grid-cols-2">
      {fields.map((f) => {
        const id = `f-${f.key}`
        const v = values[f.key]
        return (
          <div key={f.key} className={cn('flex flex-col gap-2', (f.wide || f.type === 'textarea') && 'md:col-span-2')}>
            {f.type === 'bool' ? (
              <label className="flex items-center gap-2 text-sm font-medium">
                <input type="checkbox" checked={Boolean(v)} onChange={(e) => set(f.key, e.target.checked)} className="size-4 accent-primary" />
                {f.label}
              </label>
            ) : (
              <Label htmlFor={id}>
                {f.label}
                {f.required && <span className="text-destructive"> *</span>}
              </Label>
            )}

            {f.type === 'text' && (
              <Input id={id} value={String(v ?? '')} required={f.required} onChange={(e) => set(f.key, e.target.value)} />
            )}
            {f.type === 'url' && (
              <Input id={id} type="url" value={String(v ?? '')} required={f.required} onChange={(e) => set(f.key, e.target.value)} />
            )}
            {f.type === 'number' && (
              <Input id={id} type="number" value={String(v ?? 0)} required={f.required} onChange={(e) => set(f.key, e.target.value)} />
            )}
            {f.type === 'textarea' && (
              <Textarea id={id} rows={3} value={String(v ?? '')} required={f.required} onChange={(e) => set(f.key, e.target.value)} />
            )}
            {f.type === 'select' && (
              <select
                id={id}
                value={String(v ?? '')}
                onChange={(e) => set(f.key, e.target.value)}
                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
              >
                {f.options?.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            )}
            {(f.type === 'image' || f.type === 'pdf') && (
              <div className="flex flex-col gap-2">
                {f.type === 'image' && isMediaUrl(String(v ?? '')) && !files[f.key] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={String(v) || "/placeholder.svg"} alt="" className="h-20 w-20 rounded-md object-cover" />
                )}
                {f.type === 'pdf' && (
                  <Input
                    id={id}
                    type="url"
                    placeholder="https://... (or upload a PDF below)"
                    value={String(v ?? '')}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                )}
                <Input
                  id={f.type === 'image' ? id : undefined}
                  aria-label={`Upload ${f.label}`}
                  type="file"
                  accept={f.type === 'image' ? 'image/*' : 'application/pdf'}
                  onChange={(e) => setFiles((s) => ({ ...s, [f.key]: e.target.files?.[0] ?? null }))}
                />
                {f.type === 'image' && Boolean(v) && (
                  <button type="button" onClick={() => set(f.key, '')} className="w-fit text-xs text-destructive hover:underline">
                    Remove image
                  </button>
                )}
              </div>
            )}
          </div>
        )
      })}
      <div className="flex gap-2 md:col-span-2">
        <Button type="submit" disabled={saving}>
          {saving && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
