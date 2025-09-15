import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Dictionary } from "@/i18n/types"
import type { Locale } from "@/i18n/locales"
import { ArrowRight, Check } from "lucide-react"

interface CTASectionProps {
  dict: Dictionary
  locale: Locale
}

export function CTASection({ dict, locale }: CTASectionProps) {
  const t = dict.home.cta

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto border-0 bg-gradient-to-r from-primary/10 to-primary/5">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4 text-balance">{t.title}</h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">{t.subtitle}</p>

            <Button asChild size="lg" className="text-lg px-8 mb-8">
              <Link href={`/${locale}/contacts`}>
                {t.button}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
              {t.guarantees.map((guarantee, index) => (
                <div key={index} className="flex items-center gap-2 justify-center">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground text-balance">{guarantee}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
