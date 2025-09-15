import Link from "next/link"
import type { Dictionary } from "@/src/i18n/types"
import type { Locale } from "@/src/i18n/locales"
import { Logo } from "../Navbar/VariantA/Logo"

interface FooterProps {
  dict: Dictionary
  locale: Locale
}

export function Footer({ dict, locale }: FooterProps) {
  const companyLinks = [
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/reviews`, label: dict.nav.reviews },
    { href: `/${locale}/contacts`, label: dict.nav.contacts },
  ]

  const legalLinks = [
    { href: `/${locale}/privacy`, label: dict.nav.privacy },
    { href: `/${locale}/terms`, label: "Terms of Service" },
  ]

  const supportLinks = [
    { href: `/${locale}/contacts`, label: "Contact Support" },
    { href: `/${locale}/faq`, label: "FAQ" },
  ]

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">{dict.footer.description}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{dict.footer.links.company}</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{dict.footer.links.legal}</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{dict.footer.links.support}</h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">{dict.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
