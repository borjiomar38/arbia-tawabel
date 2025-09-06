"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import type { Language } from "@/components/language-toggle"
import { content } from "@/lib/content"

interface FAQProps {
  language: Language
}

export function FAQ({ language }: FAQProps) {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <section id="faq" className="py-20 bg-secondary/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{content.faq.title[language]}</h2>
          <p className="text-lg text-muted-foreground">
            {language === "ar"
              ? "الأسئلة الأكثر شيوعاً حول منتجاتنا وخدماتنا"
              : "Questions fréquemment posées sur nos produits et services"}
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto">
          {content.faq.items.map((item, index) => (
            <div key={index} className="mb-4">
              <button
                onClick={() => toggleItem(index)}
                className="w-full bg-card border border-border rounded-lg p-6 text-left hover:bg-accent/5 transition-colors duration-200"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground text-pretty">{item.question[language]}</h3>
                  {openItems.includes(index) ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                </div>

                {openItems.includes(index) && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-muted-foreground text-pretty">{item.answer[language]}</p>
                  </div>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
