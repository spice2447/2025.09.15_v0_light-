import { notFound } from "next/navigation"
import { locales, type Locale } from "@/src/i18n/locales"
import { dict as enDict } from "@/src/i18n/dictionaries/en"
import { dict as ruDict } from "@/src/i18n/dictionaries/ru"
import { Header } from "@/src/components/sections/Navbar/VariantA/Header"
import { HeroSection } from "@/src/components/sections/Hero/HeroSection"
import { AboutSection } from "@/src/components/sections/About/AboutSection"
import { FeaturesSection } from "@/src/components/sections/Features/FeaturesSection"
import { TestimonialsSection } from "@/src/components/sections/Testimonials/TestimonialsSection"
import { PricingSection } from "@/src/components/sections/Pricing/PricingSection"
import { FAQSection } from "@/src/components/sections/FAQ/FAQSection"
import { CTASection } from "@/src/components/sections/CTA/CTASection"
import { Footer } from "@/src/components/sections/Footer/Footer"

const dictionaries = {
  en: enDict,
  ru: ruDict,
}

export default function HomePage({ params }: { params: { locale: Locale } }) {
  if (!locales.includes(params.locale)) {
    notFound()
  }

  const dict = dictionaries[params.locale]

  return (
    <main className="min-h-screen">
      <Header dict={dict} locale={params.locale} />
      <HeroSection dict={dict} locale={params.locale} />
      <AboutSection dict={dict} />
      <FeaturesSection dict={dict} />
      <TestimonialsSection dict={dict} />
      <PricingSection dict={dict} />
      <FAQSection dict={dict} />
      <CTASection dict={dict} locale={params.locale} />
      <Footer dict={dict} locale={params.locale} />
    </main>
  )
}
