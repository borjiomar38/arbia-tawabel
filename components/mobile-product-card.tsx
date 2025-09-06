"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Plus, Minus } from "lucide-react"
import { useState } from "react"
import type { Language } from "@/components/language-toggle"
import type { Product } from "@/lib/content"
import { contacts, content } from "@/lib/content"
import Image from "next/image"

interface MobileProductCardProps {
  product: Product
  language: Language
}

export function MobileProductCard({ product, language }: MobileProductCardProps) {
  const [quantity, setQuantity] = useState(1)
  const [isExpanded, setIsExpanded] = useState(false)

  const orderProduct = () => {
    const quantityText = quantity > 1 ? ` (${quantity} ${language === "ar" ? "قطع" : "pièces"})` : ""
    const message = `${product.whatsappText[language]}${quantityText}`
    const encodedMessage = encodeURIComponent(message)
    window.open(`${contacts.whatsappBase}?text=${encodedMessage}`, "_blank")
  }

  const incrementQuantity = () => setQuantity((prev) => Math.min(prev + 1, 10))
  const decrementQuantity = () => setQuantity((prev) => Math.max(prev - 1, 1))

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 touch-manipulation">
      {/* Product Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.imageAlt[language]}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className="bg-secondary/90 text-secondary-foreground text-xs">
            {content.badges.natural[language]}
          </Badge>
        </div>

        {/* Quick Order Button Overlay */}
        <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
          <Button
            size="sm"
            className="bg-primary/90 hover:bg-primary text-primary-foreground backdrop-blur-sm"
            onClick={orderProduct}
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            {language === "ar" ? "طلب سريع" : "Commande rapide"}
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-base text-foreground leading-tight flex-1 text-balance">
            {product.name[language]}
          </h3>
          <span className="text-lg font-bold text-primary ml-2 flex-shrink-0">
            {product.price.toFixed(1)} {language === "ar" ? "د.ت" : "TND"}
          </span>
        </div>

        <p className="text-sm text-muted-foreground mb-3 text-pretty">{product.description[language]}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">{product.weight}</span>

          {/* Expandable Details Button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm text-primary hover:text-primary/80 transition-colors touch-manipulation"
          >
            {isExpanded
              ? language === "ar"
                ? "إخفاء التفاصيل"
                : "Masquer détails"
              : language === "ar"
                ? "عرض التفاصيل"
                : "Voir détails"}
          </button>
        </div>

        {/* Expandable Content */}
        {isExpanded && (
          <div className="mb-4 p-3 bg-secondary/10 rounded-lg border border-secondary/20">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{language === "ar" ? "الوزن:" : "Poids:"}</span>
                <span className="text-foreground">{product.weight}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{language === "ar" ? "المنشأ:" : "Origine:"}</span>
                <span className="text-foreground">{language === "ar" ? "تونس" : "Tunisie"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{language === "ar" ? "التوصيل:" : "Livraison:"}</span>
                <span className="text-foreground">{language === "ar" ? "24-72 ساعة" : "24-72h"}</span>
              </div>
            </div>
          </div>
        )}

        {/* Quantity Selector */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-foreground">{language === "ar" ? "الكمية:" : "Quantité:"}</span>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={decrementQuantity}
              disabled={quantity <= 1}
              className="w-8 h-8 p-0 touch-manipulation bg-transparent"
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="w-8 text-center font-medium text-foreground">{quantity}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={incrementQuantity}
              disabled={quantity >= 10}
              className="w-8 h-8 p-0 touch-manipulation"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Order Button */}
        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground touch-manipulation h-12"
          onClick={orderProduct}
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          {language === "ar" ? "اطلب الآن" : "Commander maintenant"}
          {quantity > 1 && <span className="ml-2 bg-primary-foreground/20 px-2 py-1 rounded text-xs">{quantity}</span>}
        </Button>
      </div>
    </div>
  )
}
