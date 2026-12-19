import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes } from 'react'

export const fieldBase =
  'w-full rounded-xl border border-line bg-card px-4 py-2.5 text-sm text-ink transition-colors placeholder:text-slate/80 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/30'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  className?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, id, className = '', ...props },
  ref,
) {
  const autoId = useId()
  const fieldId = id || autoId
  const errorId = `${fieldId}-error`

  return (
    <div className={className}>
      <label htmlFor={fieldId} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        ref={ref}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${fieldBase} ${error ? 'border-navy/60' : ''}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-navy">
          {error}
        </p>
      )}
    </div>
  )
})

export default Input
