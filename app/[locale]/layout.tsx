import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { locales, type Locale } from "@/src/i18n/locales"
import { dict as enDict } from "@/src/i18n/dictionaries/en"
import { dict as ruDict } from "@/src/i18n/dictionaries/ru"
import { HtmlLangDir } from "@/src/components/HtmlLangDir"
import { generatePageMetadata } from "@/src/lib/seo"

const dictionaries = {
  en: enDict,
  ru: ruDict,
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale }
}): Promise<Metadata> {
  const dict = dictionaries[params.locale]
  return generatePageMetadata(dict, "home", params.locale)
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: Locale }
}) {
  if (!locales.includes(params.locale)) {
    notFound()
  }

  return (
    <HtmlLangDir locale={params.locale}>
      <body className="min-h-screen bg-background font-sans antialiased">{children}</body>
    </HtmlLangDir>
  )
}
