'use client'

import { useTranslations } from 'next-intl'
import { Loader2 } from 'lucide-react'
import Section from '../layout/Section'
import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'
import Mascot from '../ui/Mascot'
import FormField from '../ui/FormField'
import { PIXEL_BUTTON, PLAY_ICON } from '../ui/styles'
import { useContactForm } from '@/hooks/useContactForm'
import { cn } from '@/lib/utils'
import type { ContactField } from '@/lib/contact-schema'

type Field = {
  id: ContactField
  type?: 'text' | 'email' | 'tel'
  required?: boolean
  multiline?: boolean
}

const FIELDS: Field[] = [
  { id: 'fullName', type: 'text', required: true },
  { id: 'email', type: 'email', required: true },
  { id: 'cellphone', type: 'tel' },
  { id: 'message', multiline: true, required: true },
]

export default function Contact() {
  const t = useTranslations('contact')
  const { formData, fieldErrors, status, isLoading, handleChange, handleSubmit, handleInvalid } =
    useContactForm()

  return (
    <Section id="contact" className="reveal pb-24">
      <SectionTitle>{t('title')}</SectionTitle>
      <div className="flex flex-col items-center gap-10 lg:flex-row">
        <Card className="w-full md:p-7 lg:flex-1">
          <form
            onSubmit={handleSubmit}
            onInvalidCapture={handleInvalid}
            className="grid gap-5 md:grid-cols-3"
          >
            {FIELDS.map((field) => {
              const errorCode = fieldErrors[field.id]
              return (
                <FormField
                  key={field.id}
                  {...field}
                  label={t(field.id)}
                  value={formData[field.id]}
                  error={errorCode && t(`errors.${errorCode}`)}
                  onChange={(value) => handleChange(field.id, value)}
                />
              )
            })}
            <div className="col-span-full flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className={cn(
                  PIXEL_BUTTON,
                  'gap-2 bg-primary px-5 text-primary-foreground disabled:pointer-events-none disabled:opacity-50'
                )}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    {t('sending')}
                  </>
                ) : (
                  <>
                    {t('send')} <span aria-hidden="true">{PLAY_ICON}</span>
                  </>
                )}
              </button>
              {/* aria-live makes screen readers read the result out loud */}
              <div aria-live="polite" className="text-sm font-bold">
                {status === 'success' && <p className="text-highlight">{t('success')}</p>}
                {status === 'error' && <p className="text-destructive">{t('error')}</p>}
              </div>
            </div>
          </form>
        </Card>

        {/* The space above the mascot is kept for its speech bubble */}
        <div className="flex h-72 w-60 shrink-0 items-end justify-center">
          <Mascot place="contact" className="w-48" />
        </div>
      </div>
    </Section>
  )
}
