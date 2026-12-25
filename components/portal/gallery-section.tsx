'use client'

import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Heart, ImagePlus, Images, Loader2, X } from 'lucide-react'
import { toast } from 'sonner'
import { useLang } from '@/components/lang-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'
import { isMediaUrl, isValidImage, uploadToMedia } from '@/lib/media'
import { SectionHeading } from './section-heading'
import type { GalleryPhoto } from '@/lib/types'

export function GallerySection({ photos: initial }: { photos: GalleryPhoto[] }) {
  const { t } = useLang()
  const g = t.gallery
  const [photos, setPhotos] = useState(initial.filter((p) => isMediaUrl(p.photo_url)))
  const [liked, setLiked] = useState<Set<string>>(new Set())
  const [showForm, setShowForm] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const uploader_name = String(data.get('name') ?? '').trim()
    const caption = String(data.get('caption') ?? '').trim()
    const file = data.get('photo') as File | null
    if (!file || file.size === 0 || !isValidImage(file)) return toast.error(t.complaint.invalidImage)

    setUploading(true)
    try {
      const supabase = createClient()
      const photo_url = await uploadToMedia(supabase, 'gallery', file)
      const { error } = await supabase.from('gallery_photos').insert({ uploader_name, caption, photo_url })
      if (error) throw error
      toast.success(g.success)
      form.reset()
      setShowForm(false)
    } catch {
      toast.error(g.error)
    } finally {
      setUploading(false)
    }
  }

  async function like(id: string) {
    if (liked.has(id)) return
    setLiked((s) => new Set(s).add(id))
    setPhotos((ps) => ps.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p)))
    const { error } = await createClient().rpc('like_photo', { photo_id: id })
    if (error) {
      setPhotos((ps) => ps.map((p) => (p.id === id ? { ...p, likes: p.likes - 1 } : p)))
      setLiked((s) => {
        const n = new Set(s)
        n.delete(id)
        return n
      })
    }
  }

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="gallery-title" icon={Images} title={g.heading} lead={g.lead} />
        <Button onClick={() => setShowForm((v) => !v)} size="lg" aria-expanded={showForm}>
          <ImagePlus className="size-4" aria-hidden="true" />
          {g.add}
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleUpload}
          className="mt-6 grid gap-4 rounded-xl border border-border bg-card p-5 shadow-sm md:grid-cols-3"
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="g-name">{g.name}</Label>
            <Input id="g-name" name="name" required maxLength={80} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="g-caption">{g.caption}</Label>
            <Input id="g-caption" name="caption" maxLength={200} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="g-photo">{g.photo}</Label>
            <Input id="g-photo" name="photo" type="file" accept="image/*" required />
          </div>
          <div className="flex gap-2 md:col-span-3">
            <Button type="submit" disabled={uploading}>
              {uploading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {uploading ? g.uploading : g.upload}
            </Button>
            <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
              {g.cancel}
            </Button>
          </div>
        </form>
      )}

      {photos.length === 0 ? (
        <p className="mt-8 rounded-xl border border-dashed border-border p-10 text-center text-muted-foreground">
          {g.empty}
        </p>
      ) : (
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((p, i) => (
            <li key={p.id} className="group overflow-hidden rounded-xl border border-border bg-card">
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="block aspect-square w-full overflow-hidden"
                aria-label={p.caption || `${g.by} ${p.uploader_name}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.photo_url || "/placeholder.svg"}
                  alt={p.caption}
                  loading="lazy"
                  className="size-full object-cover transition-transform group-hover:scale-105"
                />
              </button>
              <div className="flex items-center justify-between gap-2 p-2.5">
                <div className="min-w-0">
                  {p.caption && <p className="truncate text-sm font-medium text-foreground">{p.caption}</p>}
                  <p className="truncate text-xs text-muted-foreground">
                    {g.by} {p.uploader_name}
                  </p>
                </div>
                <LikeButton count={p.likes} active={liked.has(p.id)} label={g.like} onClick={() => like(p.id)} />
              </div>
            </li>
          ))}
        </ul>
      )}

      {lightbox !== null && photos[lightbox] && (
        <Lightbox
          photos={photos}
          index={lightbox}
          setIndex={setLightbox}
          labels={{ close: g.close, prev: g.prev, next: g.next, by: g.by, like: g.like }}
          liked={liked}
          onLike={like}
        />
      )}
    </section>
  )
}

function LikeButton({ count, active, label, onClick }: { count: number; active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-sm text-muted-foreground hover:bg-secondary"
    >
      <Heart className={active ? 'size-4 fill-destructive text-destructive' : 'size-4'} aria-hidden="true" />
      <span>{count}</span>
      <span className="sr-only">{label}</span>
    </button>
  )
}

function Lightbox({
  photos,
  index,
  setIndex,
  labels,
  liked,
  onLike,
}: {
  photos: GalleryPhoto[]
  index: number
  setIndex: (i: number | null) => void
  labels: { close: string; prev: string; next: string; by: string; like: string }
  liked: Set<string>
  onLike: (id: string) => void
}) {
  const photo = photos[index]
  const go = useCallback(
    (delta: number) => setIndex((index + delta + photos.length) % photos.length),
    [index, photos.length, setIndex],
  )

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [go, setIndex])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption || labels.by}
      className="fixed inset-0 z-50 flex flex-col bg-foreground/95"
      onClick={() => setIndex(null)}
    >
      <div className="flex justify-end p-3">
        <button
          type="button"
          autoFocus
          onClick={() => setIndex(null)}
          className="flex size-10 items-center justify-center rounded-full bg-background/10 text-background hover:bg-background/20"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">{labels.close}</span>
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => go(-1)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background/10 text-background hover:bg-background/20"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
          <span className="sr-only">{labels.prev}</span>
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.photo_url || "/placeholder.svg"} alt={photo.caption} className="max-h-full min-w-0 max-w-full rounded-lg object-contain" />
        <button
          type="button"
          onClick={() => go(1)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background/10 text-background hover:bg-background/20"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
          <span className="sr-only">{labels.next}</span>
        </button>
      </div>
      <div
        className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 p-4 text-background"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          {photo.caption && <p className="font-medium">{photo.caption}</p>}
          <p className="text-sm opacity-75">
            {labels.by} {photo.uploader_name}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onLike(photo.id)}
          aria-pressed={liked.has(photo.id)}
          className="flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 hover:bg-background/20"
        >
          <Heart className={liked.has(photo.id) ? 'size-4 fill-destructive text-destructive' : 'size-4'} aria-hidden="true" />
          {photo.likes}
          <span className="sr-only">{labels.like}</span>
        </button>
      </div>
    </div>
  )
}
