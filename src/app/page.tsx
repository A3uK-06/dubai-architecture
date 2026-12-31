"use client";

import React, { useState } from "react";
import Image from "next/image";
import { getBuildingImageAlt, getDistrictImageAlt } from "@/lib/imageAlt";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang } from "@/context/LangContext";
import { BUILDINGS } from "@/data/buildings";
import { DISTRICTS } from "@/data/districts";
import { DISTRICT_COMPARISONS } from "@/data/comparisons";
import { getLocalizedBuilding, getLocalizedDistrict } from "@/data/localizedContent";
import PropertyQuizModal from "@/components/PropertyQuizModal";
import { trackEvent } from "@/lib/analytics";

// Featured 6 iconic towers for concise homepage showcase
const FEATURED_TOWER_SLUGS = [
  "burj-khalifa",
  "burj-azizi",
  "emirates-towers",
  "burj-al-arab",
  "cayan-tower",
  "one-zaabeel",
];

// Featured 4 prime districts for concise homepage showcase
const FEATURED_DISTRICT_SLUGS = [
  "downtown-dubai",
  "dubai-marina",
  "palm-jumeirah",
  "difc",
];

const HOME_I18N: Record<string, {
  startAdvisoryQuiz: string;
  viewAllTowers: string;
  trending: string;
  requestUnitDossier: string;
  readProfile: string;
  exploreFullCatalog: string;
  primeHubs: string;
  keyDistricts: string;
  viewAllDistricts: string;
  districtGuide: string;
  investorToolkit: string;
  financialResidency: string;
  roiTitle: string;
  roiDesc: string;
  openCalculator: string;
  goldenVisaTitle: string;
  goldenVisaDesc: string;
  checkEligibility: string;
  developersTitle: string;
  developersDesc: string;
  viewDevelopers: string;
  heritageTitle: string;
  heritageDesc: string;
  aboutArchive: string;
  quizBadge: string;
  quizTitle: string;
  quizDesc: string;
  startQuizBtn: string;
  landmarksBadge: string;
  landmarksTitle: string;
}> = {
  en: {
    startAdvisoryQuiz: "Start Property Advisory Quiz",
    viewAllTowers: "View All 37 Towers in Catalog",
    trending: "Trending:",
    requestUnitDossier: "Request Unit Dossier",
    readProfile: "Read Profile →",
    exploreFullCatalog: "Explore Full Skyscrapers Catalog (37 Towers)",
    primeHubs: "Prime Investment Hubs",
    keyDistricts: "Key Districts of Dubai",
    viewAllDistricts: "View All 14 Districts",
    districtGuide: "District Guide →",
    investorToolkit: "Investor Toolkit",
    financialResidency: "Financial & Residency Analytics",
    roiTitle: "Rental Yield & ROI Calculator",
    roiDesc: "Model net rental yield, DLD 4% fees, service charges, and 10-year capital appreciation.",
    openCalculator: "Open Calculator",
    goldenVisaTitle: "UAE Golden Visa Eligibility",
    goldenVisaDesc: "Verify 10-year residency qualification for 2M AED+ off-plan and completed properties.",
    checkEligibility: "Check Eligibility",
    developersTitle: "Master Developers Registry",
    developersDesc: "Track handover records, construction quality, and escrow reliability of top builders.",
    viewDevelopers: "View Developers",
    heritageTitle: "Institutional Heritage & Global Citations",
    heritageDesc: "Over 3,000 research citations in Springer Nature, Lund University, and Wikipedia",
    aboutArchive: "About Archive →",
    quizBadge: "Smart Property Matcher",
    quizTitle: "Find Your Ideal Dubai Property by Budget & Timeline",
    quizDesc: "Specify property type, preferred currency budget, and layout requirements to receive a verified developer dossier directly.",
    startQuizBtn: "Start Quiz (1 min)",
    landmarksBadge: "Architectural Landmarks",
    landmarksTitle: "Iconic Dubai Skyscrapers",
  },
  ru: {
    startAdvisoryQuiz: "Пройти квиз подбора недвижимости",
    viewAllTowers: "Смотреть все 37 башен в каталоге",
    trending: "Популярные запросы:",
    requestUnitDossier: "Запросить досье лотов",
    readProfile: "Подробнее →",
    exploreFullCatalog: "Открыть полный каталог небоскрёбов (37 башен)",
    primeHubs: "Флагманские локации",
    keyDistricts: "Ключевые районы Дубая",
    viewAllDistricts: "Все 14 районов в каталоге",
    districtGuide: "Гид по району →",
    investorToolkit: "Инструменты для инвестора",
    financialResidency: "Финансовые и визовые калькуляторы",
    roiTitle: "Калькулятор окупаемости (ROI)",
    roiDesc: "Расчёт чистой доходности, сбора DLD 4%, сервисных платежей и роста капитала за 10 лет.",
    openCalculator: "Открыть калькулятор",
    goldenVisaTitle: "Проверка прав на Golden Visa",
    goldenVisaDesc: "Проверка права на 10-летнюю резидентскую визу при покупке от 2 млн AED.",
    checkEligibility: "Проверить статус",
    developersTitle: "Реестр мастер-девелоперов",
    developersDesc: "Анализ сроков сдачи, качества строительства и надёжности эскроу-счетов.",
    viewDevelopers: "Смотреть застройщиков",
    heritageTitle: "Институциональный авторитет и цитирования",
    heritageDesc: "Около 3 000 внешних ссылок • Цитируется в трудах исследователей Springer Nature, Lund University и Википедии",
    aboutArchive: "Об архиве →",
    quizBadge: "Интерактивный подбор объекта",
    quizTitle: "Подберите недвижимость в Дубае под ваш бюджет и цели",
    quizDesc: "Укажите тип недвижимости, бюджет в удобной валюте, интересующую площадь и получите персональный реестр свободных лотов от аккредитованных RERA-брокеров.",
    startQuizBtn: "Начать квиз (1 мин)",
    landmarksBadge: "Архитектурные символы",
    landmarksTitle: "Культовые небоскрёбы Дубая",
  },
  ar: {
    startAdvisoryQuiz: "ابدأ استبيان اختيار العقار",
    viewAllTowers: "عرض جميع الـ 37 برجاً في الكتالوج",
    trending: "الأكثر بحثاً:",
    requestUnitDossier: "طلب ملف الوحدات",
    readProfile: "اقرأ الملف ←",
    exploreFullCatalog: "استكشف كتالوج ناطحات السحاب الكامل (37 برجاً)",
    primeHubs: "مراكز الاستثمار الرئيسية",
    keyDistricts: "المناطق الرئيسية في دبي",
    viewAllDistricts: "عرض جميع الـ 14 منطقة",
    districtGuide: "دليل المنطقة ←",
    investorToolkit: "أدوات المستثمر",
    financialResidency: "التحليلات المالية والإقامة",
    roiTitle: "حاسبة عائد الإيجار و ROI",
    roiDesc: "احسب صافي عائد الإيجار، رسوم دائرة الأراضي 4%، رسوم الخدمات، ونمو رأس المال لـ 10 سنوات.",
    openCalculator: "افتح الحاسبة",
    goldenVisaTitle: "أهلية الإقامة الذهبية الإماراتية",
    goldenVisaDesc: "تحقق من أهلية الإقامة لمدة 10 سنوات للعقارات بقيمة 2 مليون درهم فأكثر.",
    checkEligibility: "تحقق من الأهلية",
    developersTitle: "سجل المطورين الرئيسيين",
    developersDesc: "تتبع سجلات التسليم، جودة البناء، وموثوقية حسابات الضمان لأبرز المطورين.",
    viewDevelopers: "عرض المطورين",
    heritageTitle: "الإرث المؤسسي والاستشهادات العالمية",
    heritageDesc: "أكثر من 3,000 استشهاد بحثي في Springer Nature وجامعة لوند وويكيبيديا",
    aboutArchive: "عن الأرشيف ←",
    quizBadge: "مطابق العقارات الذكي",
    quizTitle: "اعثر على عقارك المثالي في دبي حسب الميزانية والجدول الزمني",
    quizDesc: "حدد نوع العقار والميزانية بالعملة المفضلة ومتطلبات التصميم للحصول على ملف مطور موثق مباشرة.",
    startQuizBtn: "ابدأ الاختبار (دقيقة واحدة)",
    landmarksBadge: "معالم معمارية",
    landmarksTitle: "ناطحات سحاب دبي الأيقونية",
  },
  zh: {
    startAdvisoryQuiz: "开始房产咨询测试",
    viewAllTowers: "查看目录中全部 37 座大厦",
    trending: "热门搜索：",
    requestUnitDossier: "索取房源档案",
    readProfile: "查看详情 →",
    exploreFullCatalog: "浏览完整摩天大楼目录（37 座）",
    primeHubs: "核心投资枢纽",
    keyDistricts: "迪拜核心区域",
    viewAllDistricts: "查看全部 14 个区域",
    districtGuide: "区域指南 →",
    investorToolkit: "投资者工具箱",
    financialResidency: "财务与居留分析",
    roiTitle: "租金收益与 ROI 计算器",
    roiDesc: "测算净租金收益率、4% DLD 费用、物业费及 10 年资本增值。",
    openCalculator: "打开计算器",
    goldenVisaTitle: "阿联酋黄金签证资格",
    goldenVisaDesc: "核实 200 万迪拉姆以上期房及现房的 10 年居留签证资格。",
    checkEligibility: "检查资格",
    developersTitle: "主开发商名录",
    developersDesc: "追踪头部开发商的交付记录、建筑质量与托管账户可靠性。",
    viewDevelopers: "查看开发商",
    heritageTitle: "机构传承与全球引用",
    heritageDesc: "在 Springer Nature、隆德大学及维基百科中获得超过 3,000 次研究引用",
    aboutArchive: "关于档案馆 →",
    quizBadge: "智能房产匹配",
    quizTitle: "根据预算与时间表寻找理想的迪拜房产",
    quizDesc: "指定房产类型、首选货币预算和户型要求，直接获取经核实的开发商档案。",
    startQuizBtn: "开始测试（1 分钟）",
    landmarksBadge: "建筑地标",
    landmarksTitle: "迪拜标志性摩天大楼",
  },
  de: {
    startAdvisoryQuiz: "Immobilien-Beratungsquiz starten",
    viewAllTowers: "Alle 37 Türme im Katalog ansehen",
    trending: "Beliebt:",
    requestUnitDossier: "Einheiten-Dossier anfordern",
    readProfile: "Profil lesen →",
    exploreFullCatalog: "Vollständigen Wolkenkratzer-Katalog erkunden (37 Türme)",
    primeHubs: "Top-Investitionsstandorte",
    keyDistricts: "Schlüsselbezirke von Dubai",
    viewAllDistricts: "Alle 14 Bezirke ansehen",
    districtGuide: "Bezirksführer →",
    investorToolkit: "Investoren-Toolkit",
    financialResidency: "Finanz- & Aufenthaltsanalysen",
    roiTitle: "Mietrendite- & ROI-Rechner",
    roiDesc: "Modellieren Sie Nettomietrendite, 4 % DLD-Gebühren, Nebenkosten und 10-Jahres-Wertzuwachs.",
    openCalculator: "Rechner öffnen",
    goldenVisaTitle: "VAE Golden Visa Berechtigung",
    goldenVisaDesc: "Prüfen Sie die 10-jährige Aufenthaltsberechtigung für Immobilien ab 2 Mio. AED.",
    checkEligibility: "Berechtigung prüfen",
    developersTitle: "Register der Master-Entwickler",
    developersDesc: "Verfolgen Sie Übergabebilanzen, Bauqualität und Treuhandzuverlässigkeit.",
    viewDevelopers: "Entwickler ansehen",
    heritageTitle: "Institutionelles Erbe & Globale Zitationen",
    heritageDesc: "Über 3.000 Forschungszitationen in Springer Nature, Universität Lund und Wikipedia",
    aboutArchive: "Über das Archiv →",
    quizBadge: "Intelligenter Immobilien-Matcher",
    quizTitle: "Finden Sie Ihre ideale Immobilie in Dubai nach Budget & Zeitplan",
    quizDesc: "Geben Sie Immobilientyp, gewünschtes Währungsbudget und Grundrissanforderungen an, um direkt ein verifiziertes Entwickler-Dossier zu erhalten.",
    startQuizBtn: "Quiz starten (1 Min.)",
    landmarksBadge: "Architektonische Wahrzeichen",
    landmarksTitle: "Ikonische Wolkenkratzer Dubais",
  },
  fr: {
    startAdvisoryQuiz: "Démarrer le quiz conseil immobilier",
    viewAllTowers: "Voir les 37 tours du catalogue",
    trending: "Tendances :",
    requestUnitDossier: "Demander le dossier des lots",
    readProfile: "Voir le profil →",
    exploreFullCatalog: "Explorer le catalogue complet des gratte-ciel (37 tours)",
    primeHubs: "Pôles d'investissement clés",
    keyDistricts: "Quartiers clés de Dubaï",
    viewAllDistricts: "Voir les 14 quartiers",
    districtGuide: "Guide du quartier →",
    investorToolkit: "Boîte à outils investisseur",
    financialResidency: "Analyses financières et résidence",
    roiTitle: "Calculateur de rendement locatif & ROI",
    roiDesc: "Modélisez le rendement net, les frais DLD de 4 %, les charges et la plus-value sur 10 ans.",
    openCalculator: "Ouvrir le calculateur",
    goldenVisaTitle: "Éligibilité au Golden Visa EAU",
    goldenVisaDesc: "Vérifiez l'éligibilité à la résidence de 10 ans pour les biens de 2 M AED et plus.",
    checkEligibility: "Vérifier l'éligibilité",
    developersTitle: "Registre des promoteurs principaux",
    developersDesc: "Suivez les historiques de livraison, la qualité de construction et la fiabilité des comptes séquestres.",
    viewDevelopers: "Voir les promoteurs",
    heritageTitle: "Patrimoine Institutionnel & Citations Mondiales",
    heritageDesc: "Plus de 3 000 citations de recherche dans Springer Nature, l'Université de Lund et Wikipédia",
    aboutArchive: "À propos de l'archive →",
    quizBadge: "Sélecteur Immobilier Intelligent",
    quizTitle: "Trouvez votre bien idéal à Dubaï selon votre budget et vos délais",
    quizDesc: "Précisez le type de bien, le budget dans votre devise et vos critères d'agencement pour recevoir directement un dossier promoteur vérifié.",
    startQuizBtn: "Démarrer le quiz (1 min)",
    landmarksBadge: "Monuments Architecturaux",
    landmarksTitle: "Gratte-ciel Emblématiques de Dubaï",
  },
  it: {
    startAdvisoryQuiz: "Avvia il quiz di consulenza immobiliare",
    viewAllTowers: "Vedi tutte le 37 torri nel catalogo",
    trending: "Di tendenza:",
    requestUnitDossier: "Richiedi dossier unità",
    readProfile: "Leggi profilo →",
    exploreFullCatalog: "Esplora il catalogo completo dei grattacieli (37 torri)",
    primeHubs: "Principali poli di investimento",
    keyDistricts: "Quartieri chiave di Dubai",
    viewAllDistricts: "Vedi tutti i 14 quartieri",
    districtGuide: "Guida al quartiere →",
    investorToolkit: "Strumenti per l'investitore",
    financialResidency: "Analisi finanziarie e residenza",
    roiTitle: "Calcolatore rendimento da locazione e ROI",
    roiDesc: "Calcola il rendimento netto, le tasse DLD del 4%, le spese condominiali e la rivalutazione a 10 anni.",
    openCalculator: "Apri calcolatore",
    goldenVisaTitle: "Idoneità Golden Visa EAU",
    goldenVisaDesc: "Verifica l'idoneità alla residenza decennale per immobili da 2M AED+.",
    checkEligibility: "Verifica idoneità",
    developersTitle: "Registro dei Master Developer",
    developersDesc: "Monitora puntualità nelle consegne, qualità costruttiva e affidabilità dei conti di garanzia.",
    viewDevelopers: "Vedi costruttori",
    heritageTitle: "Patrimonio Istituzionale e Citazioni Globali",
    heritageDesc: "Oltre 3.000 citazioni di ricerca su Springer Nature, Università di Lund e Wikipedia",
    aboutArchive: "Informazioni sull'archivio →",
    quizBadge: "Selettore Immobiliare Intelligente",
    quizTitle: "Trova il tuo immobile ideale a Dubai per budget e tempistiche",
    quizDesc: "Specifica tipologia, budget nella valuta preferita e requisiti di layout per ricevere direttamente un dossier verificato del costruttore.",
    startQuizBtn: "Inizia il quiz (1 min)",
    landmarksBadge: "Monumenti Architettonici",
    landmarksTitle: "Grattacieli Iconici di Dubai",
  },
  tr: {
    startAdvisoryQuiz: "Emlak Danışmanlık Testini Başlat",
    viewAllTowers: "Katalogdaki Tüm 37 Kuleyi Gör",
    trending: "Popüler:",
    requestUnitDossier: "Ünite Dosyası Talep Et",
    readProfile: "Profili İncele →",
    exploreFullCatalog: "Tam Gökdelen Kataloğunu Keşfet (37 Kule)",
    primeHubs: "Önde Gelen Yatırım Merkezleri",
    keyDistricts: "Dubai'nin Önemli Bölgeleri",
    viewAllDistricts: "Tüm 14 Bölgeyi Gör",
    districtGuide: "Bölge Rehberi →",
    investorToolkit: "Yatırımcı Araç Seti",
    financialResidency: "Finansal ve Oturum Analitiği",
    roiTitle: "Kira Getirisi ve ROI Hesaplayıcı",
    roiDesc: "Net kira getirisini, %4 DLD ücretlerini, aidatları ve 10 yıllık değer artışını modelleyin.",
    openCalculator: "Hesaplayıcıyı Aç",
    goldenVisaTitle: "BAE Golden Visa Uygunluğu",
    goldenVisaDesc: "2 Milyon AED+ projeler için 10 yıllık oturum izni uygunluğunu doğrulayın.",
    checkEligibility: "Uygunluğu Kontrol Et",
    developersTitle: "Ana Geliştirici Kayıtları",
    developersDesc: "Önde gelen geliştiricilerin teslimat geçmişini, inşaat kalitesini ve emanet güvenilirliğini izleyin.",
    viewDevelopers: "Geliştiricileri Gör",
    heritageTitle: "Kurumsal Miras ve Küresel Atıflar",
    heritageDesc: "Springer Nature, Lund Üniversitesi ve Wikipedia'da 3.000'den fazla araştırma atfı",
    aboutArchive: "Arşiv Hakkında →",
    quizBadge: "Akıllı Emlak Eşleştirici",
    quizTitle: "Bütçenize ve Zaman Çizelgenize Göre İdeal Dubai Mülkünüzü Bulun",
    quizDesc: "Doğrulanmış geliştirici dosyasını doğrudan almak için mülk türünü, tercih edilen para birimi bütçesini ve plan gereksinimlerini belirtin.",
    startQuizBtn: "Testi Başlat (1 dk)",
    landmarksBadge: "Mimari Simgeler",
    landmarksTitle: "Dubai'nin İkonik Gökdelenleri",
  },
  hi: {
    startAdvisoryQuiz: "प्रॉपर्टी सलाहकार क्विज़ शुरू करें",
    viewAllTowers: "कैटलॉग में सभी 37 टावर देखें",
    trending: "ट्रेंडिंग:",
    requestUnitDossier: "यूनिट डोज़ियर मांगें",
    readProfile: "प्रोफ़ाइल पढ़ें →",
    exploreFullCatalog: "पूर्ण गगनचुंबी इमारत कैटलॉग देखें (37 टावर)",
    primeHubs: "प्रमुख निवेश केंद्र",
    keyDistricts: "दुबई के प्रमुख जिले",
    viewAllDistricts: "सभी 14 जिले देखें",
    districtGuide: "जिला गाइड →",
    investorToolkit: "निवेशक टूलकिट",
    financialResidency: "वित्तीय और रेजीडेंसी विश्लेषण",
    roiTitle: "रेंटल यील्ड और ROI कैलकुलेटर",
    roiDesc: "शुद्ध किराया उपज, 4% DLD शुल्क, सर्विस चार्ज और 10-वर्षीय पूंजी वृद्धि की गणना करें।",
    openCalculator: "कैलकुलेटर खोलें",
    goldenVisaTitle: "UAE गोल्डन वीज़ा पात्रता",
    goldenVisaDesc: "2M AED+ ऑफ-प्लान और तैयार संपत्तियों के लिए 10-वर्षीय रेजीडेंसी पात्रता जांचें।",
    checkEligibility: "पात्रता जांचें",
    developersTitle: "मास्टर डेवलपर्स रजिस्ट्री",
    developersDesc: "शीर्ष बिल्डरों के हैंडओवर रिकॉर्ड, निर्माण गुणवत्ता और एस्क्रो विश्वसनीयता ट्रैक करें।",
    viewDevelopers: "डेवलपर्स देखें",
    heritageTitle: "संस्थागत विरासत और वैश्विक उद्धरण",
    heritageDesc: "Springer Nature, लुंड विश्वविद्यालय और विकिपीडिया में 3,000 से अधिक शोध उद्धरण",
    aboutArchive: "संग्रह के बारे में →",
    quizBadge: "स्मार्ट प्रॉपर्टी मैचर",
    quizTitle: "बजट और समयसीमा के अनुसार दुबई में अपनी आदर्श संपत्ति खोजें",
    quizDesc: "सीधे सत्यापित डेवलपर डोज़ियर प्राप्त करने के लिए संपत्ति का प्रकार, पसंदीदा मुद्रा बजट और लेआउट आवश्यकताएं निर्दिष्ट करें।",
    startQuizBtn: "क्विज़ शुरू करें (1 मिनट)",
    landmarksBadge: "वास्तुकला के प्रतीक",
    landmarksTitle: "दुबई की प्रतिष्ठित गगनचुंबी इमारतें",
  },
  ur: {
    startAdvisoryQuiz: "پراپرٹی ایڈوائزری کوئز شروع کریں",
    viewAllTowers: "کیٹلاگ میں تمام 37 ٹاورز دیکھیں",
    trending: "مقبول:",
    requestUnitDossier: "یونٹ ڈوزیئر طلب کریں",
    readProfile: "پروفائل پڑھیں ←",
    exploreFullCatalog: "مکمل فلک بوس عمارتوں کا کیٹلاگ دیکھیں (37 ٹاورز)",
    primeHubs: "اہم سرمایہ کاری مراکز",
    keyDistricts: "دبئی کے اہم اضلاع",
    viewAllDistricts: "تمام 14 اضلاع دیکھیں",
    districtGuide: "ضلع گائیڈ ←",
    investorToolkit: "انویسٹر ٹول کٹ",
    financialResidency: "مالیاتی اور رہائشی تجزیات",
    roiTitle: "رینٹل ییلڈ اور ROI کیلکولیٹر",
    roiDesc: "خالص کرایہ آمدنی، 4% DLD فیس، سروس چارجز اور 10 سالہ سرمایہ اضافے کا حساب لگائیں۔",
    openCalculator: "کیلکولیٹر کھولیں",
    goldenVisaTitle: "یو اے ای گولڈن ویزا اہلیت",
    goldenVisaDesc: "2 ملین درہم+ پراپرٹیز کے لیے 10 سالہ رہائشی ویزا کی اہلیت کی تصدیق کریں۔",
    checkEligibility: "اہلیت چیک کریں",
    developersTitle: "ماسٹر ڈویلپرز رجسٹری",
    developersDesc: "نمایاں بلڈرز کے ہینڈ اوور ریکارڈ، تعمیراتی معیار اور ایسکرو اعتماد کو ٹریک کریں۔",
    viewDevelopers: "ڈویلپرز دیکھیں",
    heritageTitle: "ادارہ جاتی ورثہ اور عالمی حوالہ جات",
    heritageDesc: "Springer Nature، لنڈ یونیورسٹی اور ویکیپیڈیا میں 3,000 سے زائد تحقیقی حوالہ جات",
    aboutArchive: "آرکائیو کے بارے میں ←",
    quizBadge: "اسمارٹ پراپرٹی میچر",
    quizTitle: "بجٹ اور ٹائم لائن کے مطابق دبئی میں اپنی مثالی پراپرٹی تلاش کریں",
    quizDesc: "تصدیق شدہ ڈویلپر ڈوزیئر براہ راست حاصل کرنے کے لیے پراپرٹی کی قسم، ترجیحی کرنسی بجٹ اور لے آؤٹ کی ضروریات بتائیں۔",
    startQuizBtn: "کوئز شروع کریں (1 منٹ)",
    landmarksBadge: "تعمیراتی شاہکار",
    landmarksTitle: "دبئی کی مشہور فلک بوس عمارتیں",
  },
};

