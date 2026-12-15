'use client'

import Link from 'next/link'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet'
import { useTranslations } from 'next-intl'
import { NavItem } from '@/types'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { PIXEL_BUTTON } from '../ui/styles'

type MobileMenuProps = {
  navItems: NavItem[]
  linkClassName?: string
}

export default function MobileMenu({ navItems, linkClassName }: MobileMenuProps) {
  const t = useTranslations('nav')
  const [isOpen, setIsOpen] = useState(false)

  const closeSheet = () => {
    setIsOpen(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger aria-label="Menu" className={cn(PIXEL_BUTTON, 'bg-card px-3 text-foreground')}>
        <Menu size={20} aria-hidden="true" />
      </SheetTrigger>
      {/* Opens right under the bar, which is 70px tall on phones (top-17.5) */}
      <SheetContent
        side="top"
        className="gap-0 border-border bg-background px-6 pt-2 pb-4 shadow-none data-[side=top]:top-17.5 data-[side=top]:border-b-2"
        showCloseButton={false}
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        {navItems.map((item) => (
          <Link key={item.title} href={item.href} onClick={closeSheet} className={linkClassName}>
            {t(item.title)}
          </Link>
        ))}
      </SheetContent>
    </Sheet>
  )
}
