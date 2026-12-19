#!/usr/bin/env node

/**
 * Multilingual Static Pages Generator for GitHub Pages SEO
 * 
 * Generates crawlable, static HTML pages in language subdirectories:
 * (/ru/, /ar/, /hi/, /zh/, /de/, /fr/, /ur/, /it/, /tr/)
 * with localized <title>, <meta description>, <html lang="..." dir="...">, canonical tags,
 * and pre-hydrated localized text content.
 * 
 * Ensures search engines (Google, Yandex, Bing, Baidu) and AI Overviews index
 * all language queries for Dubai real estate and architecture.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, "..");
const outDir = path.join(rootDir, "out");

const TARGET_LANGS = [
  { code: "ru", name: "Russian", dir: "ltr" },
  { code: "ar", name: "Arabic", dir: "rtl" },
  { code: "hi", name: "Hindi", dir: "ltr" },
  { code: "zh", name: "Chinese", dir: "ltr" },
  { code: "de", name: "German", dir: "ltr" },
  { code: "fr", name: "French", dir: "ltr" },
  { code: "ur", name: "Urdu", dir: "rtl" },
  { code: "it", name: "Italian", dir: "ltr" },
  { code: "tr", name: "Turkish", dir: "ltr" },
];

const STATIC_ROUTE_SEO = {
  ru: {
    "": {
      title: "Архитектура Дубая | Энциклопедия небоскребов и инвестиций с 2006 года",
      description: "Исторический архитектурный архив небоскребов Дубая с 2006 года. Инженерные шедевры, ТТХ башен и инвестиции в недвижимость ОАЭ.",
    },
    buildings: {
      title: "Каталог небоскребов Дубая | Все башни, ТТХ и аудит — Dubai Architecture",
      description: "Полный реестр знаковых небоскребов и жилых комплексов Дубая: высота, конструктивные системы, инженерный аудит и доходность.",
    },
    districts: {
      title: "Районы Дубая для инвестиций | Аналитика локаций, доходность и инфраструктура",
      description: "Сравнительный анализ ключевых районов Дубая (Downtown, Dubai Marina, Palm Jumeirah, DIFC): цены DLD, арендная доходность и риски.",
    },
    about: {
      title: "Об архитектурном архиве Дубая | Осн. в 2006 году — Dubai Architecture",
      description: "История создания, редакционная миссия и методология независимого инженерного аудита небоскребов Дубая с 2006 года.",
    },
    developers: {
      title: "Застройщики Дубая | Реестр девелоперов, эскроу-рейтинги DLD и проекты",
      description: "Полный справочник ведущих девелоперов Дубая (Emaar, Sobha, Nakheel, Omniyat, Binghatti). Проверка сдачи в срок и эскроу-счетов DLD.",
    },
    contact: {
      title: "Контакты редакции и исследовательского бюро | Dubai Architecture",
      description: "Контакты редакции архива Dubai Architecture, передача CAD-документации и служба подбора аккредитованной недвижимости.",
    },
    "editorial-policy": {
      title: "Редакционная политика и стандарты независимого аудита | Dubai Architecture",
      description: "Стандарты фактчекинга, защита от коммерческого влияния застройщиков и методология независимого технического аудита башен.",
    },
    "affiliate-disclosure": {
      title: "Официальное раскрытие партнерства и брокерской аккредитации RERA",
      description: "Официальное уведомление об аккредитованных брокерах (Metropolitan & Whitewill), соответствии Закону №85 от 2006 г. и гарантиях эскроу-счетов.",
    },
    calculator: {
      title: "Мультивалютный калькулятор доходности недвижимости Дубая (ROI & Yield)",
      description: "Расчет чистой арендной доходности с учетом сборов за охлаждение (чиллеры) и эксплуатационных платежей Mollak в AED, USD, EUR, RUB.",
    },
    "golden-visa": {
      title: "Золотая виза ОАЭ (Golden Visa на 10 лет) при покупке недвижимости в Дубае",
      description: "Условия получения 10-летней резидентской визы инвестора в ОАЭ при покупке недвижимости от 2 000 000 AED.",
    },
    methodology: {
      title: "Методология инженерного и инвестиционного аудита DLD | Dubai Architecture",
      description: "Методика расчёта чистой доходности, верификация открытых данных Земельного департамента Дубая (DLD), аудит сборов Mollak и стандарты RERA.",
    },
    quiz: {
      title: "Подбор недвижимости и башен в Дубае | Инвестиционный квиз",
      description: "Персональный алгоритм подбора башен и районов Дубая под ваш инвестиционный бюджет, доходность и цели резидентства.",
    },
  },
  ar: {
    "": {
      title: "معمارية دبي | موسوعة ناطحات السحاب والاستثمار منذ 2006",
      description: "الأرشيف المعماري التاريخي لناطحات السحاب في دبي منذ عام 2006. روائع الهندسة المعمارية وفرص الاستثمار العقاري الفاخر.",
    },
    buildings: {
      title: "دليل ناطحات السحاب في دبي | جميع الأبراج والمواصفات الهندسية",
      description: "سجل شامل لأبرز ناطحات السحاب والمشاريع الفاخرة في دبي: الارتفاعات، الأنظمة الإنشائية، التدقيق الهندسي وعوائد الإيجار.",
    },
    districts: {
      title: "مناطق دبي للاستثمار العقاري | تحليل الأحياء والعوائد والبنية التحتية",
      description: "تحليل مقارن لأهم مناطق دبي (داون تاون، دبي مارينا، نخلة جميرا، مركز دبي المالي): بيانات DLD وعوائد الإيجار.",
    },
    about: {
      title: "عن أرشيف معمارية دبي | تأسس عام 2006",
      description: "تاريخ الأرشيف، الرؤية التحريرية ومنهجية التدقيق الهندسي لناطحات السحاب في دبي.",
    },
    developers: {
      title: "المطورون العقاريون في دبي | تصنيفات الضمان DLD والمشاريع",
      description: "دليل كبار المطورين العقاريين في دبي (إعمار، شوبا، نخيل، أمنيات). سجلات التسليم في الوقت المحدد وحسابات الضمان.",
    },
    contact: {
      title: "تواصل مع هيئة التحرير ومكتب الأبحاث | معمارية دبي",
      description: "بيانات التواصل مع فريق أرشيف معمارية دبي، وتقديم الوثائق الهندسية وخدمات مطابقة العقارات المعتمدة.",
    },
    "editorial-policy": {
      title: "السياسة التحريرية ومعايير التدقيق المستقل | معمارية دبي",
      description: "معايير التحقق من البيانات، الاستقلالية عن المطورين العقاريين، ومنهجية التقييم الفني المستقل للأبراج.",
    },
    calculator: {
      title: "حاسبة العائد الاستثماري للعقارات في دبي (ROI & Yield)",
      description: "احسب صافي العائد الإيجاري ورسوم الخدمات ونمو رأس المال لأبراج دبي.",
    },
    "golden-visa": {
      title: "تأشيرة الإقامة الذهبية في الإمارات عبر الاستثمار العقاري",
      description: "دليل التأشيرة الذهبية لمدة 10 سنوات عند شراء عقار بقيمة تبدأ من 2,000,000 درهم.",
    },
    methodology: {
      title: "منهجية التدقيق الهندسي وحساب العوائد (DLD و RERA) | معمارية دبي",
      description: "منهجية حساب العائد الصافي، والتحقق من بيانات دائرة الأراضي والأملاك في دبي (DLD)، وتدقيق رسوم الخدمات والامتثال لـ RERA.",
    },
    "affiliate-disclosure": {
      title: "الإفصاح عن الوساطة العقارية والامتثال لـ RERA | دبي",
      description: "إشعار رسمي بالامتثال للوائح مؤسسة التنظيم العقاري RERA وحسابات الضمان لدى دائرة الأراضي والأملاك.",
    },
    quiz: {
      title: "اختبار اختيار العقارات والاستثمار في دبي | مطابقة ذكية",
      description: "حدد العقار المثالي والأبراج المناسبة لأهدافك الاستثمارية وميزانيتك في دبي خلال دقيقة واحدة.",
    },
  },
  hi: {
    "": {
      title: "दुबई वास्तुकला | 2006 से गगनचुंबी इमारतों और रियल एस्टेट का विश्वकोश",
      description: "दुबई के प्रतिष्ठित स्काईलाइन और इंजीनियरिंग चमत्कारों का आधिकारिक संग्रह। निवेश रिटर्न और लक्जरी संपत्तियों का विश्लेषण।",
    },
    buildings: {
      title: "दुबई की गगनचुंबी इमारतों की निर्देशिका | सभी टावर्स और इंजीनियरिंग प्रोफाइल",
      description: "दुबई के प्रमुख टावरों और लक्जरी आवासीय इमारतों का पूरा डेटाबेस: ऊंचाई, संरचनात्मक प्रणाली, तकनीकी ऑडिट और निवेश प्रतिफल।",
    },
    districts: {
      title: "दुबई के प्रमुख रियल एस्टेट क्षेत्र | लोकेशन एनालिटिक्स और रेंटल यील्ड",
      description: "डाउनटाउन दुबई, दुबई मरीना, पाम जुमेराह और DIFC का तुलनात्मक विश्लेषण: DLD लेनदेन डेटा, यील्ड और बुनियादी ढांचा।",
    },
    about: {
      title: "दुबई आर्किटेक्चर आर्काइव के बारे में | 2006 से स्थापित",
      description: "2006 से दुबई की गगनचुंबी इमारतों के स्वतंत्र इंजीनियरिंग ऑडिट, संपादकीय मिशन और डेटा सत्यापन का इतिहास।",
    },
    developers: {
      title: "दुबई के शीर्ष डेवलपर्स | DLD एस्क्रो रेटिंग और प्रोजेक्ट्स",
      description: "दुबई के प्रमुख डेवलपर्स (Emaar, Sobha, Nakheel) की विश्वसनीयता, समय पर डिलीवरी और निवेश रिटर्न।",
    },
    contact: {
      title: "संपादकीय और अनुसंधान ब्यूरो संपर्क | दुबई वास्तुकला",
      description: "दुबई आर्किटेक्चर आर्काइव टीम से संपर्क, CAD दस्तावेज़ सबमिशन और मान्यता प्राप्त रियल एस्टेट परामर्श सेवा।",
    },
    "editorial-policy": {
      title: "संपादकीय नीति और स्वतंत्र ऑडिट मानक | दुबई वास्तुकला",
      description: "तथ्य-जांच मानक, डेवलपर प्रभाव से स्वतंत्रता और गगनचुंबी इमारतों के तकनीकी मूल्यांकन की कार्यप्रणाली।",
    },
    calculator: {
      title: "दुबई रियल एस्टेट ROI और रेंटल यील्ड कैलकुलेटर",
      description: "दुबई के टावरों के लिए शुद्ध रेंटल यील्ड, रखरखाव शुल्क और पूंजीगत वृद्धि की गणना करें।",
    },
    "golden-visa": {
      title: "दुबई में संपत्ति खरीदकर यूएई 10-वर्षीय गोल्डन वीजा प्राप्त करें",
      description: "2,000,000 एईडी से अचल संपत्ति में निवेश करके यूएई गोल्डन वीजा प्राप्त करने के नियम।",
    },
    methodology: {
      title: "निवेश और इंजीनियरिंग ऑडिट कार्यप्रणाली (DLD & RERA) | दुबई वास्तुकला",
      description: "शुद्ध रिटर्न गणना, दुबई लैंड डिपार्टमेंट (DLD) ओपन डेटा सत्यापन, सर्विस चार्ज ऑडिट और RERA अनुपालन मानक।",
    },
    "affiliate-disclosure": {
      title: "RERA ब्रोकरेज प्रकटीकरण और नियामक अनुपालन | दुबई वास्तुकला",
      description: "दुबई रियल एस्टेट नियामक प्राधिकरण (RERA) अनुपालन और DLD एस्क्रो सुरक्षा पर आधिकारिक प्रकटीकरण।",
    },
    quiz: {
      title: "दुबई रियल एस्टेट इन्वेस्टमेंट क्विज़ | 1 मिनट में सही प्रॉपर्टी चुनें",
      description: "अपने निवेश बजट और प्राथमिकताओं के अनुसार दुबई की सबसे बेहतरीन गगनचुंबी इमारतों का चयन करें।",
    },
  },
  zh: {
    "": {
      title: "迪拜建筑与摩天大楼百科 (始于2006) | 豪华房地产投资",
      description: "记录迪拜天际线与工程奇迹的历史档案。全面解析摩天大楼结构与迪拜黄金签证房地产投资机遇。",
    },
    buildings: {
      title: "迪拜摩天大楼名录 | 全收录地标建筑、工程参数与审计",
      description: "迪拜地标摩天大楼与高端住宅项目完整档案：建筑高度、结构体系、工程尽职调查及租金回报率数据。",
    },
    districts: {
      title: "迪拜核心投资区域分析 | 地段回报率与基础设施评估",
      description: "迪拜市中心、迪拜码头、朱美拉棕榈岛及 DIFC 等核心板块对比：DLD 成交价格、净租金收益与风险评估。",
    },
    about: {
      title: "关于迪拜建筑档案馆 | 始于 2006 年",
      description: "迪拜摩天大楼独立工程审计档案库的发展历程、编辑使命与建筑数据核查体系。",
    },
    developers: {
      title: "迪拜顶级开发商指南 | DLD托管评级与交付记录",
      description: "埃玛尔 (Emaar)、首霸 (Sobha) 等迪拜主要开发商独立尽职调查报告与项目名录。",
    },
    contact: {
      title: "联系编辑部与研究机构 | 迪拜建筑档案",
      description: "联系迪拜建筑档案研究团队、提交工程图纸资料及预约 RERA 持牌房产投资顾问。",
    },
    "editorial-policy": {
      title: "编辑政策与独立技术审计标准 | 迪拜建筑档案",
      description: "严格的事实核查流程、杜绝开发商商业干预的独立性原则及摩天大楼工程审计方法论。",
    },
    calculator: {
      title: "迪拜房地产投资回报率 (ROI) 计算器",
      description: "精准计算迪拜高端住宅公寓净租金收益率、物业维护费及五年资本增值。",
    },
    "golden-visa": {
      title: "阿联酋10年黄金签证置业申请指南",
      description: "购买200万迪拉姆及以上迪拜永久产权房产，申请阿联酋长期居留签证详细条件。",
    },
    methodology: {
      title: "投资回报与工程审计方法论 (DLD & RERA) | 迪拜建筑",
      description: "净租金回报计算公式、迪拜土地局 (DLD) 公开交易数据核验、Mollak 物业费审计与 RERA 合规标准。",
    },
    "affiliate-disclosure": {
      title: "RERA经纪资质与合规信息披露 | 迪拜建筑",
      description: "符合阿联酋第85号法律及迪拜土地局 (DLD) 托管账户监管的官方经纪与合作披露说明。",
    },
    quiz: {
      title: "迪拜置业与摩天大楼智能选盘测验 | 1分钟精准匹配",
      description: "根据您的投资预算、预期租金回报与居住需求，定制推荐迪拜地标摩天大楼及优质社区。",
    },
  },
  de: {
    "": {
      title: "Dubai Architektur | Wolkenkratzer & Immobilien Enzyklopädie seit 2006",
      description: "Das historische Architekturarchiv der Wolkenkratzer Dubais seit 2006. Ingenieur-Meisterwerke und Luxusimmobilien-Investitionen.",
    },
    buildings: {
      title: "Dubai Wolkenkratzer-Katalog | Alle Türme, Technik & Audits",
      description: "Vollständiges Verzeichnis der Wahrzeichen und Luxus-Türme in Dubai: Höhen, Tragwerke, Ingenieur-Audits und Mietrenditen.",
    },
    districts: {
      title: "Dubai Stadtteile für Investoren | Standortanalyse & Renditen",
      description: "Vergleich der Top-Lagen in Dubai (Downtown, Dubai Marina, Palm Jumeirah, DIFC): DLD-Preise, Mietrenditen und Infrastruktur.",
    },
    about: {
      title: "Über das Dubai Architekturarchiv | Gegründet 2006",
      description: "Geschichte des Archivs, redaktionelle Unabhängigkeit und Methodik der technischen Prüfung von Wolkenkratzern in Dubai.",
    },
    developers: {
      title: "Top Bauträger in Dubai | DLD-Treuhand-Ratings & Portfolio",
      description: "Umfassender Leitfaden zu Dubais führenden Master-Entwicklern (Emaar, Sobha, Nakheel). Liefertreue und Renditen.",
    },
    contact: {
      title: "Kontakt zur Redaktion & Forschungsbüro | Dubai Architektur",
      description: "Kontakt zum Redaktionsteam von Dubai Architecture, Einreichung von CAD-Unterlagen und Vermittlung lizenzierter Berater.",
    },
    "editorial-policy": {
      title: "Redaktionsrichtlinien & Unabhängige Prüfstandards | Dubai Architektur",
      description: "Faktencheck-Standards, Unabhängigkeit von Bauträgern und Methodik unserer technischen Gebäude-Audits.",
    },
    calculator: {
      title: "Dubai Immobilien Renditerechner (ROI & Mietrendite)",
      description: "Berechnen Sie Netto-Mietrendite, Servicegebühren und Wertsteigerung für Immobilien in Dubai.",
    },
    "golden-visa": {
      title: "VAE Golden Visa durch Immobilienkauf (10 Jahre)",
      description: "Leitfaden für das 10-jährige Goldene Visum der VAE durch Immobilieninvestitionen ab 2.000.000 AED.",
    },
    methodology: {
      title: "Methodik für Rendite- & Ingenieur-Audits (DLD & RERA) | Dubai Architektur",
      description: "Offizielle Berechnungsmethodik, Validierung über DLD-Daten, Prüfung von Servicegebühren (Mollak) und RERA-Compliance.",
    },
    "affiliate-disclosure": {
      title: "RERA-Makleroffenlegung & Compliance | Dubai Architektur",
      description: "Offizielle Offenlegung akkreditierter RERA-Maklernetzwerke, DLD-Treuhandkonten und gesetzlicher Bestimmungen.",
    },
    quiz: {
      title: "Dubai Immobilien & Tower Matcher Quiz | 1-Minute-Auswahl",
      description: "Finden Sie die ideale Immobilie und den passenden Wolkenkratzer in Dubai abgestimmt auf Budget und Rendite.",
    },
  },
  fr: {
    "": {
      title: "Architecture de Dubaï | Encyclopédie des Gratte-ciel depuis 2006",
      description: "L'archive architecturale historique des gratte-ciel de Dubaï depuis 2006. Chefs-d'œuvre d'ingénierie et investissements de luxe.",
    },
    buildings: {
      title: "Catalogue des Gratte-ciel de Dubaï | Tours, Ingénierie & Audits",
      description: "Répertoire complet des tours emblématiques et résidences de luxe à Dubaï : hauteurs, structures, audits techniques et rendements.",
    },
    districts: {
      title: "Quartiers de Dubaï pour Investir | Analyse, Prix DLD & Rendements",
      description: "Analyse comparative des quartiers clés de Dubaï (Downtown, Dubai Marina, Palm Jumeirah, DIFC) : prix au m² et rentabilité.",
    },
    about: {
      title: "À Propos de l'Archive Architecture de Dubaï | Fondée en 2006",
      description: "Histoire de l'archive, ligne éditoriale indépendante et méthodologie d'audit d'ingénierie des gratte-ciel de Dubaï.",
    },
    developers: {
      title: "Promoteurs Immobiliers à Dubaï | Notations DLD & Projets",
      description: "Guide complet des promoteurs majeurs à Dubaï (Emaar, Sobha, Nakheel). Historique de livraison et comptes séquestres DLD.",
    },
    contact: {
      title: "Contact Rédaction & Bureau de Recherche | Architecture de Dubaï",
      description: "Contacter l'équipe éditoriale de Dubai Architecture, soumettre des plans CAD et accéder aux courtiers agréés RERA.",
    },
    "editorial-policy": {
      title: "Politique Éditoriale & Normes d'Audit Indépendant | Architecture de Dubaï",
      description: "Normes de vérification des faits, indépendance vis-à-vis des promoteurs et protocole d'audit technique des tours.",
    },
    calculator: {
      title: "Calculateur de Rendement Locatif Dubaï (ROI & Yield)",
      description: "Calculez le rendement locatif net, les charges de copropriété et la plus-value à Dubaï.",
    },
    "golden-visa": {
      title: "Golden Visa Émirats par l'Immobilier (10 Ans)",
      description: "Guide complet du Golden Visa de 10 ans aux Émirats Arabes Unis dès 2 000 000 AED d'investissement.",
    },
    methodology: {
      title: "Méthodologie d'Audit Technique & Rentabilité (DLD & RERA) | Dubaï",
      description: "Méthode de calcul du rendement net, vérification des données ouvertes DLD, audit des charges Mollak et conformité RERA.",
    },
    "affiliate-disclosure": {
      title: "Divulgation Partenariale & Accréditation RERA | Dubai Architecture",
      description: "Informations officielles sur nos courtiers partenaires accrédités RERA et conformité aux comptes séquestres DLD.",
    },
    quiz: {
      title: "Quiz Investissement Immobilier Dubaï | Sélection de Tours en 1 Min",
      description: "Trouvez les tours et quartiers de Dubaï parfaitement adaptés à votre budget, rentabilité et critères de visa.",
    },
  },
  ur: {
    "": {
      title: "دبئی فن تعمیر | 2006 سے فلک بوس عمارات اور رئیل اسٹیٹ انسائیکلوپیڈیا",
      description: "دبئی کی فلک بوس عمارتوں اور تاریخی فن تعمیر کا مکمل دستاویزی آرکائیو اور رئیل اسٹیٹ سرمایہ کاری گائیڈ۔",
    },
    buildings: {
      title: "دبئی کی فلک بوس عمارتوں کی فہرست | تمام ٹاورز اور انجینئرنگ آڈٹ",
      description: "دبئی کے مشہور ٹاورز اور رہائشی عمارات کا مکمل ڈیٹا: بلندی، تعمیراتی نظام، تکنیکی آڈٹ اور کرایہ کا منافع۔",
    },
    districts: {
      title: "دبئی میں سرمایہ کاری کے علاقے | لوکیشن تجزیہ اور منافع",
      description: "ڈاؤن ٹاؤن دبئی، دبئی مرینا، پام جمیرہ اور DIFC کا تقابلی جائزہ: DLD قیمتیں، کرایہ کی آمدنی اور سہولیات۔",
    },
    about: {
      title: "دبئی آرکیٹیکچر آرکائیو کے بارے میں | 2006 سے قائم",
      description: "2006 سے دبئی کی فلک بوس عمارتوں کے آزاد انجینئرنگ آڈٹ، ادارتی مشن اور ڈیٹا کی تصدیق کی تاریخ۔",
    },
    developers: {
      title: "دبئی کے بہترین ڈویلپرز | DLD ایسکرو ریٹنگ اور منصوبے",
      description: "اعمار، شوبھا اور دیگر نمایاں ڈویلپرز کے منصوبے، وقت پر ترسیل اور رئیل اسٹیٹ سرمایہ کاری۔",
    },
    contact: {
      title: "ادارتی ٹیم اور ریسرچ بیورو سے رابطہ | دبئی فن تعمیر",
      description: "دبئی آرکیٹیکچر آرکائیو سے رابطہ، انجینئرنگ دستاویزات کی فراہمی اور تصدیق شدہ رئیل اسٹیٹ مشاورت۔",
    },
    "editorial-policy": {
      title: "ادارتی پالیسی اور آزاد آڈٹ کے معیار | دبئی فن تعمیر",
      description: "حقائق کی جانچ کے معیار، ڈویلپرز کے اثر سے آزادی اور عمارتوں کے تکنیکی آڈٹ کا طریقہ کار۔",
    },
    calculator: {
      title: "دبئی رئیل اسٹیٹ منافع اور کرایہ کیلکولیٹر (ROI)",
      description: "دبئی کی عمارتوں میں خالص کرایہ کی آمدنی اور منافع کا تخمینہ لگائیں۔",
    },
    "golden-visa": {
      title: "دبئی رئیل اسٹیٹ کے ذریعے یو اے ای 10 سالہ گولڈن ویزا گائیڈ",
      description: "20 لاکھ درہم کی جائیداد کی خریداری پر 10 سالہ گولڈن ویزا حاصل کرنے کے قوانین۔",
    },
    methodology: {
      title: "سرمایہ کاری اور انجینئرنگ آڈٹ کا طریقہ کار (DLD و RERA) | دبئی",
      description: "خالص منافع کے حساب کتاب، دبئی لینڈ ڈیپارٹمنٹ (DLD) ڈیٹا کی تصدیق، سروس چارجز آڈٹ اور RERA ضوابط۔",
    },
    "affiliate-disclosure": {
      title: "آفیشل بروکر ڈسکلوزر اور ریرا قوانین کی تعمیل",
      description: "دبئی لینڈ ڈیپارٹمنٹ اور ریرا تصدیق شدہ بروکر شراکت داری اور ایسکرو گارنٹی سے متعلق قانونی معلومات۔",
    },
    quiz: {
      title: "دبئی رئیل اسٹیٹ مشیر کوئز | بہترین پراپرٹی کا انتخاب",
      description: "اپنے بجٹ اور سرمایہ کاری کے اہداف کے مطابق دبئی کی بہترین عمارتوں اور اپارٹمنٹس کا فوری انتخاب کریں۔",
    },
  },
  it: {
    "": {
      title: "Architettura di Dubai | Enciclopedia Grattacieli e Immobili dal 2006",
      description: "L'archivio architettonico storico dei grattacieli di Dubai dal 2006. Capolavori ingegneristici e investimenti di lusso.",
    },
    buildings: {
      title: "Catalogo Grattacieli di Dubai | Tutte le Torri, Dati e Audit",
      description: "Registro completo dei grattacieli e delle torri di lusso a Dubai: altezze, sistemi strutturali, audit tecnici e rendimenti.",
    },
    districts: {
      title: "Quartieri di Dubai per Investimenti | Analisi, Prezzi DLD e Rese",
      description: "Confronto tra i principali distretti di Dubai (Downtown, Dubai Marina, Palm Jumeirah, DIFC): prezzi DLD e rendimenti netti.",
    },
    about: {
      title: "Chi Siamo — Archivio Architettura di Dubai | Dal 2006",
      description: "Storia dell'archivio, missione editoriale indipendente e metodologia di audit ingegneristico sui grattacieli di Dubai.",
    },
    developers: {
      title: "Sviluppatori Immobiliari a Dubai | Rating DLD e Progetti",
      description: "Guida ai principali master developer di Dubai (Emaar, Sobha, Nakheel). Affidabilità e rendimenti netti.",
    },
    contact: {
      title: "Contatti Redazione e Ufficio Ricerca | Architettura di Dubai",
      description: "Contatta il team editoriale di Dubai Architecture, invia documentazione tecnica CAD o richiedi consulenza RERA.",
    },
    "editorial-policy": {
      title: "Politica Editoriale e Standard di Audit Indipendente | Dubai",
      description: "Standard di verifica dei dati, indipendenza dai costruttori e protocollo di analisi tecnica indipendente delle torri.",
    },
    calculator: {
      title: "Calcolatore Rendimento Immobiliare Dubai (ROI & Yield)",
      description: "Calcola il rendimento netto da locazione, le spese di servizio e l'apprezzamento a Dubai.",
    },
    "golden-visa": {
      title: "Golden Visa EAU 10 Anni tramite Investimento Immobiliare",
      description: "Guida ai requisiti per il Golden Visa negli Emirati Arabi Uniti a partire da 2.000.000 AED.",
    },
    methodology: {
      title: "Metodologia di Audit Tecnico e Rendimento (DLD & RERA) | Dubai",
      description: "Metodologia di calcolo del ROI netto, validazione dei dati aperti DLD, verifica spese condominiali Mollak e conformità RERA.",
    },
    "affiliate-disclosure": {
      title: "Informativa di Trasparenza RERA e Partner | Dubai Architecture",
      description: "Informativa ufficiale sulle reti di intermediazione accreditate RERA e garanzie sui conti vincolati DLD.",
    },
    quiz: {
      title: "Quiz Investimento Immobiliare a Dubai | Trova la Torre Ideale",
      description: "Seleziona i grattacieli e i quartieri di Dubai più adatti al tuo budget di investimento e rendimento desiderato.",
    },
  },
  tr: {
    "": {
      title: "Dubai Mimarisi | 2006'dan Beri Gökdelenler ve Gayrimenkul Ansiklopedisi",
      description: "2006'dan bu yana Dubai gökdelenlerinin tarihi mimari arşivi. Mühendislik şaheserleri ve lüks gayrimenkul yatırımları.",
    },
    buildings: {
      title: "Dubai Gökdelen Kataloğu | Tüm Kuleler, Teknik Veriler ve Denetim",
      description: "Dubai'nin simge gökdelenleri ve lüks rezidansları rehberi: yükseklikler, yapısal sistemler, mühendislik denetimi ve kira getirisi.",
    },
    districts: {
      title: "Dubai Yatırım Bölgeleri | Semt Analizi, DLD Fiyatları ve Getiriler",
      description: "Dubai'nin önde gelen bölgelerinin karşılaştırmalı analizi (Downtown, Dubai Marina, Palm Jumeirah, DIFC): DLD verileri ve net getiri.",
    },
    about: {
      title: "Dubai Mimarlık Arşivi Hakkında | 2006'dan Beri",
      description: "2006'dan bu yana Dubai gökdelenlerinin bağımsız mühendislik denetimi, yayın politikası ve arşiv tarihçesi.",
    },
    developers: {
      title: "Dubai'nin En İyi Gayrimenkul Geliştiricileri | DLD Derecelendirmeleri",
      description: "Emaar, Sobha, Nakheel ve Dubai'nin önde gelen geliştiricilerinin teslimat oranları ve projeleri.",
    },
    contact: {
      title: "Editörlük ve Araştırma Bürosu İletişim | Dubai Mimarisi",
      description: "Dubai Architecture arşiv ekibiyle iletişim, CAD dokümanı paylaşımı ve lisanslı RERA gayrimenkul danışmanlığı.",
    },
    "editorial-policy": {
      title: "Yayın Politikası ve Bağımsız Denetim Standartları | Dubai Mimarisi",
      description: "Veri doğrulama standartları, geliştirici etkisinden bağımsızlık ve kulelerin bağımsız teknik denetim metodolojisi.",
    },
    calculator: {
      title: "Dubai Gayrimenkul Getiri Hesaplayıcı (ROI & Kira Getirisi)",
      description: "Dubai kuleleri için net kira getirisi, aidat giderleri ve 5 yıllık sermaye kazancı hesabı.",
    },
    "golden-visa": {
      title: "Gayrimenkul ile 10 Yıllık BAE Golden Visa Rehberi",
      description: "2.000.000 AED ve üzeri gayrimenkul yatırımıyla 10 yıllık BAE Golden Visa alma şartları.",
    },
    methodology: {
      title: "Yatırım ve Mühendislik Denetim Metodolojisi (DLD & RERA) | Dubai",
      description: "Net getiri hesaplama yöntemi, Dubai Arazi Dairesi (DLD) açık veri doğrulaması, Mollak aidat denetimi ve RERA uyumluluğu.",
    },
    "affiliate-disclosure": {
      title: "RERA Brokerlik ve Ortaklık Bildirimi | Dubai Mimarlık",
      description: "RERA akreditasyonuna sahip lisanslı aracı kurumlar, DLD emanet hesapları ve yasal güvenceler hakkında bilgilendirme.",
    },
    quiz: {
      title: "Dubai Gayrimenkul Yatırım Testi | 1 Dakikada Doğru Kuleyi Seçin",
      description: "Yatırım bütçenize, getiri hedefinize ve oturum planınıza en uygun Dubai binalarını keşfedin.",
    },
  },
};

const OG_LOCALE_MAP = {
  ru: "ru_RU",
  ar: "ar_AE",
  hi: "hi_IN",
  zh: "zh_CN",
  de: "de_DE",
  fr: "fr_FR",
  ur: "ur_PK",
  it: "it_IT",
  tr: "tr_TR",
};

function escapeAttr(str) {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function applyLocalizedSeo(html, { lang, routePath, localizedTitle, localizedDescription }) {
  const langCode = lang.code;
  const targetCanonical = `https://dubai-architecture.info/${langCode}${routePath}`;
  const defaultCanonical = `https://dubai-architecture.info${routePath}`;
  const ogLocale = OG_LOCALE_MAP[langCode] || langCode;

  html = html.replace(/<html[^>]*>/, `<html lang="${langCode}" dir="${lang.dir}">`);

  // Pre-inject localStorage so React hydrates instantly in this language
  const langScript = `<script>try{localStorage.setItem('dubai_arch_lang','${langCode}');document.documentElement.lang='${langCode}';document.documentElement.dir='${lang.dir}';}catch(e){}</script>`;
  html = html.replace("<head>", `<head>${langScript}`);

  // Update canonical & OpenGraph URL/locale in head and RSC payload
  html = html.replace(/<link rel="canonical"[^>]*>/g, `<link rel="canonical" href="${targetCanonical}">`);
  html = html.replaceAll(`"rel":"canonical","href":"${defaultCanonical}"`, `"rel":"canonical","href":"${targetCanonical}"`);
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/g,
    `<meta property="og:url" content="${targetCanonical}" />`
  );
  html = html.replace(
    /<meta property="og:locale" content="[^"]*"\s*\/?>/g,
    `<meta property="og:locale" content="${ogLocale}" />`
  );

  if (localizedTitle) {
    const safeTitle = escapeAttr(localizedTitle);
    html = html.replace(/<title>.*?<\/title>/, `<title>${localizedTitle}</title>`);
    html = html.replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/g,
      `<meta property="og:title" content="${safeTitle}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/g,
      `<meta name="twitter:title" content="${safeTitle}" />`
    );
  }

  if (localizedDescription) {
    const safeDesc = escapeAttr(localizedDescription);
    html = html.replace(
      /<meta name="description" content=".*?"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/g,
      `<meta property="og:description" content="${safeDesc}" />`
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/g,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
  }

  return html;
}

async function main() {
  if (!fs.existsSync(outDir)) {
    console.error("❌ 'out' directory not found. Please run 'next build' first.");
    process.exit(1);
  }

  console.log(`🌍 Starting Multilingual Static Pages Generation for ALL ${TARGET_LANGS.length} Non-Default Languages...`);

  // Import project data
  const { BUILDINGS } = await import("../src/data/buildings.ts");
  const { DISTRICTS } = await import("../src/data/districts.ts");
  const { DEVELOPERS } = await import("../src/data/developers.ts");
  const { DISTRICT_COMPARISONS } = await import("../src/data/comparisons.ts");
  const locContent = await import("../src/data/localizedContent.ts");

  const staticRoutes = [
    "",
    "buildings",
    "districts",
    "developers",
    "compare",
    "calculator",
    "golden-visa",
    "methodology",
    "about",
    "contact",
    "editorial-policy",
    "affiliate-disclosure",
    "quiz",
  ];

  let generatedPagesCount = 0;

  for (const lang of TARGET_LANGS) {
    const langCode = lang.code;

    // 1. Process Static Pages
    for (const route of staticRoutes) {
      const srcHtmlPath = route === "" 
        ? path.join(outDir, "index.html") 
        : path.join(outDir, route, "index.html");

      if (!fs.existsSync(srcHtmlPath)) continue;

      const staticSeo = STATIC_ROUTE_SEO[langCode]?.[route];
      const html = applyLocalizedSeo(fs.readFileSync(srcHtmlPath, "utf-8"), {
        lang,
        routePath: `/${route ? route + "/" : ""}`,
        localizedTitle: staticSeo?.title,
        localizedDescription: staticSeo?.description,
      });

      const destDir = route === "" 
        ? path.join(outDir, langCode) 
        : path.join(outDir, langCode, route);

      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, "index.html"), html, "utf-8");
      generatedPagesCount++;
    }

    // 2. Process Buildings
    const buildingsDictName = `LOCALIZED_BUILDINGS_${langCode.toUpperCase()}`;
    const locBuildings = locContent[buildingsDictName] || {};

    for (const b of BUILDINGS) {
      const srcHtmlPath = path.join(outDir, "buildings", b.slug, "index.html");
      if (!fs.existsSync(srcHtmlPath)) continue;

      const loc = locBuildings[b.slug] || {};
      const html = applyLocalizedSeo(fs.readFileSync(srcHtmlPath, "utf-8"), {
        lang,
        routePath: `/buildings/${b.slug}/`,
        localizedTitle: loc.name
          ? `${loc.name} (${b.heightMeters}m) — Dubai Architecture & Investment`
          : undefined,
        localizedDescription: loc.description,
      });

      const destDir = path.join(outDir, langCode, "buildings", b.slug);
      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, "index.html"), html, "utf-8");
      generatedPagesCount++;
    }

    // 3. Process Districts
    const districtsDictName = `LOCALIZED_DISTRICTS_${langCode.toUpperCase()}`;
    const locDistricts = locContent[districtsDictName] || {};

    for (const d of DISTRICTS) {
      const srcHtmlPath = path.join(outDir, "districts", d.slug, "index.html");
      if (!fs.existsSync(srcHtmlPath)) continue;

      const loc = locDistricts[d.slug] || {};
      const html = applyLocalizedSeo(fs.readFileSync(srcHtmlPath, "utf-8"), {
        lang,
        routePath: `/districts/${d.slug}/`,
        localizedTitle: loc.name
          ? `${loc.name} — Dubai Districts Architecture & Yields`
          : undefined,
        localizedDescription: loc.description,
      });

      const destDir = path.join(outDir, langCode, "districts", d.slug);
      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, "index.html"), html, "utf-8");
      generatedPagesCount++;
    }

    // 4. Process Developers
    for (const dev of DEVELOPERS) {
      const srcHtmlPath = path.join(outDir, "developers", dev.slug, "index.html");
      if (!fs.existsSync(srcHtmlPath)) continue;

      const html = applyLocalizedSeo(fs.readFileSync(srcHtmlPath, "utf-8"), {
        lang,
        routePath: `/developers/${dev.slug}/`,
      });

      const destDir = path.join(outDir, langCode, "developers", dev.slug);
      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, "index.html"), html, "utf-8");
      generatedPagesCount++;
    }

    // 5. Process Comparisons
    for (const cmp of DISTRICT_COMPARISONS) {
      const srcHtmlPath = path.join(outDir, "compare", cmp.slug, "index.html");
      if (!fs.existsSync(srcHtmlPath)) continue;

      const html = applyLocalizedSeo(fs.readFileSync(srcHtmlPath, "utf-8"), {
        lang,
        routePath: `/compare/${cmp.slug}/`,
      });

      const destDir = path.join(outDir, langCode, "compare", cmp.slug);
      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, "index.html"), html, "utf-8");
      generatedPagesCount++;
    }
  }

  console.log(`✅ Successfully generated ${generatedPagesCount} static multilingual HTML pages across ${TARGET_LANGS.length} languages!`);
}

main().catch((err) => {
  console.error("❌ Error in multilingual generator:", err);
  process.exit(1);
});
