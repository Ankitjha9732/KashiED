import { Check } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  icon: LucideIcon
  error?: string
  valid?: boolean
  className?: string
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  function GlassInput(
    { label, icon: Icon, error, valid = false, className = '', id, ...props },
    ref,
  ) {
    const autoId = useId()
    const fieldId = id || autoId
    const errorId = `${fieldId}-error`

    return (
      <div className={`contact-field ${className}`}>
        <label htmlFor={fieldId} className="contact-field-label">
          {label}
        </label>
        <div className="contact-control">
          <span aria-hidden="true" className="contact-control-icon">
            <Icon strokeWidth={1.75} />
          </span>
          <input
            ref={ref}
            id={fieldId}
            className="glass-input"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            {...props}
          />
          {valid && !error && (
            <span aria-hidden="true" className="contact-valid-icon">
              <Check strokeWidth={2.25} />
            </span>
          )}
        </div>
        {error && (
          <p id={errorId} className="contact-error-text">
            {error}
          </p>
        )}
      </div>
    )
  },
)

interface GlassTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  icon: LucideIcon
  error?: string
  valid?: boolean
  className?: string
}

export const GlassTextarea = forwardRef<
  HTMLTextAreaElement,
  GlassTextareaProps
>(function GlassTextarea(
  {
    label,
    icon: Icon,
    error,
    valid = false,
    className = '',
    id,
    rows = 5,
    ...props
  },
  ref,
) {
  const autoId = useId()
  const fieldId = id || autoId
  const errorId = `${fieldId}-error`

  return (
    <div className={`contact-field ${className}`}>
      <label htmlFor={fieldId} className="contact-field-label">
        {label}
      </label>
      <div className="contact-control contact-control--textarea">
        <span aria-hidden="true" className="contact-control-icon">
          <Icon strokeWidth={1.75} />
        </span>
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          className="glass-input glass-input--textarea"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {valid && !error && (
          <span aria-hidden="true" className="contact-valid-icon">
            <Check strokeWidth={2.25} />
          </span>
        )}
      </div>
      {error && (
        <p id={errorId} className="contact-error-text">
          {error}
        </p>
      )}
    </div>
  )
})
