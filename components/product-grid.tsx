"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Grid, List } from "lucide-react"
import { useState } from "react"
import type { Language } from "@/components/language-toggle"
import { products, contacts, content } from "@/lib/content"
import { MobileProductCard } from "@/components/mobile-product-card"
import Image from "next/image"

interface ProductGridProps {
  language: Language
}

export function ProductGrid({ language }: ProductGridProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const orderProduct = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    if (product) {
      const message = encodeURIComponent(product.whatsappText[language])
      window.open(`${contacts.whatsappBase}?text=${message}`, "_blank")
    }
  }

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{content.nav.products[language]}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            {language === "ar"
              ? "مجموعة متنوعة من التوابل الطبيعية والهريسة التونسية الأصيلة"
              : "Une sélection variée d'épices naturelles et de harissa tunisienne authentique"}
          </p>

          {/* View Mode Toggle - Mobile Only */}
          <div className="flex justify-center mb-8 md:hidden">
            <div className="flex bg-card border border-border rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="touch-manipulation"
              >
                <Grid className="w-4 h-4 mr-2" />
                {language === "ar" ? "شبكة" : "Grille"}
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="touch-manipulation"
              >
                <List className="w-4 h-4 mr-2" />
                {language === "ar" ? "قائمة" : "Liste"}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden">
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {products.map((product) => (
                <MobileProductCard key={product.id} product={product} language={language} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <div key={product.id} className="bg-card border border-border rounded-lg p-4 flex gap-4">
                  <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.imageAlt[language]}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground mb-1 text-balance">{product.name[language]}</h3>
                    <p className="text-sm text-muted-foreground mb-2 text-pretty">{product.description[language]}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">
                        {product.price.toFixed(1)} {language === "ar" ? "د.ت" : "TND"}
                      </span>
                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground touch-manipulation"
                        onClick={() => orderProduct(product.id)}
                      >
                        <MessageCircle className="w-4 h-4 mr-1" />
                        {language === "ar" ? "اطلب" : "Commander"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Desktop View */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/20"
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.imageAlt[language]}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-secondary/90 text-secondary-foreground">
                      {content.badges.natural[language]}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6">
                <h3 className="font-semibold text-lg text-foreground mb-2 text-balance">{product.name[language]}</h3>
                <p className="text-muted-foreground text-sm mb-4 text-pretty">{product.description[language]}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{product.weight}</span>
                  <span className="text-xl font-bold text-primary">
                    {product.price.toFixed(1)} {language === "ar" ? "د.ت" : "TND"}
                  </span>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => orderProduct(product.id)}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {language === "ar" ? "اطلب الآن" : "Commander"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
