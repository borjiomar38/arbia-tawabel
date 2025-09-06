export interface BilingualContent {
  ar: string
  fr: string
}

export interface Product {
  id: string
  name: BilingualContent
  description: BilingualContent
  weight: string
  price: number
  image: string
  imageAlt: BilingualContent
  whatsappText: BilingualContent
  badge?: BilingualContent
}

export const content = {
  nav: {
    home: { ar: "الرئيسية", fr: "Accueil" },
    products: { ar: "منتجاتنا", fr: "Produits" },
    about: { ar: "حولنا", fr: "À propos" },
    testimonials: { ar: "آراء الزبائن", fr: "Avis clients" },
    faq: { ar: "أسئلة شائعة", fr: "FAQ" },
    contact: { ar: "تواصل", fr: "Contact" },
  },

  hero: {
    headline: {
      ar: "توابل أصيلة وهريسة تونسية على ذوق الدار",
      fr: "Épices authentiques & harissa tunisienne",
    },
    subtitle: {
      ar: "مكوّنات طبيعية، نطحن طازج ونوصّل لكل الولايات.",
      fr: "Ingrédients naturels, mouture fraîche et livraison partout en Tunisie.",
    },
    ctaWhatsapp: { ar: "اطلب عبر واتساب", fr: "Commander sur WhatsApp" },
    ctaProducts: { ar: "تصفّح المنتجات", fr: "Voir les produits" },
  },

  about: {
    title: { ar: "حولنا", fr: "À propos" },
    description: {
      ar: "نحضّر توابلنا يدويًا بوصفات عائلية، ونطحن على الطلب باش توصلك طازجة وبريحة تعمّر الدار.",
      fr: "Nous préparons nos épices artisanalement avec des recettes familiales. Mouture à la demande pour une fraîcheur maximale.",
    },
    highlights: [
      { ar: "طبيعي %100", fr: "100% naturel" },
      { ar: "طحن طازج", fr: "Mouture fraîche" },
      { ar: "وصفات عائلية", fr: "Recettes familiales" },
      { ar: "توصيل سريع", fr: "Livraison rapide" },
    ],
  },

  testimonials: {
    title: { ar: "آراء الزبائن", fr: "Avis clients" },
    items: [
      {
        text: { ar: "الهريسة بنينة برشا!", fr: "Harissa excellente !" },
        author: { ar: "سلوى، سوسة", fr: "Salwa, Sousse" },
      },
      {
        text: { ar: "الخدمة سريعة والتغليف محترم.", fr: "Livraison rapide et emballage soigné." },
        author: { ar: "مروان، تونس", fr: "Marouane, Tunis" },
      },
      {
        text: { ar: "النكهات أصلية.", fr: "Saveurs authentiques." },
        author: { ar: "آمنة، صفاقس", fr: "Amna, Sfax" },
      },
    ],
  },

  faq: {
    title: { ar: "أسئلة شائعة", fr: "FAQ" },
    items: [
      {
        question: { ar: "كيفاش نوصلّو الطلب؟", fr: "Comment se passe la livraison ?" },
        answer: {
          ar: "نوصلّو داخل تونس الكبرى خلال 24–48 ساعة وباقي الولايات خلال 48–72 ساعة.",
          fr: "Grand Tunis en 24–48h, autres gouvernorats en 48–72h.",
        },
      },
      {
        question: { ar: "طرق الدفع؟", fr: "Modes de paiement ?" },
        answer: {
          ar: "عند الاستلام أو تحويل بريدي/بنكي حسب المتاح.",
          fr: "À la livraison ou virement (postal/bancaire).",
        },
      },
      {
        question: { ar: "مستوى الحِرّيفة؟", fr: "Niveau de piquant ?" },
        answer: {
          ar: 'متوفر كلاسيك و"هوت" للحار بزاف.',
          fr: 'Classique et "Hot" très relevé.',
        },
      },
    ],
  },

  contact: {
    title: { ar: "تواصل", fr: "Contact" },
    whatsappCta: { ar: "تواصل عبر واتساب", fr: "Nous contacter sur WhatsApp" },
    facebookCta: { ar: "تابعنا على فيسبوك", fr: "Suivez-nous sur Facebook" },
    emailCta: { ar: "أرسل رسالة إلكترونية", fr: "Envoyer un e-mail" },
    phoneCta: { ar: "اتصل بنا", fr: "Nous contacter" },
    addressCta: { ar: "عنواننا", fr: "Notre adresse" },
  },

  footer: {
    copyright: { ar: "© جميع الحقوق محفوظة", fr: "© Tous droits réservés" },
    policies: {
      returns: { ar: "الاسترجاع", fr: "Retours" },
      privacy: { ar: "الخصوصية", fr: "Confidentialité" },
    },
  },

  badges: {
    natural: { ar: "طبيعي %100", fr: "100% naturel" },
    noColors: { ar: "بدون ألوان صناعية", fr: "Sans colorants" },
    freshGround: { ar: "طحن طازج", fr: "Mouture fraîche" },
  },
}

