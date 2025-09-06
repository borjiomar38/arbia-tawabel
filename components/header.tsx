"use client"
import { LanguageToggle, type Language } from "@/components/language-toggle"
import { MobileNavigation } from "@/components/mobile-navigation"
import { content } from "@/lib/content"

interface HeaderProps {
  language: Language
  onLanguageChange: (lang: Language) => void
}

export function Header({ language, onLanguageChange }: HeaderProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">🌶️</span>
            </div>
            <span className="font-bold text-lg text-foreground">
              {language === "ar" ? "توابل الدار" : "Épices Maison"}
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-foreground hover:text-primary transition-colors"
            >
              {content.nav.home[language]}
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className="text-foreground hover:text-primary transition-colors"
            >
              {content.nav.products[language]}
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors"
            >
              {content.nav.about[language]}
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-foreground hover:text-primary transition-colors"
            >
              {content.nav.testimonials[language]}
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-foreground hover:text-primary transition-colors"
            >
              {content.nav.faq[language]}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground hover:text-primary transition-colors"
            >
              {content.nav.contact[language]}
            </button>
          </nav>

          {/* Desktop Language Toggle */}
          <div className="hidden md:block">
            <LanguageToggle currentLanguage={language} onLanguageChange={onLanguageChange} />
          </div>

          {/* Mobile Navigation */}
          <MobileNavigation language={language} onLanguageChange={onLanguageChange} />
        </div>
      </div>
    </header>
  )
}
