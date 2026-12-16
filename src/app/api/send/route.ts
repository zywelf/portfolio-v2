import { contactSchema } from '@/lib/contact-schema'
import { sendEmail } from '@/lib/send-email'

// Gives back null when the request is not valid JSON: the schema then refuses it
async function readBody(request: Request) {
  try {
    return await request.json()
  } catch {
    return null
  }
}

export async function POST(request: Request) {
  const body = await readBody(request)
  const result = contactSchema.safeParse(body)

  if (!result.success) {
    return Response.json({ error: result.error.issues }, { status: 400 })
  }

  const sentEmail = await sendEmail(result.data)

  if (!sentEmail) {
    return Response.json({ error: 'send_failed' }, { status: 500 })
  }
  return Response.json(sentEmail)
}
