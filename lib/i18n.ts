// Languages of /links and its pages (training, services). Darja ("ar") is the default and keeps the plain URLs
// (/links, /trainings/<id>, /services/<id>: the Instagram bio link); English and French live under /en/… and /fr/….
// Content translations: data/trainings/translations.ts and data/services/translations.ts. Interface text: `ui` below.

export const LOCALES = ["ar", "en", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
// Locales with a URL prefix (app/[lang]/…)
export const PREFIXED_LOCALES = ["en", "fr"] as const;
export type PrefixedLocale = (typeof PREFIXED_LOCALES)[number];

export function isPrefixedLocale(value: string): value is PrefixedLocale {
  return (PREFIXED_LOCALES as readonly string[]).includes(value);
}

export const localeMeta: Record<
  Locale,
  { name: string; dir: "rtl" | "ltr"; lang: string; intl: string; ogLocale: string }
> = {
  ar: { name: "الدارجة", dir: "rtl", lang: "ar-DZ", intl: "ar-DZ", ogLocale: "ar_DZ" },
  fr: { name: "Français", dir: "ltr", lang: "fr", intl: "fr-FR", ogLocale: "fr_FR" },
  en: { name: "English", dir: "ltr", lang: "en", intl: "en-GB", ogLocale: "en_GB" },
};

// "/links" → "/links" (Darja), "/en/links", "/fr/links"
export function localePath(locale: Locale, path: string) {
  return locale === "ar" ? path : `/${locale}${path}`;
}

// Same page in every language (language switcher, <link rel="alternate">)
export function localePaths(path: string): Record<Locale, string> {
  return { ar: localePath("ar", path), en: localePath("en", path), fr: localePath("fr", path) };
}

// hreflang alternates for generateMetadata
export function languageAlternates(path: string) {
  return { languages: { "ar-DZ": path, en: `/en${path}`, fr: `/fr${path}`, "x-default": path } };
}

// "2026-11-21" → "Saturday 21 November" / "Samedi 21 novembre"
export function formatDay(day: string, locale: Locale) {
  const text = new Intl.DateTimeFormat(localeMeta[locale].intl, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  })
    .format(new Date(`${day}T00:00:00Z`))
    .replace(",", "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const ar = {
  backToLinks: "رجوع للروابط",
  trainerName: "عبدالودود مهداوي",
  trainerBio:
    "مهندس في الإعلام الآلي متخرج من المدرسة العليا للإعلام الآلي بالجزائر وجامعة مونبلييه في فرنسا، وصانع محتوى في التكنولوجيا والذكاء الاصطناعي.",
  faq: "أسئلة متكررة",
  price: "السعر",
  insteadOf: "بدل ",
  keyFacts: "المعلومات",
  pageSections: "أقسام الصفحة",
  onThisPage: "في هاد الصفحة",
  followers: "متابع",
  full: "مكتملة",
  done: "تمّت",
  register: "تسجيل",
  bookingSoon: "التسجيل يتفتح قريبا",
  // Countdown to a session's offerEndsAt
  offerEndsIn: "ينتهي بعد",
  // Longer label on the training page (detailed countdown)
  discountEndsIn: "تخفيض ينتهي بعد",
  countdownUnits: { d: "يوم", h: "ساعة", m: "دقيقة" },
  nextSession: "الحصة الجاية",
  // "باقي 12 من 25 بلاصة": places left out of the session's total
  seatsLeft: (n: number, total: number) => `باقي ${n} من ${total} بلاصة`,
  fewSeats: (n: number) => `غير ${n} بلايص باقيين!`,
  participants: (n: number) => `${n} مشارك`,
  askOnTelegramText: "ابعثلي رسالة على تيليغرام و نجاوبك.",
  header: {
    home: "الروابط",
    training: "الدورة",
    oneToOne: "حصة 1:1",
    business: "للشركات",
    language: "اللغة",
    menu: "القائمة",
  },
  links: {
    tagline: "AI & Tech Content Creator",
    bio: "Salem 👋 Ana Ouadoud, a software engineer living in France and a tech & AI content creator.",
    followersLabel: "Followers across all platforms",
    trainings: "الدورات",
    liveBadge: "دورة مسجّلة",
    sessionPrice: "سعر الدورة",
    courseDetails: "تفاصيل الدورة",
    startTitle: "منين تحب تبدا؟",
    pathTraining: ["نحترف إستعمال الذكاء الإصطناعي", "دورة مسجّلة بالفيديو · قريبا"],
    pathOneToOne: [
      "حصة توجيهية (دراسة في الخارج، منح، AI)",
      "حصة خاصة أشارك فيها تجربتي وأوجهك لإكمال دراستك في الخارج و البحث عن منحة و كيفية استعمال الذكاء الاصطناعي.",
    ],
    pathBusiness: ["عندي شركة و حاب نأتمت الخدمة", "تحليل، أتمتة و ذكاء اصطناعي للشركات"],
    pathQuestion: ["عندي سؤال قبل", "اكتبلي على تيليغرام و نجاوبك"],
    // Under a translated free guide title: the guides themselves are in Arabic
    guideInArabic: "",
  },
  training: {
    sessions: "الحصص",
    registration: "كيفاش تسجل",
    payment: "طرق الدفع",
    // Key fact on top of the training page (replaced the level on 2026-11-25)
    paymentFact: "BaridiMob أو Algérie Poste",
    trainer: "المكوّن",
    outcomes: "واش راح تتعلم",
    program: "البرنامج",
    audience: "لمن هاد التكوين؟",
    notFor: "هاذ الدورة ماشي ليك إذا:",
    reviews: "آراء المشاركين",
    reviewsIntro: "رسائل من مشاركين سابقين في الحصة",
    feedbackAlt: "رسالة من مشارك في الحصة",
    place: "المكان",
    level: "المستوى",
    registrationSoon: "خطوات التسجيل راح تكون هنا قريبا.",
    waitlist: {
      title: "قائمة الانتظار",
      intro: "الدورة مازال ما خرجتش. سجّل في قائمة الانتظار و تكون من الأوائل لي نخبروهم كي تخرج.",
      fullName: "الاسم و اللقب",
      email: "الإيميل",
      phone: "رقم الهاتف",
      app: "وين نتواصلو معاك؟",
      whatsapp: "واتساب",
      telegram: "تيليغرام",
      submit: "سجّلني في قائمة الانتظار",
      // Short button of the sticky bar
      barCta: "سجّلني",
      sending: "راه يتبعت...",
      success: "تم! راك في قائمة الانتظار، نخبروك كي تخرج الدورة.",
      privacy: "نستعملو معلوماتك غير باش نخبروك بجديد الدورة، و ما نعطيوها لحتى واحد.",
      errors: {
        name: "اكتب اسمك و لقبك (حروف برك).",
        email: "الإيميل ماشي صحيح.",
        phone: "اكتب رقم صحيح، مثلا 0555123456 ولا ‎+213555123456.",
        captcha: "كمّل التحقق و عاود.",
        "too-fast": "استنى شوية و عاود.",
        "rate-limit": "بزاف المحاولات، عاود بعد 10 دقايق.",
        failed: "كاين مشكل، عاود بعد شوية.",
      },
    },
    close: "سكّر",
    questionTitle: "عندك سؤال؟",
    questionButton: "اسألني على تيليغرام",
    seats: "البلايص باقي",
    // Price box: big number, then "من 25"
    outOf: (total: number) => `من ${total}`,
    bookCta: "سجّل في الحصة",
    reassurance: "التسجيل في تيليغرام: تخلّص و تبعث الوصل، و نأكدولك في أقل من 24 ساعة.",
    followersLine: "متابع يتبعو المحتوى تاعي على السوشل ميديا",
  },
  services: {
    steps: "كيفاش نخدمو",
    forWho: "لمن هادي؟",
    whoAmI: "شكون أنا",
    notFor: "ماشي ليك إذا:",
    requestFree: "الطلب بلاش. ما تخلّص والو حتى نتفاهمو على الخدمة.",
    honestly: "بصراحة: ",
    startTitle: "نبداو؟",
  },
};

export type UiStrings = typeof ar;

const en: UiStrings = {
  backToLinks: "Back to links",
  trainerName: "Abdelouadoud Mahdaoui",
  trainerBio:
    "Software engineer, graduated from the Higher National School of Computer Science (ESI) in Algiers and the University of Montpellier in France, and a tech & AI content creator.",
  faq: "FAQ",
  price: "Price",
  insteadOf: "instead of ",
  keyFacts: "Key facts",
  pageSections: "Page sections",
  onThisPage: "On this page",
  followers: "followers",
  full: "Full",
  done: "Done",
  register: "Register",
  bookingSoon: "Registration opens soon",
  offerEndsIn: "Ends in",
  discountEndsIn: "Discount ends in",
  countdownUnits: { d: "d", h: "h", m: "min" },
  nextSession: "Next session",
  seatsLeft: (n, total) => `${n} of ${total} seats left`,
  fewSeats: (n) => `Only ${n} left!`,
  participants: (n) => `${n} seats`,
  askOnTelegramText: "Send me a message on Telegram and I'll get back to you.",
  header: {
    home: "Links",
    training: "Training",
    oneToOne: "1:1 session",
    business: "For companies",
    language: "Language",
    menu: "Menu",
  },
  links: {
    tagline: "AI & Tech Content Creator",
    bio: "Hi 👋 I'm Ouadoud, a software engineer living in France and a tech & AI content creator.",
    followersLabel: "Followers across all platforms",
    trainings: "Training",
    liveBadge: "Recorded course",
    sessionPrice: "Course price",
    courseDetails: "Course details",
    startTitle: "Where do you want to start?",
    pathTraining: ["Become a pro at using AI", "Recorded video course · Coming soon"],
    pathOneToOne: [
      "1:1 mentorship (studying abroad, scholarships, AI)",
      "A private mentorship session where I share my experience and guide you through studying abroad, finding a scholarship and using AI.",
    ],
    pathBusiness: ["I have a company and want to automate it", "Analysis, automation and AI for companies"],
    pathQuestion: ["I have a question first", "Message me on Telegram and I'll answer"],
    guideInArabic: "Free guide · in Arabic",
  },
  training: {
    sessions: "Sessions",
    registration: "How to register",
    payment: "Payment methods",
    paymentFact: "BaridiMob or Algérie Poste",
    trainer: "Your trainer",
    outcomes: "What you'll learn",
    program: "Program",
    audience: "Who it's for",
    notFor: "This course isn't for you if:",
    reviews: "Reviews",
    reviewsIntro: "Messages from past session participants",
    feedbackAlt: "Message from a session participant",
    place: "Where",
    level: "Level",
    registrationSoon: "Registration steps will be here soon.",
    waitlist: {
      title: "Waiting list",
      intro: "The course isn't out yet. Join the waiting list and be among the first to hear when it is.",
      fullName: "Full name",
      email: "Email",
      phone: "Phone number",
      app: "Where should we contact you?",
      whatsapp: "WhatsApp",
      telegram: "Telegram",
      submit: "Join the waiting list",
      barCta: "Join the list",
      sending: "Sending...",
      success: "Done! You're on the waiting list. We'll let you know when the course is out.",
      privacy: "We only use your details to tell you about this course, and never share them.",
      errors: {
        name: "Enter your full name (letters only).",
        email: "This email address isn't valid.",
        phone: "Enter a valid number, e.g. +213555123456.",
        captcha: "Complete the verification and try again.",
        "too-fast": "Wait a moment and try again.",
        "rate-limit": "Too many attempts. Try again in 10 minutes.",
        failed: "Something went wrong. Please try again later.",
      },
    },
    close: "Close",
    questionTitle: "Have a question?",
    questionButton: "Ask me on Telegram",
    seats: "Seats left",
    outOf: (total) => `of ${total}`,
    bookCta: "Book your seat",
    reassurance: "Registration on Telegram: you pay, send the receipt, and we confirm within 24 hours.",
    followersLine: "people follow my content on social media",
  },
  services: {
    steps: "How it works",
    forWho: "Who it's for",
    whoAmI: "Who I am",
    notFor: "Not for you if:",
    requestFree: "Asking is free. You pay nothing until we agree on the work.",
    honestly: "Honestly: ",
    startTitle: "Shall we start?",
  },
};

const fr: UiStrings = {
  backToLinks: "Retour aux liens",
  trainerName: "Abdelouadoud Mahdaoui",
  trainerBio:
    "Ingénieur en informatique, diplômé de l'École nationale supérieure d'informatique (ESI) d'Alger et de l'Université de Montpellier, et créateur de contenu tech & IA.",
  faq: "Questions fréquentes",
  price: "Prix",
  insteadOf: "au lieu de ",
  keyFacts: "Infos clés",
  pageSections: "Sections de la page",
  onThisPage: "Sur cette page",
  followers: "abonnés",
  full: "Complet",
  done: "Terminée",
  register: "S'inscrire",
  bookingSoon: "Inscriptions bientôt ouvertes",
  offerEndsIn: "Se termine dans",
  discountEndsIn: "La réduction se termine dans",
  countdownUnits: { d: "j", h: "h", m: "min" },
  nextSession: "Prochaine session",
  seatsLeft: (n, total) => `${n} sur ${total} libres`,
  fewSeats: (n) => `Plus que ${n} places !`,
  participants: (n) => `${n} places`,
  askOnTelegramText: "Envoie-moi un message sur Telegram et je te réponds.",
  header: {
    home: "Liens",
    training: "Formation",
    oneToOne: "Session 1:1",
    business: "Entreprises",
    language: "Langue",
    menu: "Menu",
  },
  links: {
    tagline: "Créateur de contenu IA & Tech",
    bio: "Salut 👋 Moi c'est Ouadoud, ingénieur logiciel installé en France et créateur de contenu tech & IA.",
    followersLabel: "Abonnés sur toutes les plateformes",
    trainings: "Formation",
    liveBadge: "Formation enregistrée",
    sessionPrice: "Prix de la formation",
    courseDetails: "Voir la formation",
    startTitle: "Par où veux-tu commencer ?",
    pathTraining: ["Devenir pro de l'IA", "Formation vidéo enregistrée · Bientôt"],
    pathOneToOne: [
      "Mentorat 1:1 (études à l'étranger, bourses, IA)",
      "Une séance de mentorat privée où je partage mon expérience et je t'accompagne pour poursuivre tes études à l'étranger, trouver une bourse et utiliser l'IA.",
    ],
    pathBusiness: [
      "J'ai une entreprise et je veux l'automatiser",
      "Analyse, automatisation et IA pour les entreprises",
    ],
    pathQuestion: ["J'ai une question avant", "Écris-moi sur Telegram et je te réponds"],
    guideInArabic: "Guide gratuit · en arabe",
  },
  training: {
    sessions: "Sessions",
    registration: "Comment s'inscrire",
    payment: "Moyens de paiement",
    paymentFact: "BaridiMob ou Algérie Poste",
    trainer: "Ton formateur",
    outcomes: "Ce que tu vas apprendre",
    program: "Programme",
    audience: "Pour qui ?",
    notFor: "Cette formation n'est pas pour toi si :",
    reviews: "Avis",
    reviewsIntro: "Messages d'anciens participants à la session",
    feedbackAlt: "Message d'un participant à la session",
    place: "Lieu",
    level: "Niveau",
    registrationSoon: "Les étapes d'inscription arrivent bientôt.",
    waitlist: {
      title: "Liste d'attente",
      intro: "La formation n'est pas encore sortie. Inscris-toi sur la liste d'attente pour être parmi les premiers prévenus.",
      fullName: "Nom complet",
      email: "E-mail",
      phone: "Numéro de téléphone",
      app: "Où te contacter ?",
      whatsapp: "WhatsApp",
      telegram: "Telegram",
      submit: "M'inscrire sur la liste d'attente",
      barCta: "M'inscrire",
      sending: "Envoi...",
      success: "C'est fait ! Tu es sur la liste d'attente. On te prévient dès que la formation sort.",
      privacy: "Tes informations servent uniquement à te prévenir des nouveautés de la formation, et ne sont jamais partagées.",
      errors: {
        name: "Indique ton nom complet (lettres uniquement).",
        email: "Cette adresse e-mail n'est pas valide.",
        phone: "Indique un numéro valide, par ex. +213555123456.",
        captcha: "Termine la vérification et réessaie.",
        "too-fast": "Attends un instant et réessaie.",
        "rate-limit": "Trop de tentatives. Réessaie dans 10 minutes.",
        failed: "Un problème est survenu. Réessaie plus tard.",
      },
    },
    close: "Fermer",
    questionTitle: "Une question ?",
    questionButton: "Pose ta question sur Telegram",
    seats: "Places restantes",
    outOf: (total) => `sur ${total}`,
    bookCta: "Réserver ma place",
    reassurance:
      "Inscription sur Telegram : tu paies, tu envoies le reçu, et on confirme en moins de 24 heures.",
    followersLine: "personnes suivent mon contenu sur les réseaux",
  },
  services: {
    steps: "Comment ça marche",
    forWho: "Pour qui ?",
    whoAmI: "Qui suis-je",
    notFor: "Pas pour toi si :",
    requestFree: "La demande est gratuite. Tu ne paies rien tant qu'on n'est pas d'accord sur le travail.",
    honestly: "Honnêtement : ",
    startTitle: "On commence ?",
  },
};

export const ui: Record<Locale, UiStrings> = { ar, en, fr };
