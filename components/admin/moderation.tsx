'use client'

import useSWR from 'swr'
import { Check, CheckCircle2, Loader2, Phone, RotateCcw, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { isMediaUrl } from '@/lib/media'
import { telHref } from '@/lib/i18n'
import type { Complaint, GalleryPhoto } from '@/lib/types'

export function ComplaintsPanel() {
  const { data, isLoading, mutate } = useSWR<Complaint[]>(['admin', 'complaints'], async () => {
    const { data, error } = await createClient().from('complaints').select('*').order('created_at', { ascending: false })
    if (error) throw error
    return data
  })

  async function setStatus(id: string, status: Complaint['status']) {
    const { error } = await createClient().from('complaints').update({ status }).eq('id', id)
    if (error) return toast.error(error.message)
    mutate()
  }
  async function remove(id: string) {
    if (!confirm('Delete this complaint?')) return
    const { error } = await createClient().from('complaints').delete().eq('id', id)
    if (error) return toast.error(error.message)
    mutate()
  }

  if (isLoading) return <Loader2 className="size-5 animate-spin text-muted-foreground" aria-label="Loading" />
  const pending = data?.filter((c) => c.status === 'pending').length ?? 0

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-xl font-bold">
        Villager Complaints <span className="text-sm font-normal text-muted-foreground">({pending} pending)</span>
      </h2>
      {data?.length === 0 && <p className="rounded-xl border border-dashed p-6 text-center text-muted-foreground">No complaints yet.</p>}
      <ul className="flex flex-col gap-3">
        {data?.map((c) => (
          <li key={c.id} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row">
            {isMediaUrl(c.photo_url) && (
              <a href={c.photo_url} target="_blank" rel="noopener noreferrer" className="shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.photo_url || "/placeholder.svg"} alt="Complaint photo" className="h-32 w-full rounded-lg object-cover sm:w-40" />
              </a>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{c.name}</p>
                <a href={telHref(c.phone)} className="flex items-center gap-1 text-sm text-primary hover:underline">
                  <Phone className="size-3.5" aria-hidden="true" />
                  {c.phone}
                </a>
                <Badge variant={c.status === 'resolved' ? 'default' : 'secondary'}>{c.status}</Badge>
                <span className="text-xs text-muted-foreground">{new Date(c.created_at).toLocaleString('en-IN')}</span>
              </div>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{c.description}</p>
              <div className="flex gap-2">
                {c.status === 'pending' ? (
                  <Button size="sm" onClick={() => setStatus(c.id, 'resolved')}>
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    Mark Resolved
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => setStatus(c.id, 'pending')}>
                    <RotateCcw className="size-4" aria-hidden="true" />
                    Reopen
                  </Button>
                )}
                <Button size="sm" variant="ghost" onClick={() => remove(c.id)}>
                  <Trash2 className="size-4 text-destructive" aria-hidden="true" />
                  Delete
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function GalleryPanel() {
  const { data, isLoading, mutate } = useSWR<GalleryPhoto[]>(['admin', 'gallery'], async () => {
    const { data, error } = await createClient()
      .from('gallery_photos')
      .select('*')
      .order('approved')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data
  })

  async function approve(id: string, approved: boolean) {
    const { error } = await createClient().from('gallery_photos').update({ approved }).eq('id', id)
    if (error) return toast.error(error.message)
    mutate()
  }
  async function remove(id: string) {
    if (!confirm('Delete this photo?')) return
    const { error } = await createClient().from('gallery_photos').delete().eq('id', id)
    if (error) return toast.error(error.message)
    mutate()
  }

  if (isLoading) return <Loader2 className="size-5 animate-spin text-muted-foreground" aria-label="Loading" />
  const pending = data?.filter((p) => !p.approved).length ?? 0

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-xl font-bold">
        Community Gallery <span className="text-sm font-normal text-muted-foreground">({pending} awaiting approval)</span>
      </h2>
      {data?.length === 0 && <p className="rounded-xl border border-dashed p-6 text-center text-muted-foreground">No photos yet.</p>}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {data?.map((p) => (
          <li key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
            <div className="relative aspect-square bg-muted">
              {isMediaUrl(p.photo_url) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.photo_url || "/placeholder.svg"} alt={p.caption} className="size-full object-cover" />
              ) : (
                <p className="p-3 text-xs text-destructive">Invalid image URL</p>
              )}
              <Badge className="absolute left-2 top-2" variant={p.approved ? 'default' : 'secondary'}>
                {p.approved ? 'Approved' : 'Pending'}
              </Badge>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-2.5">
              <p className="truncate text-sm font-medium">{p.caption || '—'}</p>
              <p className="truncate text-xs text-muted-foreground">by {p.uploader_name} · {p.likes} likes</p>
              <div className="mt-auto flex gap-1">
                {p.approved ? (
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => approve(p.id, false)}>
                    Hide
                  </Button>
                ) : (
                  <Button size="sm" className="flex-1" onClick={() => approve(p.id, true)}>
                    <Check className="size-4" aria-hidden="true" />
                    Approve
                  </Button>
                )}
                <Button size="sm" variant="ghost" onClick={() => remove(p.id)}>
                  <Trash2 className="size-4 text-destructive" aria-hidden="true" />
                  <span className="sr-only">Delete</span>
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
