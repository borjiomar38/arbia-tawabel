"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, ArrowDown } from "lucide-react"
import type { Language } from "@/components/language-toggle"
import { content, contacts } from "@/lib/content"

interface HeroProps {
  language: Language
}

export function Hero({ language }: HeroProps) {
  const scrollToProducts = () => {
    const element = document.getElementById("products")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent(contacts.whatsappMessages.order[language])
    window.open(`${contacts.whatsappBase}?text=${message}`, "_blank")
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/10 to-accent/20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('/spice-pattern.jpg')] bg-repeat opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 py-20 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
            {content.hero.headline[language]}
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            {content.hero.subtitle[language]}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
              onClick={openWhatsApp}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {content.hero.ctaWhatsapp[language]}
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              onClick={scrollToProducts}
            >
              {content.hero.ctaProducts[language]}
              <ArrowDown className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Quality Badges */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border">
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              {content.badges.natural[language]}
            </div>
            <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border">
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              {content.badges.noColors[language]}
            </div>
            <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border">
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              {content.badges.freshGround[language]}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
