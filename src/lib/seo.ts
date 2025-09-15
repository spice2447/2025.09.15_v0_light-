import type { Metadata } from "next"
import type { Dictionary } from "@/src/i18n/types"
import type { Locale } from "@/src/i18n/locales"

export function generatePageMetadata(dict: Dictionary, page: keyof Dictionary, locale: Locale): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://qezvoro-invest.com"

  const pageData = dict[page] as any
  const title = pageData?.title || dict.home.hero.title
  const description = pageData?.subtitle || pageData?.description || dict.home.hero.description

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${baseUrl}/${locale}`,
      siteName: "Qezvoro Invest",
      locale: locale === "ru" ? "ru_RU" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        en: `${baseUrl}/en`,
        ru: `${baseUrl}/ru`,
      },
    },
  }
}
