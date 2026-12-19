interface SectionHeadingProps {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  className?: string
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto items-center text-center' : ''
  const Heading = as === 'h1' ? 'h1' : 'h2'
  const headingSize = as === 'h1' ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'

  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-widest text-slate">{eyebrow}</p>
      )}
      <Heading id={id} className={`font-semibold tracking-tight text-ink ${headingSize}`}>
        {title}
      </Heading>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-slate">{description}</p>
      )}
    </div>
  )
}

export default SectionHeading
