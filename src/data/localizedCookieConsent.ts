import type { LanguageCode } from "@/i18n/languages";

export interface CookieConsentCopy {
  title: string;
  description: string;
  accept: string;
  decline: string;
  closeLabel: string;
}

export const COOKIE_CONSENT_COPY: Record<LanguageCode, CookieConsentCopy> = {
  en: {
    title: "We use cookies",
    description:
      "We use essential and analytics cookies to improve site performance, understand visitor interests, and remember your language and currency preferences.",
    accept: "Accept all",
    decline: "Essential only",
    closeLabel: "Close cookie notice",
  },
  ru: {
    title: "Мы используем файлы cookie",
    description:
      "Мы используем необходимые и аналитические файлы cookie, чтобы улучшать работу сайта, анализировать посещаемость и запоминать выбранный язык и валюту.",
    accept: "Принять все",
    decline: "Только необходимые",
    closeLabel: "Закрыть уведомление о cookie",
  },
  ar: {
    title: "نستخدم ملفات تعريف الارتباط",
    description:
      "نستخدم ملفات تعريف الارتباط الأساسية والتحليلية لتحسين أداء الموقع وفهم اهتمامات الزوار وحفظ تفضيلات اللغة والعملة.",
    accept: "قبول الكل",
    decline: "الأساسية فقط",
    closeLabel: "إغلاق إشعار ملفات تعريف الارتباط",
  },
  hi: {
    title: "हम कुकीज़ का उपयोग करते हैं",
    description:
      "हम साइट के प्रदर्शन को बेहतर बनाने, विज़िटर की रुचियों को समझने और आपकी भाषा व मुद्रा प्राथमिकताओं को याद रखने के लिए आवश्यक और एनालिटिक्स कुकीज़ का उपयोग करते हैं।",
    accept: "सभी स्वीकार करें",
    decline: "केवल आवश्यक",
    closeLabel: "कुकी सूचना बंद करें",
  },
  zh: {
    title: "我们使用 Cookie",
    description:
      "我们使用必要和分析类 Cookie 来提升网站性能、了解访客兴趣，并记住您的语言和货币偏好。",
    accept: "全部接受",
    decline: "仅限必要",
    closeLabel: "关闭 Cookie 通知",
  },
  de: {
    title: "Wir verwenden Cookies",
    description:
      "Wir verwenden essenzielle und Analyse-Cookies, um die Leistung der Website zu verbessern, Besucherinteressen zu verstehen und Ihre Sprach- sowie Währungseinstellungen zu speichern.",
    accept: "Alle akzeptieren",
    decline: "Nur essenzielle",
    closeLabel: "Cookie-Hinweis schließen",
  },
  fr: {
    title: "Nous utilisons des cookies",
    description:
      "Nous utilisons des cookies essentiels et analytiques pour améliorer les performances du site, comprendre les intérêts des visiteurs et mémoriser vos préférences de langue et de devise.",
    accept: "Tout accepter",
    decline: "Essentiels uniquement",
    closeLabel: "Fermer l'avis sur les cookies",
  },
  ur: {
    title: "ہم کوکیز استعمال کرتے ہیں",
    description:
      "ہم ویب سائٹ کی کارکردگی کو بہتر بنانے، زائرین کی دلچسپیوں کو سمجھنے اور آپ کی زبان اور کرنسی کی ترجیحات کو یاد رکھنے کے لیے ضروری اور تجزیاتی کوکیز استعمال کرتے ہیں۔",
    accept: "سب قبول کریں",
    decline: "صرف ضروری",
    closeLabel: "کوکی نوٹس بند کریں",
  },
  it: {
    title: "Utilizziamo i cookie",
    description:
      "Utilizziamo cookie essenziali e analitici per migliorare le prestazioni del sito, comprendere gli interessi dei visitatori e ricordare le preferenze di lingua e valuta.",
    accept: "Accetta tutti",
    decline: "Solo essenziali",
    closeLabel: "Chiudi avviso sui cookie",
  },
  tr: {
    title: "Çerezleri kullanıyoruz",
    description:
      "Site performansını iyileştirmek, ziyaretçi ilgi alanlarını anlamak ve dil ile para birimi tercihlerinizi hatırlamak için zorunlu ve analitik çerezler kullanıyoruz.",
    accept: "Tümünü kabul et",
    decline: "Yalnızca zorunlu",
    closeLabel: "Çerez bildirimini kapat",
  },
};
