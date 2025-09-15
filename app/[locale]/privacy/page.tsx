import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { locales, type Locale } from "@/src/i18n/locales"
import { dict as enDict } from "@/src/i18n/dictionaries/en"
import { dict as ruDict } from "@/src/i18n/dictionaries/ru"
import { generatePageMetadata } from "@/src/lib/seo"
import { getMarkdownContent } from "@/src/lib/markdown"
import { Header } from "@/src/components/sections/Navbar/VariantA/Header"
import { Footer } from "@/src/components/sections/Footer/Footer"
import { Markdown } from "@/src/components/Markdown"

const dictionaries = {
  en: enDict,
  ru: ruDict,
}

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  const dict = dictionaries[params.locale]
  return {
    title: "Privacy Policy - Qezvoro Invest",
    description: "Privacy policy and data protection information for Qezvoro Invest AI investment platform.",
    ...generatePageMetadata(dict, "home", params.locale),
  }
}

export default async function PrivacyPage({ params }: { params: { locale: Locale } }) {
  if (!locales.includes(params.locale)) {
    notFound()
  }

  const dict = dictionaries[params.locale]
  const content = await getMarkdownContent(params.locale, "privacy")

  return (
    <main className="min-h-screen">
      <Header dict={dict} locale={params.locale} />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Markdown source={content} />
          </div>
        </div>
      </section>

      <Footer dict={dict} locale={params.locale} />
    </main>
  )
}
