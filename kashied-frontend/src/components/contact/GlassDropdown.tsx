import { Check, ChevronDown } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { ChangeEvent, CSSProperties, KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import type { SelectOption } from '@/data/options'

interface GlassDropdownProps {
  id?: string
  label: string
  icon: LucideIcon
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  error?: string
  placeholder?: string
  searchable?: boolean
  autoComplete?: string
  className?: string
}

interface MenuPosition {
  left: number
  width: number
  top?: number
  bottom?: number
}

function GlassDropdown({
  id,
  label,
  icon: Icon,
  options,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  searchable = false,
  autoComplete,
  className = '',
}: GlassDropdownProps) {
  const autoId = useId()
  const fieldId = id || autoId
  const labelId = `${fieldId}-label`
  const listboxId = `${fieldId}-listbox`
  const errorId = `${fieldId}-error`

  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1)
  const [isSheet, setIsSheet] = useState(false)
  const [position, setPosition] = useState<MenuPosition>({
    left: 0,
    width: 0,
    top: 0,
  })

  const triggerRef = useRef<HTMLElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const typeahead = useRef<{ text: string; timer: number | null }>({
    text: '',
    timer: null,
  })

  const items = useMemo<SelectOption[]>(() => {
    if (!searchable) return options
    const trimmed = query.trim()
    if (!trimmed) return options
    const lower = trimmed.toLowerCase()
    const filtered = options.filter((option) =>
      option.label.toLowerCase().includes(lower),
    )
    const exact = filtered.some(
      (option) => option.label.toLowerCase() === lower,
    )
    return exact
      ? filtered
      : [{ value: trimmed, label: `Use “${trimmed}”` }, ...filtered]
  }, [options, query, searchable])

  const selectedOption = options.find((option) => option.value === value)
  const displayLabel =
    selectedOption?.label ?? (searchable ? value : '')

  const updatePosition = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const sheet = window.matchMedia('(max-width: 639px)').matches
    setIsSheet(sheet)
    if (sheet) return

    const spaceBelow = window.innerHeight - rect.bottom
    const spaceAbove = rect.top
    const openUp = spaceBelow < 280 && spaceAbove > spaceBelow

    setPosition(
      openUp
        ? {
            left: rect.left,
            width: rect.width,
            bottom: window.innerHeight - rect.top + 8,
          }
        : {
            left: rect.left,
            width: rect.width,
            top: rect.bottom + 8,
          },
    )
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    updatePosition()
  }, [open, updatePosition])

  useEffect(() => {
    if (!open) return
    const handle = () => updatePosition()
    window.addEventListener('resize', handle)
    window.addEventListener('scroll', handle, true)
    return () => {
      window.removeEventListener('resize', handle)
      window.removeEventListener('scroll', handle, true)
    }
  }, [open, updatePosition])

  useEffect(() => {
    if (!open) return
    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return
      }
      setOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  useEffect(() => {
    if (!open || activeIndex < 0) return
    const node = menuRef.current?.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`,
    )
    node?.scrollIntoView({ block: 'nearest' })
  }, [open, activeIndex])

  useEffect(() => {
    const state = typeahead.current
    return () => {
      if (state.timer !== null) window.clearTimeout(state.timer)
    }
  }, [])

  function openMenu() {
    setQuery('')
    if (searchable) {
      setActiveIndex(-1)
    } else {
      const selectedIdx = options.findIndex((option) => option.value === value)
      setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0)
    }
    setOpen(true)
  }

  function toggleMenu() {
    if (open) setOpen(false)
    else openMenu()
  }

  function selectOption(option: SelectOption) {
    onChange(option.value)
    setOpen(false)
    setQuery('')
    onBlur?.()
    triggerRef.current?.focus()
  }

  function moveActive(direction: 1 | -1) {
    setActiveIndex((previous) => {
      const count = items.length
      if (count === 0) return -1
      if (previous < 0) return direction === 1 ? 0 : count - 1
      return (previous + direction + count) % count
    })
  }

  function runTypeahead(char: string) {
    const state = typeahead.current
    if (state.timer !== null) window.clearTimeout(state.timer)
    state.text += char.toLowerCase()
    state.timer = window.setTimeout(() => {
      state.text = ''
      state.timer = null
    }, 650)
    const matchIndex = options.findIndex((option) =>
      option.label.toLowerCase().startsWith(state.text),
    )
    if (matchIndex >= 0) setActiveIndex(matchIndex)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    const key = event.key

    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        openMenu()
        return
      }
      moveActive(key === 'ArrowDown' ? 1 : -1)
      return
    }

    if (open && key === 'Home') {
      event.preventDefault()
      setActiveIndex(items.length > 0 ? 0 : -1)
      return
    }

    if (open && key === 'End') {
      event.preventDefault()
      setActiveIndex(items.length > 0 ? items.length - 1 : -1)
      return
    }

    if (key === 'Enter') {
      if (open) {
        event.preventDefault()
        if (activeIndex >= 0 && items[activeIndex]) {
          selectOption(items[activeIndex])
        } else if (searchable && value.trim()) {
          selectOption({ value: value.trim(), label: value.trim() })
        } else {
          setOpen(false)
        }
      } else if (searchable) {
        event.preventDefault()
        openMenu()
      }
      return
    }

    if (key === 'Escape') {
      if (open) {
        event.preventDefault()
        event.stopPropagation()
        setOpen(false)
        triggerRef.current?.focus()
      }
      return
    }

    if (key === 'Tab') {
      if (open) setOpen(false)
      return
    }

    if (!searchable) {
      if (key === ' ') {
        event.preventDefault()
        if (!open) {
          openMenu()
        } else if (activeIndex >= 0 && items[activeIndex]) {
          selectOption(items[activeIndex])
        }
        return
      }

      const isPrintable =
        key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey
      if (isPrintable) {
        event.preventDefault()
        if (!open) {
          const selectedIdx = options.findIndex(
            (option) => option.value === value,
          )
          setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0)
          setOpen(true)
        }
        runTypeahead(key)
      }
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.value
    onChange(next)
    setQuery(next)
    setActiveIndex(-1)
    if (!open) setOpen(true)
  }

  function handleInputClick() {
    if (!open) {
      setQuery('')
      setActiveIndex(-1)
      setOpen(true)
    }
  }

  const activeOptionId =
    open && activeIndex >= 0 ? `${fieldId}-option-${activeIndex}` : undefined

  const menuStyle: CSSProperties | undefined = isSheet
    ? undefined
    : {
        left: position.left,
        width: position.width,
        top: position.top,
        bottom: position.bottom,
      }

  return (
    <div className={`contact-field ${className}`}>
      <label id={labelId} htmlFor={fieldId} className="contact-field-label">
        {label}
      </label>
      <div className="contact-control">
        <span aria-hidden="true" className="contact-control-icon">
          <Icon strokeWidth={1.75} />
        </span>

        {searchable ? (
          <input
            ref={(node) => {
              triggerRef.current = node
            }}
            id={fieldId}
            type="text"
            className="glass-input"
            role="combobox"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? listboxId : undefined}
            aria-activedescendant={activeOptionId}
            aria-labelledby={labelId}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            autoComplete={autoComplete}
            placeholder={placeholder}
            value={value}
            onChange={handleInputChange}
            onClick={handleInputClick}
            onKeyDown={handleKeyDown}
            onBlur={onBlur}
          />
        ) : (
          <button
            ref={(node) => {
              triggerRef.current = node
            }}
            id={fieldId}
            type="button"
            className="glass-input contact-select-trigger"
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? listboxId : undefined}
            aria-activedescendant={activeOptionId}
            aria-labelledby={labelId}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            onClick={toggleMenu}
            onKeyDown={handleKeyDown}
            onBlur={onBlur}
          >
            <span className={displayLabel ? undefined : 'contact-placeholder'}>
              {displayLabel || placeholder || 'Select an option'}
            </span>
          </button>
        )}

        <span
          aria-hidden="true"
          className={`contact-chevron${open ? ' is-open' : ''}`}
        >
          <ChevronDown strokeWidth={1.75} />
        </span>
      </div>

      {error && (
        <p id={errorId} className="contact-error-text">
          {error}
        </p>
      )}

      {open &&
        createPortal(
          <>
            {isSheet && (
              <div
                aria-hidden="true"
                className="glass-sheet-backdrop"
                onPointerDown={() => setOpen(false)}
              />
            )}
            <div
              ref={menuRef}
              id={listboxId}
              role="listbox"
              aria-labelledby={labelId}
              className={`glass-dropdown${isSheet ? ' is-sheet' : ''}`}
              style={menuStyle}
              onMouseDown={(event) => event.preventDefault()}
            >
              {isSheet && <div aria-hidden="true" className="glass-sheet-handle" />}

              {items.length === 0 ? (
                <p className="contact-dropdown-empty">
                  No matches. Keep typing to use your own.
                </p>
              ) : (
                items.map((option, index) => {
                  const selected = option.value === value
                  return (
                    <div
                      key={`${option.value}-${index}`}
                      id={`${fieldId}-option-${index}`}
                      data-index={index}
                      role="option"
                      aria-selected={selected}
                      className={`glass-dropdown-option${
                        index === activeIndex ? ' is-active' : ''
                      }${selected ? ' is-selected' : ''}`}
                      onPointerEnter={(event) => {
                        if (event.pointerType === 'mouse') setActiveIndex(index)
                      }}
                      onClick={() => selectOption(option)}
                    >
                      <span className="glass-dropdown-option-label">
                        {option.label}
                      </span>
                      {selected && (
                        <Check
                          aria-hidden="true"
                          className="glass-dropdown-check"
                          strokeWidth={2.25}
                        />
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </>,
          document.body,
        )}
    </div>
  )
}

export default GlassDropdown
