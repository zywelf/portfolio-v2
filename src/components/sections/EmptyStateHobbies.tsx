import { useTranslations } from 'next-intl'
import { Gamepad2 } from 'lucide-react'
import Card from '../ui/Card'

export function EmptyState() {
  const t = useTranslations('hobbies')

  return (
    <Card className="items-center py-16 text-center">
      <Gamepad2 className="size-10 text-highlight" aria-hidden />
      <p className="text-sm text-muted-foreground">{t('unavailable')}</p>
    </Card>
  )
}