export const products: Product[] = [
  {
    id: "1",
    name: { ar: "هريسة تونسية تقليدية 200غ", fr: "Harissa tunisienne 200g" },
    description: { ar: "حارة متوازنة، بدون إضافات صناعية", fr: "Piment équilibré, sans additifs" },
    weight: "200g",
    price: 8.5,
    image: "/traditional-tunisian-harissa-jar-red-pepper-paste.jpg",
    imageAlt: { ar: "هريسة تونسية تقليدية في برطمان", fr: "Harissa tunisienne traditionnelle en pot" },
    whatsappText: { ar: "نحب نطلب: هريسة 200غ", fr: "Commande: Harissa 200g" },
  },
  {
    id: "2",
    name: { ar: "فلفل أكحل مطحون 100غ", fr: "Poivre noir moulu 100g" },
    description: { ar: "طحن طازج، عطر قوي", fr: "Mouture fraîche, arôme intense" },
    weight: "100g",
    price: 6.0,
    image: "/ground-black-pepper-spice-powder.jpg",
    imageAlt: { ar: "فلفل أسود مطحون", fr: "Poivre noir moulu" },
    whatsappText: { ar: "نحب نطلب: فلفل أكحل 100غ", fr: "Commande: Poivre noir 100g" },
  },
  {
    id: "3",
    name: { ar: "كمّون مرحي 100غ", fr: "Cumin moulu 100g" },
    description: { ar: "اختيار أوّل للكسكسي والمرقة", fr: "Idéal pour couscous & ragoûts" },
    weight: "100g",
    price: 5.5,
    image: "/ground-cumin-spice-brown-powder.jpg",
    imageAlt: { ar: "كمون مطحون", fr: "Cumin moulu" },
    whatsappText: { ar: "نحب نطلب: كمّون 100غ", fr: "Commande: Cumin 100g" },
  },
  {
    id: "4",
    name: { ar: "كزبرة/كروية 100غ", fr: "Coriandre moulue 100g" },
    description: { ar: "طعم دافئ، وصفات تقليدية", fr: "Saveur chaude, recettes traditionnelles" },
    weight: "100g",
    price: 5.0,
    image: "/ground-coriander-spice-seeds.jpg",
    imageAlt: { ar: "كزبرة مطحونة", fr: "Coriandre moulue" },
    whatsappText: { ar: "نحب نطلب: كزبرة 100غ", fr: "Commande: Coriandre 100g" },
  },
  {
    id: "5",
    name: { ar: 'هريسة "هوت" 200غ', fr: 'Harissa "Hot" 200g' },
    description: { ar: "حارة برشا لعشّاق النار", fr: "Bien relevée" },
    weight: "200g",
    price: 9.0,
    image: "/spicy-hot-harissa-red-chili-paste-jar.jpg",
    imageAlt: { ar: "هريسة حارة جداً", fr: "Harissa très piquante" },
    whatsappText: { ar: "نحب نطلب: هريسة هوت 200غ", fr: "Commande: Harissa Hot 200g" },
  },
  {
    id: "6",
    name: { ar: "رأس الحانوت 80غ", fr: "Ras el hanout 80g" },
    description: { ar: "خلطة بهارات مغاربية", fr: "Mélange d'épices maghrébin" },
    weight: "80g",
    price: 7.0,
    image: "/ras-el-hanout-spice-blend-moroccan-mix.jpg",
    imageAlt: { ar: "خلطة رأس الحانوت", fr: "Mélange ras el hanout" },
    whatsappText: { ar: "نحب نطلب: رأس الحانوت 80غ", fr: "Commande: Ras el hanout 80g" },
  },
]

// WhatsApp and social media links (replace with actual URLs)
export const contacts = {
  whatsappBase: "https://wa.me/21698765432", // Tunisian phone number format
  facebook: "https://facebook.com/epices.maison.tunisie",
  email: "contact@epicesmaison.tn",
  phone: "+216 98 765 432",
  address: {
    ar: "شارع الحبيب بورقيبة، تونس العاصمة",
    fr: "Avenue Habib Bourguiba, Tunis",
  },
  whatsappMessages: {
    general: {
      ar: "السلام عليكم! أريد الاستفسار عن منتجاتكم.",
      fr: "Bonjour! Je souhaite me renseigner sur vos produits.",
    },
    order: {
      ar: "السلام عليكم! أريد طلب توابل من متجركم.",
      fr: "Bonjour! Je souhaite commander des épices de votre boutique.",
    },
    support: {
      ar: "السلام عليكم! عندي سؤال حول طلبي.",
      fr: "Bonjour! J'ai une question concernant ma commande.",
    },
  },
}

// Business hours and delivery info
export const businessInfo = {
  hours: {
    ar: "من الاثنين إلى السبت: 8:00 - 20:00\nالأحد: 9:00 - 18:00",
    fr: "Lundi au Samedi: 8h00 - 20h00\nDimanche: 9h00 - 18h00",
  },
  delivery: {
    tunis: {
      ar: "تونس الكبرى: 24-48 ساعة",
      fr: "Grand Tunis: 24-48h",
    },
    tunisia: {
      ar: "باقي الولايات: 48-72 ساعة",
      fr: "Autres gouvernorats: 48-72h",
    },
    cost: {
      ar: "التوصيل مجاني للطلبات فوق 50 د.ت",
      fr: "Livraison gratuite pour commandes > 50 TND",
    },
  },
  payment: {
    ar: "الدفع عند الاستلام أو تحويل بنكي",
    fr: "Paiement à la livraison ou virement bancaire",
  },
}
