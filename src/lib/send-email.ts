import { Resend } from 'resend'
import { EmailTemplate } from '@/components/email-template'

type Message = {
  fullName: string
  email: string
  cellphone?: string
  message: string
}

// Sends me the message written in the contact form. Gives back null when it could not be sent
export async function sendEmail({ fullName, email, cellphone, message }: Message) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY not found')
    return null
  }

  try {
    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Zywel <onboarding@resend.dev>',
      to: ['zywelf@gmail.com'],
      subject: `Portfolio: nuovo messaggio da ${fullName}`,
      react: EmailTemplate({ fullName, email, cellphone, message }),
    })

    if (error) {
      console.error('Resend error:', error)
      return null
    }
    return data
  } catch (error) {
    console.error('Catch error:', error)
    return null
  }
}
