import { useTranslations } from 'next-intl'

export default function Footer() {
  const t = useTranslations('footer')

  return (
    <footer className="border-t-2 border-border bg-background px-6 py-7 text-center text-sm text-muted-foreground">
      {/* <braces> in the translation becomes the colored { }, so each language can place it where it fits */}
      © {new Date().getFullYear()} Zywel Fankam ·{' '}
      {t.rich('made_with', { braces: () => <span className="text-highlight">{'{ }'}</span> })}
    </footer>
  )
}
