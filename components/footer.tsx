import type { Language } from "@/components/language-toggle"
import { content } from "@/lib/content"

interface FooterProps {
  language: Language
}

export function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">🌶️</span>
              </div>
              <span className="font-bold text-lg text-foreground">
                {language === "ar" ? "توابل الدار" : "Épices Maison"}
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              {language === "ar"
                ? "توابل طبيعية وهريسة تونسية أصيلة بجودة عالية"
                : "Épices naturelles et harissa tunisienne authentique de haute qualité"}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{language === "ar" ? "روابط مفيدة" : "Liens utiles"}</h3>
            <div className="space-y-2">
              <button className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {content.footer.policies.returns[language]}
              </button>
              <button className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {content.footer.policies.privacy[language]}
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{language === "ar" ? "معلومات التواصل" : "Contact"}</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>{language === "ar" ? "واتساب: +216 XX XXX XXX" : "WhatsApp: +216 XX XXX XXX"}</p>
              <p>{language === "ar" ? "فيسبوك: توابل الدار" : "Facebook: Épices Maison"}</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            {content.footer.copyright[language]} {new Date().getFullYear()}{" "}
            {language === "ar" ? "توابل الدار" : "Épices Maison"}
          </p>
        </div>
      </div>
    </footer>
  )
}
