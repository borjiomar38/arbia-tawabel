import { CheckCircle } from "lucide-react"
import type { Language } from "@/components/language-toggle"
import { content } from "@/lib/content"

interface AboutProps {
  language: Language
}

export function About({ language }: AboutProps) {
  return (
    <section id="about" className="py-20 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{content.about.title[language]}</h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">{content.about.description[language]}</p>

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-4">
                {content.about.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{highlight[language]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/20">
                <img
                  src="/traditional-tunisian-spice-grinding-mortar-pestle.jpg"
                  alt={language === "ar" ? "طحن التوابل التقليدي" : "Mouture traditionnelle des épices"}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">{language === "ar" ? "طبيعي" : "Naturel"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
