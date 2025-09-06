"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Send, Phone, Mail, MapPin, Clock } from "lucide-react"
import type { Language } from "@/components/language-toggle"
import { contacts, businessInfo } from "@/lib/content"

interface ContactFormProps {
  language: Language
}

export function ContactForm({ language }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Create WhatsApp message with form data
    const whatsappMessage = `${language === "ar" ? "السلام عليكم" : "Bonjour"}!

${language === "ar" ? "الاسم" : "Nom"}: ${formData.name}
${language === "ar" ? "الهاتف" : "Téléphone"}: ${formData.phone}
${language === "ar" ? "الرسالة" : "Message"}: ${formData.message}`

    const encodedMessage = encodeURIComponent(whatsappMessage)
    window.open(`${contacts.whatsappBase}?text=${encodedMessage}`, "_blank")

    // Reset form
    setFormData({ name: "", phone: "", message: "" })
    setIsSubmitting(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Contact Form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-foreground">
            {language === "ar" ? "أرسل لنا رسالة" : "Envoyez-nous un message"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                name="name"
                placeholder={language === "ar" ? "الاسم الكامل" : "Nom complet"}
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            <div>
              <Input
                name="phone"
                type="tel"
                placeholder={language === "ar" ? "رقم الهاتف" : "Numéro de téléphone"}
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            <div>
              <Textarea
                name="message"
                placeholder={language === "ar" ? "رسالتك..." : "Votre message..."}
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Send className="w-4 h-4 mr-2" />
              {isSubmitting
                ? language === "ar"
                  ? "جاري الإرسال..."
                  : "Envoi en cours..."
                : language === "ar"
                  ? "إرسال عبر واتساب"
                  : "Envoyer via WhatsApp"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <div className="space-y-6">
        {/* Contact Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground">
              {language === "ar" ? "معلومات التواصل" : "Informations de contact"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">{contacts.phone}</p>
                <p className="text-sm text-muted-foreground">
                  {language === "ar" ? "واتساب متاح" : "WhatsApp disponible"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">{contacts.email}</p>
                <p className="text-sm text-muted-foreground">
                  {language === "ar" ? "للاستفسارات العامة" : "Pour questions générales"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">{contacts.address[language]}</p>
                <p className="text-sm text-muted-foreground">{language === "ar" ? "تونس، تونس" : "Tunis, Tunisie"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Business Hours */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              {language === "ar" ? "ساعات العمل" : "Heures d'ouverture"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="whitespace-pre-line text-foreground">{businessInfo.hours[language]}</div>
          </CardContent>
        </Card>

        {/* Delivery Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground">
              {language === "ar" ? "معلومات التوصيل" : "Informations de livraison"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="font-medium text-foreground">{businessInfo.delivery.tunis[language]}</p>
            </div>
            <div>
              <p className="font-medium text-foreground">{businessInfo.delivery.tunisia[language]}</p>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-sm text-primary font-medium">{businessInfo.delivery.cost[language]}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{businessInfo.payment[language]}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
