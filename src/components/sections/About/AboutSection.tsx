import { Card, CardContent } from "@/components/ui/card"
import type { Dictionary } from "@/i18n/types"
import { BarChart3, Globe, Shield, Clock } from "lucide-react"

interface AboutSectionProps {
  dict: Dictionary
}

export function AboutSection({ dict }: AboutSectionProps) {
  const t = dict.home.about

  const icons = [BarChart3, Globe, Shield, Clock, BarChart3]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 text-balance">{t.title}</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {t.stats.map((stat, index) => {
            const Icon = icons[index]
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground text-balance">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
