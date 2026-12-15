'use client'
import { useTranslations } from 'next-intl'
import { NavItem } from '@/types'
import Logo from './Logo'
import MobileMenu from './MobileMenu'
import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'

// Links to a section of the same page use a plain <a>, not next/link: when the page is opened with
// a # already in the address, next/link adds the new one after it, like /it#about#contact
const navItems: NavItem[] = [
  {
    title: 'about',
    href: '#about',
  },
  {
    title: 'experience',
    href: '#experience',
  },
  {
    title: 'projects',
    href: '#projects',
  },
  {
    title: 'hobbies',
    href: '#hobbies',
  },
  {
    title: 'contact',
    href: '#contact',
  },
]

const NAV_LINK_CLASS =
  'border-b-2 border-transparent px-1 py-2.5 text-sm text-foreground hover:border-primary hover:text-highlight'

export default function Navbar() {
  const t = useTranslations('nav')

  return (
    // z-60 keeps the bar above the phone menu and its backdrop (both z-50)
    <header className="sticky top-0 z-60 border-b-2 border-border bg-background">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-6 py-3">
        <Logo />

        {/* Phone: hidden. Tablet: second row, full width. Desktop: same row as the logo */}
        <div className="order-last hidden basis-full flex-wrap justify-center gap-x-7 gap-y-1 border-t-2 border-border pt-1 md:flex lg:order-none lg:grow lg:basis-auto lg:gap-x-5 lg:border-t-0 lg:pt-0">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={NAV_LINK_CLASS}>
              {t(item.title)}
            </a>
          ))}
        </div>

        <div className="ml-auto flex gap-2">
          <LanguageToggle className="bg-card px-2.5 text-xs text-foreground md:px-3.5 md:text-sm" />
          <ThemeToggle className="bg-card px-3 text-foreground" />
          <div className="flex md:hidden">
            <MobileMenu navItems={navItems} linkClassName={NAV_LINK_CLASS} />
          </div>
        </div>
      </nav>
    </header>
  )
}
