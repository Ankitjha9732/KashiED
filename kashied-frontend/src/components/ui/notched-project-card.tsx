import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export interface NotchedProjectCardProps {
  href: string
  title: string
  description: string
  image: string
  imageAlt: string
  badge?: string
  tags?: string[]
  dim?: number
  monochrome?: boolean
  surface?: string
  accent?: string
  accentForeground?: string
  className?: string
}

export function NotchedProjectCard({
  href,
  title,
  description,
  image,
  imageAlt,
  badge,
  tags = [],
  dim = 0,
  monochrome = false,
  surface = '#F4F7FB',
  accent = '#3E7BFA',
  accentForeground = '#FFFFFF',
  className,
}: NotchedProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false)

  const style = {
    '--accent': accent,
    '--accent-foreground': accentForeground,
    '--surface': surface,
  } as CSSProperties

  return (
    <Link
      to={href}
      style={style}
      className={cn(
        'group relative flex h-full flex-col rounded-[28px] border border-line bg-card text-ink outline-none',
        'shadow-[0_1px_2px_rgba(18,36,77,0.04)] transition-[transform,box-shadow] duration-300',
        'motion-safe:hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(18,36,77,0.25)]',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]',
        'motion-reduce:transition-none',
        className,
      )}
    >
      <div className="relative shrink-0 overflow-hidden rounded-[27px] bg-card p-2.5 pb-0">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#E6EEFF_0%,#E0F7FA_100%)]">
          {!imageFailed && (
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className={cn(
                'h-full w-full object-cover transition-[filter,transform] duration-500',
                'motion-safe:group-hover:scale-[1.03] motion-safe:group-focus-visible:scale-[1.03]',
                monochrome &&
                  'grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0',
              )}
            />
          )}
          {imageFailed && (
            <span role="img" aria-label={imageAlt} className="absolute inset-0 block" />
          )}

          {dim > 0 && (
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-navy opacity-100"
              style={{ opacity: dim }}
            />
          )}

          {badge && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-card/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accent }}
              />
              {badge}
            </span>
          )}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-20 h-16 w-16 rounded-bl-[28px] bg-[var(--surface)]"
      >
        <span className="absolute right-2.5 top-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-navy shadow-sm transition-[background-color,border-color,color,transform] duration-300 group-hover:scale-105 group-hover:border-transparent group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-foreground)] group-focus-visible:scale-105 group-focus-visible:border-transparent group-focus-visible:bg-[var(--accent)] group-focus-visible:text-[var(--accent-foreground)]">
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-6 pt-5 sm:px-6 sm:pb-7">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        {tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-5">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-slate"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  )
}

export default NotchedProjectCard
