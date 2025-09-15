import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Dictionary } from "@/src/i18n/types"
import type { Locale } from "@/src/i18n/locales"
import { Icons } from "@/src/components/ui/icons"

interface HeroSectionProps {
  dict: Dictionary
  locale: Locale
}

export function HeroSection({ dict, locale }: HeroSectionProps) {
  const t = dict.home.hero

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6 text-sm font-medium">
            <Icons.TrendingUp />
            {dict.home.about.stats[1].value} {dict.home.about.stats[1].label}
          </Badge>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance lg:text-6xl">{t.title}</h1>

          <p className="mb-4 text-xl text-muted-foreground text-pretty lg:text-2xl">{t.subtitle}</p>

          <p className="mb-8 text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">{t.description}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href={`/${locale}/contacts`}>
                {t.ctaPrimary}
                <Icons.ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              <Link href={`/${locale}/about`}>{t.ctaSecondary}</Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mb-12">{t.guarantees}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="border-0 bg-muted/50">
              <CardContent className="p-6 text-center">
                <Icons.Users />
                <div className="text-2xl font-bold text-primary">{dict.home.about.stats[0].value}</div>
                <div className="text-sm text-muted-foreground">{dict.home.about.stats[0].label}</div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-muted/50">
              <CardContent className="p-6 text-center">
                <Icons.TrendingUp />
                <div className="text-2xl font-bold text-primary">{dict.home.about.stats[2].value}</div>
                <div className="text-sm text-muted-foreground">{dict.home.about.stats[2].label}</div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-muted/50">
              <CardContent className="p-6 text-center">
                <Icons.Shield />
                <div className="text-2xl font-bold text-primary">{dict.home.about.stats[3].value}</div>
                <div className="text-sm text-muted-foreground">{dict.home.about.stats[3].label}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
