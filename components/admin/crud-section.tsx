'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { Loader2, Pencil, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { RecordForm, type Field } from './record-form'

type Row = Record<string, unknown> & { id: string }

export function CrudSection({
  table,
  title,
  fields,
  order,
  summary,
  defaults,
  folder,
}: {
  table: string
  title: string
  fields: Field[]
  order: { column: string; ascending?: boolean }[]
  summary: (row: Row) => { primary: string; secondary?: string }
  defaults: Record<string, unknown>
  folder: string
}) {
  const { data, isLoading, mutate } = useSWR<Row[]>(['admin', table], async () => {
    let q = createClient().from(table).select('*')
    for (const o of order) q = q.order(o.column, { ascending: o.ascending ?? true })
    const { data, error } = await q
    if (error) throw error
    return data as Row[]
  })
  const [editing, setEditing] = useState<Row | 'new' | null>(null)

  async function save(values: Record<string, unknown>) {
    const supabase = createClient()
    const { error } =
      editing === 'new'
        ? await supabase.from(table).insert(values)
        : await supabase.from(table).update(values).eq('id', (editing as Row).id)
    if (error) {
      toast.error(`Save failed: ${error.message}`)
      return
    }
    toast.success('Saved')
    setEditing(null)
    mutate()
  }

  async function remove(row: Row) {
    if (!confirm(`Delete "${summary(row).primary}"?`)) return
    const { error } = await createClient().from(table).delete().eq('id', row.id)
    if (error) return toast.error(`Delete failed: ${error.message}`)
    toast.success('Deleted')
    mutate()
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-heading text-xl font-bold">
          {title} {data && <span className="text-sm font-normal text-muted-foreground">({data.length})</span>}
        </h2>
        <Button onClick={() => setEditing('new')} size="sm">
          <Plus className="size-4" aria-hidden="true" />
          Add new
        </Button>
      </div>

      {editing && (
        <RecordForm
          key={editing === 'new' ? 'new' : editing.id}
          fields={fields}
          initial={editing === 'new' ? defaults : editing}
          folder={folder}
          onSubmit={save}
          onCancel={() => setEditing(null)}
        />
      )}

      {isLoading ? (
        <Loader2 className="size-5 animate-spin text-muted-foreground" aria-label="Loading" />
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {data?.map((row) => {
            const s = summary(row)
            return (
              <li key={row.id} className="flex items-center justify-between gap-3 p-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{s.primary}</p>
                  {s.secondary && <p className="truncate text-sm text-muted-foreground">{s.secondary}</p>}
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button variant="ghost" size="icon" onClick={() => setEditing(row)}>
                    <Pencil className="size-4" aria-hidden="true" />
                    <span className="sr-only">Edit</span>
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => remove(row)}>
                    <Trash2 className="size-4 text-destructive" aria-hidden="true" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </div>
              </li>
            )
          })}
          {data?.length === 0 && <li className="p-6 text-center text-muted-foreground">Nothing here yet.</li>}
        </ul>
      )}
    </section>
  )
}
