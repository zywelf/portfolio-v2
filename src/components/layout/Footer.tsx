import { useTranslations } from 'next-intl'

export default function Footer() {
  const t = useTranslations('footer')

  // Replaces <braces> in the translation with the colored { }
  const renderBraces = () => <span className="text-highlight">{'{ }'}</span>

  return (
    <footer className="border-t-2 border-border bg-background px-6 py-7 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} Zywel Fankam · {t.rich('made_with', { braces: renderBraces })}
    </footer>
  )
}
