import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import type { Language } from "@/components/language-toggle"
import { content } from "@/lib/content"

interface TestimonialsProps {
  language: Language
}

export function Testimonials({ language }: TestimonialsProps) {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {content.testimonials.title[language]}
          </h2>
          <p className="text-lg text-muted-foreground">
            {language === "ar" ? "ماذا يقول عملاؤنا عن منتجاتنا" : "Ce que disent nos clients de nos produits"}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {content.testimonials.items.map((testimonial, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-foreground mb-4 text-pretty">"{testimonial.text[language]}"</blockquote>

                {/* Author */}
                <cite className="text-sm text-muted-foreground not-italic">— {testimonial.author[language]}</cite>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
