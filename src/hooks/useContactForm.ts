'use client'
import { useEffect, useRef, useState } from 'react'
import { useMascot } from '@/components/layout/MascotProvider'
import type { ContactField, ContactFormData } from '@/lib/contact-schema'
import { sendMessage, type FieldErrors } from '@/lib/send-message'

type Status = 'idle' | 'success' | 'error'

const EMPTY_FORM_DATA: ContactFormData = {
  fullName: '',
  email: '',
  cellphone: '',
  message: '',
}

// How long the result and the errors stay on the page
const STATUS_RESET_MS = 4000

// Keeps what is written in the contact form and sends it. What it looks like is in Contact.tsx
export function useContactForm() {
  const { react } = useMascot()
  const [formData, setFormData] = useState<ContactFormData>(EMPTY_FORM_DATA)
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    return () => clearTimeout(resetTimer.current)
  }, [])

  const resetStatusLater = () => {
    clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => {
      setStatus('idle')
      setFieldErrors({})
    }, STATUS_RESET_MS)
  }

  const handleChange = (field: ContactField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSuccess = () => {
    setStatus('success')
    setFormData(EMPTY_FORM_DATA)
    react('happy')
  }

  const handleError = (errors: FieldErrors) => {
    setStatus('error')
    setFieldErrors(errors)

    // Wrong data is the visitor's mistake, anything else is ours
    const hasWrongFields = Object.keys(errors).length > 0
    react(hasWrongFields ? 'skeptical' : 'sad')
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setFieldErrors({})
    react('thinking')

    const { isSent, errors } = await sendMessage(formData)

    if (isSent) {
      handleSuccess()
    } else {
      handleError(errors)
    }
    setIsLoading(false)
    resetStatusLater()
  }

  // The browser stops the form on its own when a field is empty or wrong, before handleSubmit
  const handleInvalid = () => react('skeptical')

  return { formData, fieldErrors, status, isLoading, handleChange, handleSubmit, handleInvalid }
}
