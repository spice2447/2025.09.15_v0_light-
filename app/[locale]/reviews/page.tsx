import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { locales, type Locale } from "@/src/i18n/locales"
import { dict as enDict } from "@/src/i18n/dictionaries/en"
import { dict as ruDict } from "@/src/i18n/dictionaries/ru"
import { generatePageMetadata } from "@/src/lib/seo"
import { Header } from "@/src/components/sections/Navbar/VariantA/Header"
import { Footer } from "@/src/components/sections/Footer/Footer"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star, MessageSquare, MapPin } from "lucide-react"

const dictionaries = {
  en: enDict,
  ru: ruDict,
}

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  const dict = dictionaries[params.locale]
  return generatePageMetadata(dict, "reviews", params.locale)
}

export default function ReviewsPage({ params }: { params: { locale: Locale } }) {
  if (!locales.includes(params.locale)) {
    notFound()
  }

  const dict = dictionaries[params.locale]
  const t = dict.reviews

  return (
    <main className="min-h-screen">
      <Header dict={dict} locale={params.locale} />

      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              <MessageSquare className="mr-2 h-4 w-4" />
              User Reviews
            </Badge>
            <h1 className="text-4xl font-bold mb-6 text-balance">{t.title}</h1>
            <p className="text-xl text-muted-foreground text-pretty">{t.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {t.items.map((review, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                      ))}
                    </div>

                    <blockquote className="text-lg text-muted-foreground mb-6 text-pretty leading-relaxed">
                      "{review.text}"
                    </blockquote>

                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                          {review.author.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-lg">{review.author}</div>
                        <div className="text-muted-foreground">{review.role}</div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {review.location}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-16">
              <div className="inline-flex items-center gap-2 bg-muted/50 rounded-full px-6 py-3">
                <Star className="h-5 w-5 fill-primary text-primary" />
                <span className="font-semibold">4.9/5</span>
                <span className="text-muted-foreground">from 50,000+ reviews</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer dict={dict} locale={params.locale} />
    </main>
  )
}
