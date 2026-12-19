import { forwardRef, useId } from 'react'
import type { SelectHTMLAttributes } from 'react'
import { fieldBase } from './Input'
import type { SelectOption } from '@/data/options'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  error?: string
  options: SelectOption[]
  placeholder?: string
  className?: string
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, error, id, options = [], placeholder, className = '', ...props },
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
      <select
        ref={ref}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${fieldBase} ${error ? 'border-navy/60' : ''}`}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-navy">
          {error}
        </p>
      )}
    </div>
  )
})

export default Select
