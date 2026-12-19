import { motion, useReducedMotion } from 'framer-motion'
import {
  BookOpen,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
  LoaderCircle,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router-dom'
import GlassDropdown from '@/components/contact/GlassDropdown'
import { GlassInput, GlassTextarea } from '@/components/contact/GlassField'
import {
  classOptions,
  contactFormCopy,
  contactRoles,
  contactSection,
  contactTabs,
  schoolSuggestions,
  studentInterests,
} from '@/data/contact'
import type { ContactType } from '@/data/contact'
import {
  schoolAssociationNames,
  schoolEnquiry,
} from '@/data/schools'
import type { SchoolAssociationId } from '@/data/schools'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[+]?[\d\s-]{7,15}$/

type ContactFormVariant = 'contact' | 'schoolEnquiry'

interface ContactFormProps {
  variant?: ContactFormVariant
  association?: SchoolAssociationId
  onAssociationChange?: (association: SchoolAssociationId) => void
}

interface ContactFormValues {
  name: string
  email: string
  phone: string
  message: string
  schoolName?: string
  role?: string
  grade?: string
  curriculum?: string
  city?: string
}

interface ContactPayload {
  type: ContactType
  name: string
  email: string
  phone: string
  message: string
  schoolName?: string
  role?: string
  grade?: string
  curriculum?: string
  association?: SchoolAssociationId
  city?: string
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

function ContactForm({
  variant = 'contact',
  association = 'ib',
  onAssociationChange,
}: ContactFormProps) {
  const isEnquiry = variant === 'schoolEnquiry'
  const reduceMotion = useReducedMotion()
  const [searchParams] = useSearchParams()
  const typeParam = searchParams.get('type')
  const [type, setType] = useState<ContactType>(
    typeParam === 'student' ? 'student' : 'school',
  )
  const [result, setResult] = useState<ContactPayload | null>(null)
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [pendingPayload, setPendingPayload] = useState<ContactPayload | null>(
    null,
  )
  const timerRef = useRef<number | null>(null)
  const successHeadingRef = useRef<HTMLHeadingElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ContactFormValues>({
    mode: 'onTouched',
    shouldUnregister: true,
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
      schoolName: '',
      role: '',
      grade: '',
      curriculum: '',
      city: '',
    },
  })

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  useEffect(() => {
    if (isEnquiry && result) {
      successHeadingRef.current?.focus()
    }
  }, [isEnquiry, result])

  const values = useWatch({ control })
  const nameValid = (values.name ?? '').trim().length >= 2
  const emailValid = emailPattern.test((values.email ?? '').trim())
  const phoneValue = (values.phone ?? '').trim()
  const phoneValid = phoneValue.length > 0 && phonePattern.test(phoneValue)
  const cityValid = (values.city ?? '').trim().length > 0
  const messageValid = (values.message ?? '').trim().length > 0
  const toggleIndex = contactTabs.findIndex((tab) => tab.value === type)
  const associationIndex = Math.max(
    schoolEnquiry.associationOptions.findIndex(
      (option) => option.value === association,
    ),
    0,
  )

  function sendPayload(payload: ContactPayload) {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    setPendingPayload(payload)
    setStatus('loading')

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      try {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          throw new Error('offline')
        }
        console.log(
          isEnquiry ? 'School enquiry payload' : 'Contact payload',
          payload,
        )
        setStatus('success')
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null
          setResult(payload)
        }, 500)
      } catch {
        setStatus('error')
      }
    }, 700)
  }

  function onSubmit(data: ContactFormValues) {
    if (isEnquiry) {
      const selectedAssociation = association
      const payload: ContactPayload = {
        type: 'school',
        association: selectedAssociation,
        schoolName: data.schoolName ?? '',
        name: data.name,
        role: data.role ?? '',
        email: data.email,
        phone: data.phone,
        city: data.city ?? '',
        message: data.message,
      }
      sendPayload(payload)
      return
    }

    const { schoolName, role, grade, curriculum, ...common } = data
    const payload: ContactPayload = {
      type,
      name: common.name,
      email: common.email,
      phone: common.phone,
      message: common.message,
      ...(type === 'school' ? { schoolName, role } : { grade, curriculum }),
    }
    sendPayload(payload)
  }

  function handleRetry() {
    if (pendingPayload) sendPayload(pendingPayload)
  }

  function handleReset() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    reset()
    setResult(null)
    setStatus('idle')
    setPendingPayload(null)
  }

  if (result) {
    if (isEnquiry) {
      const resultAssociation = result.association ?? association
      const associationLabel = schoolAssociationNames[resultAssociation]

      return (
        <div
          role="status"
          aria-live="polite"
          className="glass-light contact-form-card contact-success"
        >
          <motion.span
            aria-hidden="true"
            className="contact-success-icon"
            initial={reduceMotion ? false : { scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 420, damping: 22, mass: 0.8 }
            }
          >
            <Check strokeWidth={2.25} />
          </motion.span>
          <h2
            ref={successHeadingRef}
            tabIndex={-1}
            className="contact-success-title contact-success-heading"
          >
            {schoolEnquiry.success.title}
          </h2>
          <p className="contact-success-copy">
            {schoolEnquiry.success.body(associationLabel)}
          </p>
          <div className="contact-success-actions">
            <Link
              to={`/schools?assoc=${resultAssociation}`}
              className="glass-button contact-success-action"
            >
              {schoolEnquiry.success.backToSchools}
            </Link>
            <Link
              to="/"
              className="glass-button glass-button--secondary contact-success-action"
            >
              {schoolEnquiry.success.goHome}
            </Link>
          </div>
        </div>
      )
    }

    return (
      <div
        role="status"
        aria-live="polite"
        className="glass-light contact-form-card contact-success"
      >
        <span className="contact-success-icon" aria-hidden="true">
          <Check strokeWidth={2.25} />
        </span>
        <h2 className="contact-success-title">{contactFormCopy.success.title}</h2>
        <p className="contact-success-copy">
          Thanks, {result.name}. We&apos;ve received your{' '}
          {result.type === 'school' ? 'school' : 'student'} message and will
          reply to {result.email}.
        </p>
        <button
          type="button"
          className="glass-button glass-button--secondary contact-success-action"
          onClick={handleReset}
        >
          {contactFormCopy.success.reset}
        </button>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="glass-light contact-form-card"
    >
      <h2 className="sr-only">
        {isEnquiry ? schoolEnquiry.sections.formHeading : 'Contact form'}
      </h2>

      {isEnquiry ? (
        <fieldset className="contact-toggle-fieldset">
          <legend className="contact-toggle-legend">
            {schoolEnquiry.associationLabel}
          </legend>
          <div
            className="contact-toggle-shell"
            style={
              {
                '--contact-toggle-index': associationIndex,
              } as CSSProperties
            }
          >
            <span aria-hidden="true" className="contact-toggle-pill" />
            {schoolEnquiry.associationOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={association === option.value}
                onClick={() => onAssociationChange?.(option.value)}
                className="contact-toggle-option"
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : (
        <fieldset className="contact-toggle-fieldset">
          <legend className="contact-toggle-legend">
            {contactFormCopy.toggleLegend}
          </legend>
          <div
            className="contact-toggle-shell"
            style={
              {
                '--contact-toggle-index': toggleIndex < 0 ? 0 : toggleIndex,
              } as CSSProperties
            }
          >
            <span aria-hidden="true" className="contact-toggle-pill" />
            {contactTabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                aria-pressed={type === tab.value}
                onClick={() => setType(tab.value)}
                className="contact-toggle-option"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="contact-form-grid">
        {isEnquiry ? (
          <>
            <Controller
              control={control}
              name="schoolName"
              rules={{ required: schoolEnquiry.errors.schoolName }}
              render={({ field }) => (
                <GlassDropdown
                  id="enquiry-school"
                  label={schoolEnquiry.labels.schoolName}
                  icon={Building2}
                  options={schoolSuggestions}
                  value={field.value ?? ''}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder={schoolEnquiry.placeholders.schoolName}
                  searchable
                  autoComplete="organization"
                  error={errors.schoolName?.message}
                />
              )}
            />

            <GlassInput
              id="enquiry-name"
              label={schoolEnquiry.labels.name}
              icon={User}
              placeholder={schoolEnquiry.placeholders.name}
              autoComplete="name"
              error={errors.name?.message}
              valid={nameValid}
              {...register('name', {
                required: schoolEnquiry.errors.nameRequired,
                minLength: {
                  value: 2,
                  message: schoolEnquiry.errors.nameMin,
                },
              })}
            />

            <Controller
              control={control}
              name="role"
              render={({ field }) => (
                <GlassDropdown
                  id="enquiry-role"
                  label={schoolEnquiry.labels.role}
                  icon={Briefcase}
                  options={contactRoles}
                  value={field.value ?? ''}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder={schoolEnquiry.placeholders.role}
                  error={errors.role?.message}
                />
              )}
            />

            <GlassInput
              id="enquiry-email"
              label={schoolEnquiry.labels.email}
              icon={Mail}
              type="email"
              placeholder={schoolEnquiry.placeholders.email}
              autoComplete="email"
              error={errors.email?.message}
              valid={emailValid}
              {...register('email', {
                required: schoolEnquiry.errors.emailRequired,
                pattern: {
                  value: emailPattern,
                  message: schoolEnquiry.errors.emailInvalid,
                },
              })}
            />

            <GlassInput
              id="enquiry-phone"
              label={schoolEnquiry.labels.phone}
              icon={Phone}
              type="tel"
              placeholder={schoolEnquiry.placeholders.phone}
              autoComplete="tel"
              error={errors.phone?.message}
              valid={phoneValid}
              {...register('phone', {
                validate: (value) =>
                  !value ||
                  value.trim() === '' ||
                  phonePattern.test(value.trim()) ||
                  schoolEnquiry.errors.phoneInvalid,
              })}
            />

            <GlassInput
              id="enquiry-city"
              label={schoolEnquiry.labels.city}
              icon={MapPin}
              placeholder={schoolEnquiry.placeholders.city}
              autoComplete="address-level2"
              error={errors.city?.message}
              valid={cityValid}
              {...register('city')}
            />

            <GlassTextarea
              id="enquiry-message"
              label={schoolEnquiry.labels.message}
              icon={MessageSquare}
              placeholder={schoolEnquiry.placeholders.message}
              className="contact-span-2"
              error={errors.message?.message}
              valid={messageValid}
              {...register('message', {
                required: schoolEnquiry.errors.messageRequired,
              })}
            />
          </>
        ) : (
          <>
            <GlassInput
              id="contact-name"
              label={contactFormCopy.labels.name}
              icon={User}
              placeholder={contactFormCopy.placeholders.name}
              autoComplete="name"
              error={errors.name?.message}
              valid={nameValid}
              {...register('name', {
                required: 'Please enter your name.',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters.',
                },
              })}
            />

            <GlassInput
              id="contact-email"
              label={contactFormCopy.labels.email}
              icon={Mail}
              type="email"
              placeholder={contactFormCopy.placeholders.email}
              autoComplete="email"
              error={errors.email?.message}
              valid={emailValid}
              {...register('email', {
                required: 'Please enter your email.',
                pattern: {
                  value: emailPattern,
                  message: 'Enter a valid email address.',
                },
              })}
            />

            <GlassInput
              id="contact-phone"
              label={contactFormCopy.labels.phone}
              icon={Phone}
              type="tel"
              placeholder={contactFormCopy.placeholders.phone}
              autoComplete="tel"
              className="contact-span-2"
              error={errors.phone?.message}
              valid={phoneValid}
              {...register('phone', {
                validate: (value) =>
                  !value ||
                  value.trim() === '' ||
                  phonePattern.test(value.trim()) ||
                  'Enter a valid phone number.',
              })}
            />

            {type === 'school' ? (
              <>
                <Controller
                  control={control}
                  name="schoolName"
                  render={({ field }) => (
                    <GlassDropdown
                      id="contact-school"
                      label={contactFormCopy.labels.schoolName}
                      icon={Building2}
                      options={schoolSuggestions}
                      value={field.value ?? ''}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      placeholder={contactFormCopy.placeholders.schoolName}
                      searchable
                      autoComplete="organization"
                      error={errors.schoolName?.message}
                    />
                  )}
                />

                <Controller
                  control={control}
                  name="role"
                  render={({ field }) => (
                    <GlassDropdown
                      id="contact-role"
                      label={contactFormCopy.labels.role}
                      icon={Briefcase}
                      options={contactRoles}
                      value={field.value ?? ''}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      placeholder={contactFormCopy.placeholders.role}
                      error={errors.role?.message}
                    />
                  )}
                />
              </>
            ) : (
              <>
                <Controller
                  control={control}
                  name="grade"
                  render={({ field }) => (
                    <GlassDropdown
                      id="contact-class"
                      label={contactFormCopy.labels.className}
                      icon={GraduationCap}
                      options={classOptions}
                      value={field.value ?? ''}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      placeholder={contactFormCopy.placeholders.className}
                      error={errors.grade?.message}
                    />
                  )}
                />

                <Controller
                  control={control}
                  name="curriculum"
                  render={({ field }) => (
                    <GlassDropdown
                      id="contact-course"
                      label={contactFormCopy.labels.course}
                      icon={BookOpen}
                      options={studentInterests}
                      value={field.value ?? ''}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      placeholder={contactFormCopy.placeholders.course}
                      error={errors.curriculum?.message}
                    />
                  )}
                />
              </>
            )}

            <GlassTextarea
              id="contact-message"
              label={contactFormCopy.labels.message}
              icon={MessageSquare}
              placeholder={contactFormCopy.placeholders.message}
              className="contact-span-2"
              error={errors.message?.message}
              valid={messageValid}
              {...register('message', {
                required: 'Please add a short message.',
              })}
            />
          </>
        )}
      </div>

      <div className="contact-submit">
        <button
          type="submit"
          className={`glass-button${status === 'success' ? ' is-success' : ''}`}
          disabled={status === 'loading' || status === 'success'}
          aria-busy={status === 'loading'}
        >
          {status === 'loading' ? (
            <>
              <LoaderCircle
                aria-hidden="true"
                className="contact-button-icon contact-spin"
                strokeWidth={2}
              />
              {isEnquiry ? schoolEnquiry.sending : contactFormCopy.sending}
            </>
          ) : status === 'success' ? (
            <>
              <Check
                aria-hidden="true"
                className="contact-button-icon"
                strokeWidth={2.4}
              />
              {isEnquiry ? schoolEnquiry.sent : contactFormCopy.sent}
            </>
          ) : (
            <>
              {isEnquiry ? schoolEnquiry.submit : contactFormCopy.submit}
              <Send
                aria-hidden="true"
                className="contact-button-icon"
                strokeWidth={2}
              />
            </>
          )}
        </button>

        <p className="contact-reply-note">
          {isEnquiry ? schoolEnquiry.note : contactSection.replyNote}
        </p>

        <div aria-live="polite" className="sr-only">
          {status === 'loading'
            ? 'Sending your message.'
            : status === 'success'
              ? 'Message sent.'
              : status === 'error'
                ? isEnquiry
                  ? schoolEnquiry.error
                  : contactFormCopy.error
                : ''}
        </div>

        {status === 'error' && (
          <p className="contact-form-error" role="alert">
            {isEnquiry ? schoolEnquiry.error : contactFormCopy.error}{' '}
            <button
              type="button"
              className="contact-retry"
              onClick={handleRetry}
            >
              {isEnquiry ? schoolEnquiry.retry : contactFormCopy.retry}
            </button>
          </p>
        )}
      </div>
    </form>
  )
}

export default ContactForm
