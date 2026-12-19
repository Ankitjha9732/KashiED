import { Link } from 'react-router-dom'
import { bentoCopy } from '@/data/home'
import { cn } from '@/lib/utils'

const avatarTones: Record<string, string> = {
  azure: 'bg-azure',
  cyan: 'bg-cyan',
  navy: 'bg-navy',
}

const ribbonPath =
  'M-20 20 L20 6 L60 20 L100 6 L140 20 L180 6 L220 20 L260 6 L300 20 L300 34 L260 20 L220 34 L180 20 L140 34 L100 20 L60 34 L20 20 L-20 34 Z'

function CommunityTile() {
  const { community } = bentoCopy

  return (
    <Link
      to={community.to}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-tint-purple transition-[transform,box-shadow] duration-200 ease-out hover:shadow-lg hover:shadow-navy/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-card motion-safe:hover:-translate-y-1"
    >
      <div aria-hidden="true" className="relative min-h-0 flex-1">
        <svg
          viewBox="0 0 260 150"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <g transform="rotate(-8 130 80) skewX(-10)" fill="var(--color-card)">
            <path d={ribbonPath} opacity="0.95" />
            <path d={ribbonPath} opacity="0.82" transform="translate(0 24)" />
            <path d={ribbonPath} opacity="0.68" transform="translate(-10 48)" />
            <path d={ribbonPath} opacity="0.54" transform="translate(8 72)" />
          </g>
        </svg>
      </div>

      <div className="relative flex flex-col items-center gap-2.5 px-4 pb-5 pt-3 text-center">
        <div className="flex -space-x-2.5">
          {community.avatars.map((avatar) => (
            <span
              key={avatar.initials}
              aria-hidden="true"
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-semibold leading-none tracking-[0.02em] text-white ring-2 ring-card',
                avatarTones[avatar.tone],
              )}
            >
              {avatar.initials}
            </span>
          ))}
        </div>
        <p className="max-w-[11rem] text-[13px] leading-snug text-slate">
          {community.caption}
        </p>
      </div>
    </Link>
  )
}

export default CommunityTile
