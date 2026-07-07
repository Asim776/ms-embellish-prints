import { cn } from '@/lib/utils'

/**
 * Divider — a delicate line divider with a small diamond at its centre.
 * Used between sections and beneath headings for a refined, stationery feel.
 */
export function Divider({ className }: { className?: string }) {
  return (
    <div
      className={cn('flex items-center justify-center gap-3', className)}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[var(--gold)] sm:w-20" />
      <span className="inline-block size-1.5 rotate-45 bg-[var(--gold)]" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[var(--gold)] sm:w-20" />
    </div>
  )
}

/**
 * SectionHeading — eyebrow label + serif title + divider, used at the top of
 * each major section for visual consistency.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('mx-auto max-w-2xl text-center', className)}>
      {eyebrow ? (
        <p className="tracking-label mb-4 text-xs font-medium text-accent sm:text-sm">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance font-heading text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <Divider className="mt-6" />
      {description ? (
        <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}
