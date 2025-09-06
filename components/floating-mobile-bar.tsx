"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Facebook, Phone, ShoppingCart } from "lucide-react"
import { useState, useEffect } from "react"
import type { Language } from "@/components/language-toggle"
import { contacts } from "@/lib/content"

interface FloatingMobileBarProps {
  language: Language
}

export function FloatingMobileBar({ language }: FloatingMobileBarProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  // Hide/show bar based on scroll direction
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Show bar when scrolling up or at top, hide when scrolling down
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  const openWhatsApp = () => {
    const message = encodeURIComponent(contacts.whatsappMessages.order[language])
    window.open(`${contacts.whatsappBase}?text=${message}`, "_blank")
  }

  const openFacebook = () => {
    window.open(contacts.facebook, "_blank")
  }

  const callPhone = () => {
    window.open(`tel:${contacts.phone}`, "_self")
  }

  const scrollToProducts = () => {
    const element = document.getElementById("products")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div
      className={`fixed bottom-4 left-4 right-4 z-50 md:hidden transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-card/95 backdrop-blur-md border border-border rounded-2xl shadow-lg overflow-hidden">
        {/* Main Action Buttons */}
        <div className="flex gap-2 p-3">
          <Button
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground h-12 touch-manipulation"
            onClick={openWhatsApp}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            <span className="font-medium">{language === "ar" ? "واتساب" : "WhatsApp"}</span>
          </Button>

          <Button
            variant="outline"
            className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-12 touch-manipulation bg-transparent"
            onClick={scrollToProducts}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            <span className="font-medium">{language === "ar" ? "المنتجات" : "Produits"}</span>
          </Button>
        </div>

        {/* Secondary Actions */}
        <div className="flex border-t border-border">
          <button
            onClick={openFacebook}
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground hover:text-primary hover:bg-accent/50 transition-colors touch-manipulation"
          >
            <Facebook className="w-4 h-4" />
            <span>{language === "ar" ? "فيسبوك" : "Facebook"}</span>
          </button>

          <div className="w-px bg-border" />

          <button
            onClick={callPhone}
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground hover:text-primary hover:bg-accent/50 transition-colors touch-manipulation"
          >
            <Phone className="w-4 h-4" />
            <span>{language === "ar" ? "اتصال" : "Appeler"}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
