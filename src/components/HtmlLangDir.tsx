import type React from "react"
import type { Locale } from "@/src/i18n/locales"

interface HtmlLangDirProps {
  locale: Locale
  children: React.ReactNode
}

export function HtmlLangDir({ locale, children }: HtmlLangDirProps) {
  return (
    <html lang={locale} dir="ltr" className="scroll-smooth">
      {children}
    </html>
  )
}
