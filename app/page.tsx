"use client"
import { useLanguage } from "@/components/language-toggle"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProductGrid } from "@/components/product-grid"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { FloatingMobileBar } from "@/components/floating-mobile-bar"

export default function HomePage() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="min-h-screen bg-background">
      <Header language={language} onLanguageChange={setLanguage} />
      <main>
        <Hero language={language} />
        <ProductGrid language={language} />
        <About language={language} />
        <Testimonials language={language} />
        <FAQ language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
      <FloatingMobileBar language={language} />
    </div>
  )
}
