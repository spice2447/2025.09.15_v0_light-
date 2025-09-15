import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { locales, type Locale } from "@/src/i18n/locales"
import { dict as enDict } from "@/src/i18n/dictionaries/en"
import { dict as ruDict } from "@/src/i18n/dictionaries/ru"
import { generatePageMetadata } from "@/src/lib/seo"
import { Header } from "@/src/components/sections/Navbar/VariantA/Header"
import { Footer } from "@/src/components/sections/Footer/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Target, Cpu } from "lucide-react"

const dictionaries = {
  en: enDict,
  ru: ruDict,
}

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  const dict = dictionaries[params.locale]
  return generatePageMetadata(dict, "about", params.locale)
}

export default function AboutPage({ params }: { params: { locale: Locale } }) {
  if (!locales.includes(params.locale)) {
    notFound()
  }

  const dict = dictionaries[params.locale]
  const t = dict.about

  const icons = [Brain, Target, Cpu]

  return (
    <main className="min-h-screen">
      <Header dict={dict} locale={params.locale} />

      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              <Brain className="mr-2 h-4 w-4" />
              AI-Powered Platform
            </Badge>
            <h1 className="text-4xl font-bold mb-6 text-balance">{t.title}</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">{t.subtitle}</p>
            <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">{t.content}</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-12">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl text-balance">{t.mission.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground text-pretty">{t.mission.description}</p>
              </CardContent>
            </Card>

            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-8 text-center text-balance">{t.technology.title}</h2>
              <p className="text-lg text-muted-foreground text-center mb-12 text-pretty max-w-2xl mx-auto">
                {t.technology.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {t.technology.features.map((feature, index) => {
                  const Icon = icons[index]
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <CardTitle className="text-xl text-balance">{feature.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-pretty">{feature.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer dict={dict} locale={params.locale} />
    </main>
  )
}
