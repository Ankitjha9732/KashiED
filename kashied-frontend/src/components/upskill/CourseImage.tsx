import { useState } from 'react'
import { Camera } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CourseImageProps {
  src: string
  alt: string
  className?: string
  eager?: boolean
}

function CourseImage({ src, alt, className, eager = false }: CourseImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full items-center justify-center bg-[#F3F4F6] text-[#6B7280]',
          className,
        )}
      >
        <Camera aria-hidden="true" className="h-8 w-8" strokeWidth={1.5} />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={cn('h-full w-full object-cover', className)}
    />
  )
}

export default CourseImage
