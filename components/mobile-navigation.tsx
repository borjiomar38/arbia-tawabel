"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Home, Package, Info, MessageSquare, HelpCircle, Phone } from "lucide-react"
import { LanguageToggle, type Language } from "@/components/language-toggle"
import { content } from "@/lib/content"

interface MobileNavigationProps {
  language: Language
  onLanguageChange: (lang: Language) => void
}

export function MobileNavigation({ language, onLanguageChange }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  // Close menu when clicking outside or on link
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Track active section for highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "products", "about", "testimonials", "faq", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
      setIsOpen(false)
    }
  }

  const navigationItems = [
    { id: "hero", label: content.nav.home[language], icon: Home },
    { id: "products", label: content.nav.products[language], icon: Package },
    { id: "about", label: content.nav.about[language], icon: Info },
    { id: "testimonials", label: content.nav.testimonials[language], icon: MessageSquare },
    { id: "faq", label: content.nav.faq[language], icon: HelpCircle },
    { id: "contact", label: content.nav.contact[language], icon: Phone },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center gap-3">
        <LanguageToggle currentLanguage={language} onLanguageChange={onLanguageChange} />
        <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="touch-manipulation">
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

          {/* Menu Panel */}
          <div className="absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-background border-l border-border shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">🌶️</span>
                </div>
                <span className="font-bold text-lg text-foreground">
                  {language === "ar" ? "توابل الدار" : "Épices Maison"}
                </span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Navigation Items */}
            <nav className="p-6">
              <div className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon
                  const isActive = activeSection === item.id

                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-lg text-left transition-all duration-200 touch-manipulation ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-foreground hover:bg-accent hover:text-accent-foreground"
                      }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </nav>

            {/* Language Toggle in Menu */}
            <div className="p-6 border-t border-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">
                  {language === "ar" ? "اللغة" : "Langue"}
                </span>
                <LanguageToggle currentLanguage={language} onLanguageChange={onLanguageChange} />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
