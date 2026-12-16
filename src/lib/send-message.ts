import type { ContactErrorCode, ContactField, ContactFormData } from './contact-schema'

export type FieldErrors = Partial<Record<ContactField, ContactErrorCode>>

// One problem found by zod. Example: { path: ['email'], message: 'invalidEmail' }
type Issue = {
  path: ContactField[]
  message: ContactErrorCode
}

// Keeps only the first error of each field. Example: { email: 'invalidEmail' }
function getFieldErrors(issues: Issue[]) {
  const errors: FieldErrors = {}

  issues.forEach((issue) => {
    const field = issue.path[0]
    if (field && !errors[field]) {
      errors[field] = issue.message
    }
  })
  return errors
}

// Sends the contact form to our API. When something is wrong, it also says which fields to fix
export async function sendMessage(formData: ContactFormData) {
  const noErrors: FieldErrors = {}

  try {
    const response = await fetch('/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })

    if (response.ok) {
      return { isSent: true, errors: noErrors }
    }

    // The error is a list when some fields are wrong, and a text when the email could not be sent
    const { error } = await response.json()
    const errors = Array.isArray(error) ? getFieldErrors(error) : noErrors
    return { isSent: false, errors }
  } catch {
    // No connection, or an answer that can't be read
    return { isSent: false, errors: noErrors }
  }
}
