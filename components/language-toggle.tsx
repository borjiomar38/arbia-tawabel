"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export type Language = "ar" | "fr"

interface LanguageToggleProps {
  onLanguageChange: (lang: Language) => void
  currentLanguage: Language
}

export function LanguageToggle({ onLanguageChange, currentLanguage }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-2 bg-card rounded-lg p-1 border">
      <Button
        variant={currentLanguage === "ar" ? "default" : "ghost"}
        size="sm"
        onClick={() => onLanguageChange("ar")}
        className="text-sm font-medium"
      >
        العربية
      </Button>
      <Button
        variant={currentLanguage === "fr" ? "default" : "ghost"}
        size="sm"
        onClick={() => onLanguageChange("fr")}
        className="text-sm font-medium"
      >
        Français
      </Button>
    </div>
  )
}

// Hook for managing language state
export function useLanguage() {
  const [language, setLanguage] = useState<Language>("ar")

  useEffect(() => {
    // Update document attributes when language changes
    document.documentElement.lang = language
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"

    // Apply appropriate font class
    if (language === "ar") {
      document.body.classList.add("font-arabic")
      document.body.classList.remove("font-sans")
    } else {
      document.body.classList.add("font-sans")
      document.body.classList.remove("font-arabic")
    }
  }, [language])

  return { language, setLanguage }
}
