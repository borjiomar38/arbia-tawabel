"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Facebook } from "lucide-react"
import type { Language } from "@/components/language-toggle"
import { content, contacts } from "@/lib/content"
import { ContactForm } from "@/components/contact-form"

interface ContactProps {
  language: Language
}

export function Contact({ language }: ContactProps) {
  const openWhatsApp = () => {
    const message = encodeURIComponent(contacts.whatsappMessages.general[language])
    window.open(`${contacts.whatsappBase}?text=${message}`, "_blank")
  }

  const openFacebook = () => {
    window.open(contacts.facebook, "_blank")
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{content.contact.title[language]}</h2>
            <p className="text-lg text-muted-foreground mb-8">
              {language === "ar"
                ? "تواصل معنا للاستفسار أو الطلب. نحن هنا لمساعدتك في اختيار أفضل التوابل"
                : "Contactez-nous pour toute question ou commande. Nous sommes là pour vous aider à choisir les meilleures épices"}
            </p>

            {/* Quick Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
                onClick={openWhatsApp}
              >
                <MessageCircle className="w-6 h-6 mr-3" />
                {content.contact.whatsappCta[language]}
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                onClick={openFacebook}
              >
                <Facebook className="w-6 h-6 mr-3" />
                {content.contact.facebookCta[language]}
              </Button>
            </div>
          </div>

          {/* Contact Form and Info */}
          <ContactForm language={language} />
        </div>
      </div>
    </section>
  )
}
