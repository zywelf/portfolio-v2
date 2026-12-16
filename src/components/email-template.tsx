import { Html, Body, Container, Heading, Text, Hr, Section } from '@react-email/components'

// Emails can't read the colors of the site, so they are written here: same amber as the dark theme
const AMBER = '#ffb86a'
const LIGHT_AMBER = '#ffb86a33'
const TEXT_COLOR = '#ededed'

type EmailRowProps = {
  label: string
  value: string
}

function EmailRow({ label, value }: EmailRowProps) {
  return (
    <Text style={{ color: TEXT_COLOR, fontSize: '14px', margin: '8px 0' }}>
      <strong style={{ color: AMBER }}>{label}:</strong> {value}
    </Text>
  )
}

type EmailTemplateProps = {
  fullName: string
  email: string
  cellphone?: string
  message: string
}

export function EmailTemplate({ fullName, email, cellphone, message }: EmailTemplateProps) {
  return (
    <Html>
      <Body style={{ backgroundColor: '#0a0a0a', fontFamily: 'monospace' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
          <Heading style={{ color: AMBER, fontSize: '24px', marginBottom: '8px' }}>
            Nuovo messaggio dal portfolio
          </Heading>
          <Hr style={{ borderColor: LIGHT_AMBER, marginBottom: '24px' }} />
          <Section>
            <EmailRow label="Nome" value={fullName} />
            <EmailRow label="Email" value={email} />
            {cellphone && <EmailRow label="Cellulare" value={cellphone} />}
          </Section>
          <Hr style={{ borderColor: LIGHT_AMBER, margin: '24px 0' }} />
          <Heading as="h2" style={{ color: AMBER, fontSize: '16px', marginBottom: '8px' }}>
            Messaggio
          </Heading>
          <Text style={{ color: TEXT_COLOR, fontSize: '14px', lineHeight: '1.6' }}>{message}</Text>
        </Container>
      </Body>
    </Html>
  )
}
