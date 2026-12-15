'use client'
import { useEffect, useRef, useState } from 'react'
import { useMascot } from '@/components/layout/MascotProvider'
import type { ContactErrorCode, ContactField, ContactFormData } from '@/lib/contact-schema'

type Status = 'idle' | 'success' | 'error'
type FieldErrors = Partial<Record<ContactField, ContactErrorCode>>

const EMPTY_FORM_DATA: ContactFormData = {
  fullName: '',
  email: '',
  cellphone: '',
  message: '',
}

const STATUS_RESET_MS = 4000

// Maps the zod issues returned by /api/send to one error code per field
function toFieldErrors(payload: unknown): FieldErrors {
  const issues = (payload as { error?: unknown } | null)?.error
  if (!Array.isArray(issues)) return {}

  const errors: FieldErrors = {}
  for (const issue of issues) {
    const field = issue?.path?.[0] as ContactField | undefined
    if (field && !errors[field]) errors[field] = issue.message
  }
  return errors
}

// Owns the contact form state and submission; rendering and translations stay in the component
export function useContactForm() {
  const { react } = useMascot()
  const [formData, setFormData] = useState<ContactFormData>(EMPTY_FORM_DATA)
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(resetTimer.current), [])

  const resetStatusLater = () => {
    clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => {
      setStatus('idle')
      setFieldErrors({})
    }, STATUS_RESET_MS)
  }

  const setField = (field: ContactField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setFieldErrors({})
    react('thinking')

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus('success')
        setFormData(EMPTY_FORM_DATA)
        react('happy')
      } else {
        const errors = toFieldErrors(await response.json().catch(() => null))
        setFieldErrors(errors)
        setStatus('error')
        // Wrong data is the visitor's mistake, anything else is ours
        react(Object.keys(errors).length > 0 ? 'skeptical' : 'sad')
      }
    } catch {
      setStatus('error')
      react('sad')
    } finally {
      setIsLoading(false)
      resetStatusLater()
    }
  }

  // The browser stops the form on its own when a field is empty or wrong, before handleSubmit
  const handleInvalid = () => react('skeptical')

  return { formData, fieldErrors, status, isLoading, setField, handleSubmit, handleInvalid }
}
