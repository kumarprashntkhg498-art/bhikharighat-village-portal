import type { LucideIcon } from 'lucide-react'

export function SectionHeading({
  id,
  icon: Icon,
  title,
  lead,
}: {
  id: string
  icon: LucideIcon
  title: string
  lead?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <h2 id={id} className="text-balance font-heading text-2xl font-bold text-foreground md:text-3xl">
          {title}
        </h2>
      </div>
      {lead && <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{lead}</p>}
    </div>
  )
}