export default function Home() {
  const router = useRouter();
  const { t, lang, langInfo, isRtl } = useLang();

  const [searchQuery, setSearchQuery] = useState("");
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [quizInitialTower, setQuizInitialTower] = useState<string | undefined>();

  const langPrefix = lang === "en" ? "" : `/${lang}`;

  const openQuiz = (towerName?: string) => {
    setQuizInitialTower(towerName);
    setIsQuizOpen(true);
    trackEvent("quiz_open_from_home", { tower: towerName || "general" });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      trackEvent("home_search", { query: searchQuery.trim() });
      router.push(`${langPrefix}/buildings/?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push(`${langPrefix}/buildings/`);
    }
  };

  // Resolve featured items
  const featuredBuildings = FEATURED_TOWER_SLUGS.map((slug) =>
    BUILDINGS.find((b) => b.slug === slug)
  ).filter(Boolean);

  const featuredDistricts = FEATURED_DISTRICT_SLUGS.map((slug) =>
    DISTRICTS.find((d) => d.slug === slug)
  ).filter(Boolean);

  return (
    <div className="flex-1 flex flex-col bg-white text-[#0F172A] transition-colors">
      {/* 1. HERO SECTION: Focused, prestigious & clean */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[#E2E8F0] bg-gradient-to-b from-[#F8F9FA]/80 to-white">
        {/* Architectural Skyline Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/hero-dubai-skyline.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/85 to-white" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
            {/* Heritage Badge */}
            <Link
              href={`${langPrefix}/about/`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#8C6A48] hover:text-[#8C6A48] text-xs sm:text-sm font-bold tracking-wide shadow-sm transition-all"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A] animate-pulse" />
              <span>{t.hero.badge}</span>
              <span className="text-[10px] opacity-60">↗</span>
            </Link>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0F172A] font-heading leading-[1.15]">
              {t.hero.title}{" "}
              <span className="text-[#8C6A48] block sm:inline">
                {t.hero.titleHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-[#475569] max-w-[62ch] font-normal leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Search Bar */}
            <div className="w-full max-w-2xl mt-2">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <div className={`absolute ${isRtl ? "right-4" : "left-4"} text-[#64748B] pointer-events-none`}>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className={`w-full h-[54px] rounded-xl bg-white border border-[#CBD5E1] text-[#0F172A] placeholder-[#64748B] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0F172A] transition-all text-sm sm:text-base ${
                    isRtl ? "pr-14 pl-40" : "pl-14 pr-40"
                  }`}
                />
                {/* Soft fade-out mask before the submit button so long placeholders don't clip harshly */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-[1px] bottom-[1px] w-32 ${
                    isRtl
                      ? "left-[144px] bg-gradient-to-r from-white via-white/80 to-transparent"
                      : "right-[144px] bg-gradient-to-l from-white via-white/80 to-transparent"
                  }`}
                />
                <button
                  type="submit"
                  className={`absolute ${isRtl ? "left-2" : "right-2"} h-10 px-5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer`}
                >
                  {t.filters.search.replace("...", "")}
                </button>
              </form>
            </div>

            {/* PRIMARY CONVERSION ACTIONS: Quiz + Catalog */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              <button
                type="button"
                onClick={() => openQuiz()}
                className="px-7 py-4 rounded-xl font-bold text-sm sm:text-base bg-[#8C6A48] hover:bg-[#6D5135] text-white transition-all shadow-lg shadow-[#8C6A48]/20 transform hover:scale-[1.02] active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>🏛️</span>
                <span>{(HOME_I18N[lang] || HOME_I18N.en).startAdvisoryQuiz}</span>
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full font-mono font-normal">1 мин</span>
              </button>

              <Link
                href={`${langPrefix}/buildings/`}
                className="px-6 py-4 rounded-xl font-semibold text-sm sm:text-base bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] transition-all cursor-pointer"
              >
                {t.hero.ctaCatalog}
              </Link>

              <Link
                href={`${langPrefix}/districts/`}
                className="px-3 py-4 font-semibold text-sm sm:text-base text-[#475569] hover:text-[#0F172A] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0F172A] transition-colors cursor-pointer"
              >
                {t.nav.districts}
              </Link>
            </div>

            {/* Authority Social Proof Bar */}
            <div className="w-full max-w-4xl p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-left mt-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#8C6A48]/10 text-[#8C6A48] flex items-center justify-center shrink-0 text-lg border border-[#8C6A48]/20">
                  🏛️
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A] flex items-center gap-2">
                    <span>
                      {(HOME_I18N[lang] || HOME_I18N.en).heritageTitle}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1]">
                      EST. 2007
                    </span>
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">
                    {(HOME_I18N[lang] || HOME_I18N.en).heritageDesc}
                  </div>
                </div>
              </div>
              <Link
                href={`${langPrefix}/about/`}
                className="shrink-0 text-xs font-bold text-[#8C6A48] hover:text-[#6D5135] underline decoration-dotted underline-offset-4 whitespace-nowrap self-end sm:self-center"
              >
                {(HOME_I18N[lang] || HOME_I18N.en).aboutArchive}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUIZ TEASER BANNER: Instant engagement block */}
      <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E2E8F0] shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-[#8C6A48]/15 text-[#8C6A48] border border-[#8C6A48]/30 uppercase tracking-wider">
                {(HOME_I18N[lang] || HOME_I18N.en).quizBadge}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] font-heading">
                {(HOME_I18N[lang] || HOME_I18N.en).quizTitle}
              </h2>
              <p className="text-sm text-[#64748B] max-w-xl">
                {(HOME_I18N[lang] || HOME_I18N.en).quizDesc}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => openQuiz()}
                className="px-8 py-4 rounded-2xl bg-[#8C6A48] hover:bg-[#6D5135] text-white font-bold text-sm sm:text-base shadow-md shadow-[#8C6A48]/20 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer"
              >
                <span>{(HOME_I18N[lang] || HOME_I18N.en).startQuizBtn}</span>
                <span>➡️</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOWCASE: District Comparisons (High-intent SEO hub, placed above Buildings & Districts) */}
      <section id="compare" className="py-14 md:py-16 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#8C6A48] tracking-wider uppercase block">
                {({
                  en: "Side-by-Side Analytics",
                  ru: "Сравнительная аналитика",
                  ar: "تحليلات مقارنة",
                  zh: "横向对比分析",
                  de: "Direktvergleich",
                  fr: "Analyses comparatives",
                  it: "Analisi comparative",
                  tr: "Karşılaştırmalı Analiz",
                  hi: "तुलनात्मक विश्लेषण",
                  ur: "موازنہ جاتی تجزیہ",
                }[lang] || "Side-by-Side Analytics")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] font-heading mt-1">
                {({
                  en: "Compare Dubai Districts",
                  ru: "Сравнение районов Дубая",
                  ar: "مقارنة مناطق دبي",
                  zh: "迪拜区域对比",
                  de: "Dubai Bezirke vergleichen",
                  fr: "Comparer les quartiers de Dubaï",
                  it: "Confronta i quartieri di Dubai",
                  tr: "Dubai Bölgelerini Karşılaştır",
                  hi: "दुबई के जिलों की तुलना",
                  ur: "دبئی کے اضلاع کا موازنہ",
                }[lang] || "Compare Dubai Districts")}
              </h2>
            </div>
            <Link
              href={`${langPrefix}/compare/`}
              className="text-sm font-bold text-[#8C6A48] hover:text-[#78593A] underline decoration-dotted underline-offset-4 flex items-center gap-1.5 self-start sm:self-end"
            >
              <span>
                {({
                  en: "View All Comparisons",
                  ru: "Все сравнения",
                  ar: "عرض جميع المقارنات",
                  zh: "查看全部对比",
                  de: "Alle Vergleiche",
                  fr: "Tous les comparatifs",
                  it: "Tutti i confronti",
                  tr: "Tüm Karşılaştırmalar",
                  hi: "सभी तुलनाएँ देखें",
                  ur: "تمام موازنے دیکھیں",
                }[lang] || "View All Comparisons")}
              </span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DISTRICT_COMPARISONS.map((cmp) => {
              const rawLeft = DISTRICTS.find((d) => d.slug === cmp.leftSlug);
              const rawRight = DISTRICTS.find((d) => d.slug === cmp.rightSlug);
              if (!rawLeft || !rawRight) return null;
              const left = getLocalizedDistrict(rawLeft, lang);
              const right = getLocalizedDistrict(rawRight, lang);
              return (
                <Link
                  key={cmp.slug}
                  href={`${langPrefix}/compare/${cmp.slug}/`}
                  className="group p-5 rounded-2xl border border-[#E2E8F0] bg-[#FDFBF7] hover:bg-[#F9F5EE] hover:border-[#8C6A48]/40 transition-all shadow-sm hover:shadow-md flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C6A48]">
                    <span>ROI</span>
                    <span>•</span>
                    <span>Service Charge</span>
                    <span>•</span>
                    <span>DLD</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-[#8C6A48] transition-colors leading-snug">
                    {left.name} <span className="text-[#8C6A48] font-normal">vs</span> {right.name}
                  </h3>
                  <span className="text-xs font-bold text-[#8C6A48] group-hover:underline">
                    {({
                      en: "Open comparison →",
                      ru: "Открыть сравнение →",
                      ar: "افتح المقارنة ←",
                      zh: "查看对比 →",
                      de: "Vergleich öffnen →",
                      fr: "Voir le comparatif →",
                      it: "Apri confronto →",
                      tr: "Karşılaştırmayı aç →",
                      hi: "तुलना खोलें →",
                      ur: "موازنہ کھولیں ←",
                    }[lang] || "Open comparison →")}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SHOWCASE: Top 6 Iconic Skyscrapers (Concise, not 37) */}
      <section id="catalog" className="py-16 md:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#8C6A48] tracking-wider uppercase block">
                {(HOME_I18N[lang] || HOME_I18N.en).landmarksBadge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] font-heading mt-1">
                {(HOME_I18N[lang] || HOME_I18N.en).landmarksTitle}
              </h2>
            </div>
            <Link
              href={`${langPrefix}/buildings/`}
              className="text-sm font-bold text-[#8C6A48] hover:text-[#78593A] underline decoration-dotted underline-offset-4 flex items-center gap-1.5 self-start sm:self-end"
            >
              <span>{(HOME_I18N[lang] || HOME_I18N.en).viewAllTowers}</span>
              <span>→</span>
            </Link>
          </div>

          {/* Strategic Internal Links for High-Demand Projects & Districts */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="font-semibold text-[#0F172A]">
              {(HOME_I18N[lang] || HOME_I18N.en).trending}
            </span>
            <Link
              href={`${langPrefix}/districts/creek-harbour/`}
              className="px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] hover:text-[#8C6A48] transition-colors"
            >
              Dubai Creek Harbour Projects
            </Link>
            <Link
              href={`${langPrefix}/buildings/bulgari-lighthouse/`}
              className="px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] hover:text-[#8C6A48] transition-colors"
            >
              Bulgari Lighthouse Dubai
            </Link>
            <Link
              href={`${langPrefix}/buildings/bugatti-residences/`}
              className="px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] hover:text-[#8C6A48] transition-colors"
            >
              Bugatti Residences
            </Link>
            <Link
              href={`${langPrefix}/developers/omniyat/`}
              className="px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] hover:text-[#8C6A48] transition-colors"
            >
              Omniyat Developments
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBuildings.map((rawBuilding) => {
              if (!rawBuilding) return null;
              const building = getLocalizedBuilding(rawBuilding, lang);
              return (
                <div
                  key={building.slug}
                  className="group rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <Link href={`${langPrefix}/buildings/${building.slug}/`} className="relative h-56 w-full block overflow-hidden bg-stone-100">
                    <Image
                      src={building.image}
                      alt={getBuildingImageAlt(building.name, building.district, lang)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-[#0F172A]/85 backdrop-blur-sm text-white text-xs font-mono font-bold px-2.5 py-1 rounded-lg">
                      {building.heightMeters}m • {building.floors} fl
                    </div>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="text-xs font-bold text-[#8C6A48] uppercase tracking-wider">
                        {building.district}
                      </div>
                      <Link href={`${langPrefix}/buildings/${building.slug}/`} className="block">
                        <h3 className="font-bold text-lg text-[#0F172A] group-hover:text-[#8C6A48] transition-colors leading-snug">
                          {building.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                        {building.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => openQuiz(building.name)}
                        className="text-xs font-bold text-[#0F172A] hover:text-[#8C6A48] underline cursor-pointer"
                      >
                        {(HOME_I18N[lang] || HOME_I18N.en).requestUnitDossier}
                      </button>
                      <Link
                        href={`${langPrefix}/buildings/${building.slug}/`}
                        className="text-xs font-bold text-[#8C6A48] hover:underline"
                      >
                        {(HOME_I18N[lang] || HOME_I18N.en).readProfile}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 text-center">
            <Link
              href={`${langPrefix}/buildings/`}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A] font-bold text-sm transition-all"
            >
              <span>{(HOME_I18N[lang] || HOME_I18N.en).exploreFullCatalog}</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SHOWCASE: Top 4 Master Communities (Concise) */}
      <section id="districts" className="py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#8C6A48] tracking-wider uppercase block">
                {(HOME_I18N[lang] || HOME_I18N.en).primeHubs}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] font-heading mt-1">
                {(HOME_I18N[lang] || HOME_I18N.en).keyDistricts}
              </h2>
            </div>
            <Link
              href={`${langPrefix}/districts/`}
              className="text-sm font-bold text-[#8C6A48] hover:text-[#78593A] underline decoration-dotted underline-offset-4 flex items-center gap-1.5 self-start sm:self-end"
            >
              <span>{(HOME_I18N[lang] || HOME_I18N.en).viewAllDistricts}</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredDistricts.map((rawDistrict) => {
              if (!rawDistrict) return null;
              const district = getLocalizedDistrict(rawDistrict, lang);
              return (
                <Link
                  key={district.slug}
                  href={`${langPrefix}/districts/${district.slug}/`}
                  className="group rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative h-44 w-full bg-stone-100 overflow-hidden">
                    <Image
                      src={district.image}
                      alt={getDistrictImageAlt(district.name, lang)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="font-bold text-base leading-tight">
                        {district.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                      {district.overview}
                    </p>
                    <span className="text-xs font-bold text-[#8C6A48] group-hover:underline pt-1 block">
                      {(HOME_I18N[lang] || HOME_I18N.en).districtGuide}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INVESTOR TOOLS SUITE: 3 Distinct Hub Cards */}
      <section id="calculator" className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#8C6A48] tracking-wider uppercase">
              {(HOME_I18N[lang] || HOME_I18N.en).investorToolkit}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] font-heading">
              {(HOME_I18N[lang] || HOME_I18N.en).financialResidency}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tool 1: ROI Calculator */}
            <Link
              href={`${langPrefix}/calculator/`}
              className="p-6 rounded-3xl border border-[#E2E8F0] bg-[#FDFBF7] hover:bg-[#F9F5EE] transition-all shadow-sm hover:shadow-md flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-2xl font-bold">
                  🧮
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#8C6A48] transition-colors">
                  {(HOME_I18N[lang] || HOME_I18N.en).roiTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  {(HOME_I18N[lang] || HOME_I18N.en).roiDesc}
                </p>
              </div>
              <span className="text-xs font-bold text-[#8C6A48] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>{(HOME_I18N[lang] || HOME_I18N.en).openCalculator}</span>
                <span>→</span>
              </span>
            </Link>

            {/* Tool 2: Golden Visa Guide */}
            <Link
              href={`${langPrefix}/golden-visa/`}
              className="p-6 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-all shadow-sm hover:shadow-md flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center text-2xl font-bold">
                  🛂
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#8C6A48] transition-colors">
                  {(HOME_I18N[lang] || HOME_I18N.en).goldenVisaTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  {(HOME_I18N[lang] || HOME_I18N.en).goldenVisaDesc}
                </p>
              </div>
              <span className="text-xs font-bold text-[#8C6A48] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>{(HOME_I18N[lang] || HOME_I18N.en).checkEligibility}</span>
                <span>→</span>
              </span>
            </Link>

            {/* Tool 3: Developers Registry */}
            <Link
              href={`${langPrefix}/developers/`}
              className="p-6 rounded-3xl border border-[#E2E8F0] bg-[#FDFBF7] hover:bg-[#F9F5EE] transition-all shadow-sm hover:shadow-md flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl font-bold">
                  🏗️
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#8C6A48] transition-colors">
                  {(HOME_I18N[lang] || HOME_I18N.en).developersTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  {(HOME_I18N[lang] || HOME_I18N.en).developersDesc}
                </p>
              </div>
              <span className="text-xs font-bold text-[#8C6A48] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>{(HOME_I18N[lang] || HOME_I18N.en).viewDevelopers}</span>
                <span>→</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Property Quiz Modal */}
      <PropertyQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        targetTower={quizInitialTower}
      />
    </div>
  );
}
