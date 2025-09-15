"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Dictionary } from "@/src/i18n/types"
import type { Locale } from "@/src/i18n/locales"
import { Logo } from "./Logo"
import { DesktopNav } from "./DesktopNav"
import { MobileMenu } from "./MobileMenu"
import { LanguageSelector } from "./LanguageSelector"
import { MobileToggle } from "./MobileToggle"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  dict: Dictionary
  locale: Locale
}

export function Header({ dict, locale }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/reviews`, label: dict.nav.reviews },
    { href: `/${locale}/privacy`, label: dict.nav.privacy },
    { href: `/${locale}/contacts`, label: dict.nav.contacts },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Logo />
          <DesktopNav navItems={navItems} currentPath={pathname} />
        </div>

        <div className="flex items-center gap-4">
          <LanguageSelector currentLocale={locale} />
          <Button asChild className="hidden md:inline-flex">
            <Link href={`/${locale}/contacts`}>{dict.home.hero.ctaPrimary}</Link>
          </Button>
          <MobileToggle isOpen={isMobileMenuOpen} onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        </div>
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={navItems}
        currentPath={pathname}
        ctaText={dict.home.hero.ctaPrimary}
        ctaHref={`/${locale}/contacts`}
      />
    </header>
  )
}
