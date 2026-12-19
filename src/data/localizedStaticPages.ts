import { LanguageCode } from "@/i18n/languages";

export interface StaticPageSection {
  tag: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface StaticPageContent {
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  badgePrimary: string;
  badgeSecondary: string;
  title: string;
  subtitle: string;
  sections: StaticPageSection[];
  ctaLabel: string;
  ctaHref: string;
}

export const ABOUT_PAGE_I18N: Record<LanguageCode, StaticPageContent> = {
  en: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "About Us",
    badgePrimary: "Institutional Heritage",
    badgeSecondary: "EST. 2006 • Digital Architectural Almanac",
    title: "About the Dubai Architecture Historical Archive",
    subtitle: "Continuous documentation of Dubai's skyscrapers since 2006: rigorous structural engineering audits, DLD transaction verification, and independent real estate due diligence.",
    sections: [
      {
        tag: "Chapter 01 • Archive Heritage",
        heading: "1. Documenting Dubai's Skyline Evolution Since 2006",
        paragraphs: [
          "Founded in 2006, Dubai Architecture (dubai-architecture.info) began as an open digital chronicle when Dubai was transforming into the global capital of supertall engineering. While the first foundation piles of Burj Khalifa were being driven, our archive was already documenting structural heights, aerodynamic testing, and construction milestones across Sheikh Zayed Road and Dubai Marina.",
          "Over nearly two decades, we have tracked Dubai's evolution from isolated towers to bioclimatic master communities, cantilevered feats like One Za'abeel, and parametric landmarks like the Museum of the Future.",
        ],
        bullets: [
          "Cited in international academic publications including Springer Nature and urban engineering studies.",
          "Independent technical passports covering deep foundations, wind damping, facade glazing, and vertical transport.",
          "Cross-referenced with official Dubai Land Department (DLD), Mollak, and RERA regulatory indices.",
        ],
      },
      {
        tag: "Chapter 02 • Engineering Independence",
        heading: "2. Why Investors & Engineers Trust Our Audits",
        paragraphs: [
          "Standard listing portals emphasize marketing brochures and inflated gross yields. We separate architectural reality from sales hype by publishing verified service charges, district cooling models, acoustic isolation ratings, and horizon obstruction audits.",
          "All brokerage executions and escrow transactions are routed exclusively through accredited RERA-licensed UAE partner agencies.",
        ],
      },
    ],
    ctaLabel: "Explore Architectural Catalog →",
    ctaHref: "/buildings/",
  },
  ru: {
    breadcrumbHome: "Главная",
    breadcrumbCurrent: "О проекте",
    badgePrimary: "Институциональное наследие",
    badgeSecondary: "ОСН. В 2006 ГОДУ • Цифровой архитектурный альманах",
    title: "Об архитектурном историческом архиве Dubai Architecture",
    subtitle: "Непрерывная оцифровка небоскребов Дубая с 2006 года: строгая инженерная экспертиза, кадастровая сверка транзакций DLD и независимый аудит премиальной недвижимости ОАЭ.",
    sections: [
      {
        tag: "Глава 01 • Наследие архива",
        heading: "1. Летопись эволюции Дубая: с 2006 года до эпохи мега-высоток",
        paragraphs: [
          "Основанный в 2006 году, проект Dubai Architecture (dubai-architecture.info) изначально создавался как открытая цифровая летопись в момент, когда Дубай только начинал превращение в мировую столицу высотного строительства. Когда первые сваи забивались в фундамент Бурдж-Халифа, наш архив уже документировал инженерные инновации Sheikh Zayed Road и Dubai Marina.",
          "За полных два десятилетия мы проследили трансформацию дубайской архитектуры от отдельных башен до целостных мастер-сообществ, инженерных консолей One Za'abeel и параметрических форм Museum of the Future.",
        ],
        bullets: [
          "Цитируемый источник в международных научных публикациях, включая журналы Springer Nature.",
          "Независимые технические паспорта: фундаменты, демпфирование ветра, остекление и вертикальный транспорт.",
          "Сверка с официальными реестрами Земельного департамента Дубая (DLD), Mollak и индексами RERA.",
        ],
      },
      {
        tag: "Глава 02 • Инженерная независимость",
        heading: "2. Почему инвесторы и инженеры доверяют нашему аудиту",
        paragraphs: [
          "Обычные рекламные витрины публикуют завышенную валовую доходность. Мы отделяем факты от маркетинга: публикуем реальные сервисные сборы, тарифы охлаждения, шумоизоляцию и риск перекрытия вида.",
          "Сопровождение сделок и эскроу-расчеты выполняются исключительно через аккредитованных лицензированных брокеров RERA в ОАЭ.",
        ],
      },
    ],
    ctaLabel: "Перейти в каталог небоскребов →",
    ctaHref: "/buildings/",
  },
  ar: {
    breadcrumbHome: "الرئيسية",
    breadcrumbCurrent: "عن المشروع",
    badgePrimary: "إرث مؤسسي ومعماري",
    badgeSecondary: "تأسس عام 2006 • الأرشيف المعماري الرقمي",
    title: "عن الأرشيف المعماري التاريخي لدبي (Dubai Architecture)",
    subtitle: "توثيق مستمر لناطحات سحاب دبي منذ عام 2006: تدقيق هندسي دقيق، ومطابقة لصفقات دائرة الأراضي والأملاك (DLD)، وتقييم مستقل للعقارات الفاخرة في الإمارات.",
    sections: [
      {
        tag: "الفصل 01 • إرث الأرشيف",
        heading: "1. توثيق تطور أفق دبي منذ عام 2006 حتى عصر الأبراج الشاهقة",
        paragraphs: [
          "تأسس مشروع Dubai Architecture (dubai-architecture.info) عام 2006 كسجل رقمي مفتوح في اللحظة التي بدأت فيها دبي تحولها إلى العاصمة العالمية للهندسة الشاهقة. ومنذ وضع الأساسات الأولى لبرج خليفة، كان أرشيفنا يوثق الارتفاعات والاختبارات الهوائية ومعالم شارع الشيخ زايد ودبي مارينا.",
          "على مدار قرابة عقدين، رصدنا تطور العمارة في دبي من الأبراج المنفردة إلى المجتمعات المتكاملة والتحف الهندسية مثل ون زعبيل ومتحف المستقبل.",
        ],
        bullets: [
          "مرجع موثق استُشهد به في أبحاث أكاديمية دولية منها منشورات Springer Nature.",
          "جوازات تقنية مستقلة تغطي الأساسات العميقة ومقاومة الرياح والعزل الحراري والمصاعد.",
          "مطابقة مستمرة مع سجلات دائرة الأراضي والأملاك بدبي (DLD) ونظام ملاك ومؤشرات RERA.",
        ],
      },
      {
        tag: "الفصل 02 • الاستقلالية الهندسية",
        heading: "2. لماذا يثق المستثمرون والمهندسون بتدقيقنا",
        paragraphs: [
          "تركز منصات التسويق التقليدية على العوائد الإجمالية المبالغ فيها، بينما نفصل نحن الحقائق الهندسية عن الدعاية بنشر رسوم الخدمات الفعلية وتكاليف التبريد والعزل الصوتي وتدقيق حماية الإطلالة.",
          "تُنفذ جميع معاملات الوساطة وحسابات الضمان حصرياً عبر وكالات وساطة معتمدة ومرخصة من مؤسسة التنظيم العقاري (RERA) في الإمارات.",
        ],
      },
    ],
    ctaLabel: "استكشاف دليل ناطحات السحاب ←",
    ctaHref: "/buildings/",
  },
  zh: {
    breadcrumbHome: "首页",
    breadcrumbCurrent: "关于我们",
    badgePrimary: "机构级历史档案",
    badgeSecondary: "创立于 2006 年 • 数字建筑年鉴",
    title: "关于 Dubai Architecture 迪拜建筑历史档案",
    subtitle: "自 2006 年起持续记录迪拜摩天大楼演进：严谨的结构工程审计、迪拜土地局（DLD）成交核验与独立的阿联酋高端不动产尽职调查。",
    sections: [
      {
        tag: "第一章 • 档案传承",
        heading: "1. 自 2006 年起见证迪拜天际线演进",
        paragraphs: [
          "创立于 2006 年，Dubai Architecture (dubai-architecture.info) 最初作为开放数字建筑编年史诞生。在哈利法塔打下首批基桩之时，我们的档案便已开始记录谢赫扎耶德路与迪拜码头的工程里程碑。",
          "近二十年来，我们完整追踪了迪拜建筑从单体高楼迈向生态综合社区、One Za'abeel 悬挑奇观与未来博物馆参数化地标的历程。",
        ],
        bullets: [
          "多次获 Springer Nature 等国际学术期刊与城市工程研究引用。",
          "独立工程技术白皮书覆盖深基桩、风振阻尼、幕墙隔热与高速电梯配置。",
          "与迪拜土地局（DLD）、Mollak 物业费系统及 RERA 官方指数实时交叉核验。",
        ],
      },
      {
        tag: "第二章 • 工程独立性",
        heading: "2. 投资者与工程师信赖我们的原因",
        paragraphs: [
          "传统房产门户往往夸大毛租金回报率；我们则坚持工程事实，透明披露真实物业费、集中供冷计费、户间隔音等级与景观遮挡风险。",
          "所有交易代理与资金托管均由阿联酋 RERA 持牌合作经纪机构合规执行。",
        ],
      },
    ],
    ctaLabel: "浏览迪拜建筑百科目录 →",
    ctaHref: "/buildings/",
  },
  de: {
    breadcrumbHome: "Startseite",
    breadcrumbCurrent: "Über uns",
    badgePrimary: "Institutionelles Archiv",
    badgeSecondary: "GEGR. 2006 • Digitaler Architekturalmanach",
    title: "Über das historische Architekturarchiv Dubai Architecture",
    subtitle: "Kontinuierliche Dokumentation von Dubais Wolkenkratzern seit 2006: unabhängige Bauwerksprüfung, DLD-Transaktionsabgleich und fundierte Immobilien-Analysen.",
    sections: [
      {
        tag: "Kapitel 01 • Archivgeschichte",
        heading: "1. Chronik der Skyline Dubais seit 2006",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info) wurde 2006 als offenes digitales Archiv gegründet, als Dubai zur Welthauptstadt des Hochhausbaus aufstieg. Schon beim Bau der Fundamente des Burj Khalifa dokumentierten wir Höhen, Windkanaltests und Meilensteine entlang der Sheikh Zayed Road und in Dubai Marina.",
          "Über nahezu zwei Jahrzehnte haben wir die Entwicklung von Einzelhochhäusern hin zu nachhaltigen Stadtquartieren, One Za'abeel und dem Museum of the Future begleitet.",
        ],
        bullets: [
          "Zitiert in internationalen Fachpublikationen, darunter Springer Nature.",
          "Unabhängige Technikpässe zu Tiefgründungen, Winddämpfung, Verglasung und Aufzugstechnik.",
          "Abgeglichen mit offiziellen Registern des Dubai Land Department (DLD), Mollak und RERA.",
        ],
      },
      {
        tag: "Kapitel 02 • Unabhängige Prüfung",
        heading: "2. Warum Investoren und Ingenieure unseren Audits vertrauen",
        paragraphs: [
          "Während Werbeportale oft überhöhte Bruttorenditen nennen, legen wir reale Nebenkosten, Kältetarife, Schallschutzwerte und Sichtachsen-Risiken offen.",
          "Maklerleistungen und Treuhandabwicklungen erfolgen ausschließlich über RERA-lizenzierte Partneragenturen in den VAE.",
        ],
      },
    ],
    ctaLabel: "Zum Hochhaus-Katalog →",
    ctaHref: "/buildings/",
  },
  fr: {
    breadcrumbHome: "Accueil",
    breadcrumbCurrent: "À propos",
    badgePrimary: "Patrimoine Institutionnel",
    badgeSecondary: "FONDÉ EN 2006 • Almanach Architectural Numérique",
    title: "À propos des archives historiques Dubai Architecture",
    subtitle: "Documentation continue des gratte-ciel de Dubaï depuis 2006 : audits d'ingénierie rigoureux, vérification des transactions DLD et analyse immobilière indépendante.",
    sections: [
      {
        tag: "Chapitre 01 • Héritage des archives",
        heading: "1. Chronique de l'évolution de Dubaï depuis 2006",
        paragraphs: [
          "Fondé en 2006, Dubai Architecture (dubai-architecture.info) a vu le jour comme chronique numérique ouverte au moment où Dubaï devenait la capitale mondiale des tours géantes. Dès les premières fondations de Burj Khalifa, nos archives documentaient déjà Sheikh Zayed Road et Dubai Marina.",
          "En près de deux décennies, nous avons suivi la transformation architecturale de Dubaï jusqu'aux prouesses de One Za'abeel et du Museum of the Future.",
        ],
        bullets: [
          "Source citée dans des publications académiques internationales, notamment Springer Nature.",
          "Passeports techniques indépendants couvrant fondations, amortissement du vent, vitrages et ascenseurs.",
          "Données recoupées avec les registres officiels du DLD, de Mollak et de la RERA.",
        ],
      },
      {
        tag: "Chapitre 02 • Indépendance technique",
        heading: "2. Pourquoi investisseurs et ingénieurs nous font confiance",
        paragraphs: [
          "À l'opposé des portails promotionnels affichant des rendements bruts gonflés, nous publions les charges réelles, les tarifs de climatisation, l'isolation acoustique et les risques d'obstruction visuelle.",
          "Les transactions et paiements sur compte séquestre sont exécutés exclusivement par des agences partenaires titulaires d'une licence RERA.",
        ],
      },
    ],
    ctaLabel: "Explorer le catalogue architectural →",
    ctaHref: "/buildings/",
  },
  it: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Chi siamo",
    badgePrimary: "Patrimonio Istituzionale",
    badgeSecondary: "FONDATO NEL 2006 • Almanacco Architettonico Digitale",
    title: "Informazioni sull'archivio storico Dubai Architecture",
    subtitle: "Documentazione continua dei grattacieli di Dubai dal 2006: audit ingegneristici rigorosi, verifica delle transazioni DLD e analisi immobiliare indipendente.",
    sections: [
      {
        tag: "Capitolo 01 • Storia dell'archivio",
        heading: "1. Cronaca dello skyline di Dubai dal 2006",
        paragraphs: [
          "Fondato nel 2006, Dubai Architecture (dubai-architecture.info) è nato come archivio digitale aperto mentre Dubai diventava la capitale mondiale dell'ingegneria verticale. Già durante le fondamenta del Burj Khalifa documentavamo altezze e innovazioni lungo Sheikh Zayed Road e Dubai Marina.",
          "In quasi vent'anni abbiamo seguito l'evoluzione di Dubai fino a icone come One Za'abeel e il Museum of the Future.",
        ],
        bullets: [
          "Citato in pubblicazioni accademiche internazionali tra cui Springer Nature.",
          "Passaporti tecnici indipendenti su fondazioni profonde, smorzamento del vento, vetrate e ascensori.",
          "Dati verificati con i registri ufficiali del Dubai Land Department (DLD), Mollak e RERA.",
        ],
      },
      {
        tag: "Capitolo 02 • Indipendenza tecnica",
        heading: "2. Perché investitori e ingegneri scelgono i nostri audit",
        paragraphs: [
          "A differenza dei portali promozionali che pubblicano rendimenti lordi gonfiati, pubblichiamo spese condominiali reali, costi di climatizzazione, isolamento acustico e rischi di ostruzione della vista.",
          "Le operazioni di compravendita e i conti vincolati sono gestiti esclusivamente da agenzie partner autorizzate RERA.",
        ],
      },
    ],
    ctaLabel: "Esplora il catalogo architettonico →",
    ctaHref: "/buildings/",
  },
  tr: {
    breadcrumbHome: "Ana Sayfa",
    breadcrumbCurrent: "Hakkımızda",
    badgePrimary: "Kurumsal Mimari Arşiv",
    badgeSecondary: "KURULUŞ 2006 • Dijital Mimari Almanak",
    title: "Dubai Architecture Tarihsel Mimari Arşivi Hakkında",
    subtitle: "2006'dan bu yana Dubai gökdelenlerinin kesintisiz belgelenmesi: bağımsız mühendislik denetimi, DLD işlem doğrulaması ve objektif gayrimenkul analizi.",
    sections: [
      {
        tag: "Bölüm 01 • Arşiv Mirası",
        heading: "1. 2006'dan Günümüze Dubai Silüetinin Evrimi",
        paragraphs: [
          "2006 yılında kurulan Dubai Architecture (dubai-architecture.info), Dubai'nin yüksek yapı mühendisliğinin küresel başkentine dönüştüğü yıllarda açık bir dijital arşiv olarak doğdu. Burj Khalifa'nın ilk temel kazıkları çakılırken Sheikh Zayed Yolu ve Dubai Marina projelerini belgeliyorduk.",
          "Yaklaşık yirmi yıldır tekil kulelerden bütüncül yaşam alanlarına, One Za'abeel'e ve Gelecek Müzesi'ne uzanan dönüşümü kayıt altına alıyoruz.",
        ],
        bullets: [
          "Springer Nature dahil uluslararası akademik yayınlarda referans gösterilen birincil kaynak.",
          "Derin temeller, rüzgar sönümleme, cephe camı ve asansör sistemlerini kapsayan bağımsız teknik pasaportlar.",
          "Resmi Dubai Tapu Dairesi (DLD), Mollak ve RERA endeksleriyle çapraz doğrulama.",
        ],
      },
      {
        tag: "Bölüm 02 • Mühendislik Bağımsızlığı",
        heading: "2. Yatırımcılar ve Mühendisler Neden Bize Güveniyor?",
        paragraphs: [
          "Standart ilan portalları abartılı brüt getiriler sunarken biz gerçek aidatları, soğutma maliyetlerini, ses yalıtımını ve manzara kapanma risklerini şeffafça yayınlıyoruz.",
          "Tüm aracılık ve emanet (escrow) işlemleri yalnızca BAE'de RERA lisanslı yetkili ortak brokerlar aracılığıyla yürütülür.",
        ],
      },
    ],
    ctaLabel: "Mimari Kataloğu İncele →",
    ctaHref: "/buildings/",
  },
  hi: {
    breadcrumbHome: "होम",
    breadcrumbCurrent: "हमारे बारे में",
    badgePrimary: "संस्थागत विरासत",
    badgeSecondary: "स्थापना 2006 • डिजिटल वास्तुशिल्प संग्रह",
    title: "Dubai Architecture ऐतिहासिक वास्तुशिल्प संग्रह के बारे में",
    subtitle: "2006 से दुबई की गगनचुंबी इमारतों का निरंतर दस्तावेज़ीकरण: कठोर इंजीनियरिंग ऑडिट, DLD लेनदेन सत्यापन और स्वतंत्र रियल एस्टेट विश्लेषण।",
    sections: [
      {
        tag: "अध्याय 01 • संग्रह की विरासत",
        heading: "1. 2006 से दुबई की स्काईलाइन का दस्तावेज़ीकरण",
        paragraphs: [
          "2006 में स्थापित, Dubai Architecture (dubai-architecture.info) की शुरुआत एक खुले डिजिटल संग्रह के रूप में हुई जब दुबई ऊंची इमारतों की वैश्विक राजधानी बन रहा था। बुर्ज खलीफा की नींव के समय से ही हमारा संग्रह शेख जायद रोड और दुबई मरीना की इंजीनियरिंग उपलब्धियों को दर्ज कर रहा है।",
          "लगभग दो दशकों में हमने वन ज़ाबील और म्यूजियम ऑफ द फ्यूचर जैसी आधुनिक उपलब्धियों तक दुबई के वास्तुशिल्प विकास को सहेजा है।",
        ],
        bullets: [
          "Springer Nature सहित अंतर्राष्ट्रीय अकादमिक प्रकाशनों में उद्धृत विश्वसनीय स्रोत।",
          "गहरी नींव, वायु प्रतिरोध, फसाड ग्लेज़िंग और लिफ्ट सिस्टम के स्वतंत्र तकनीकी पासपोर्ट।",
          "दुबई भूमि विभाग (DLD), मोल्लाक और RERA के आधिकारिक सूचकांकों से सत्यापित डेटा।",
        ],
      },
      {
        tag: "अध्याय 02 • इंजीनियरिंग स्वतंत्रता",
        heading: "2. निवेशक और इंजीनियर हमारे ऑडिट पर क्यों भरोसा करते हैं",
        paragraphs: [
          "सामान्य पोर्टल बढ़े-चढ़े सकल रिटर्न दिखाते हैं, जबकि हम वास्तविक सेवा शुल्क, कूलिंग खर्च, ध्वनि इन्सुलेशन और दृश्य सुरक्षा का निष्पक्ष ऑडिट प्रकाशित करते हैं।",
          "सभी ब्रोकरेज और एस्क्रो लेनदेन केवल यूएई की RERA लाइसेंस प्राप्त साझेदार एजेंसियों के माध्यम से पूरे किए जाते हैं।",
        ],
      },
    ],
    ctaLabel: "वास्तुशिल्प कैटलॉग देखें →",
    ctaHref: "/buildings/",
  },
  ur: {
    breadcrumbHome: "ہوم",
    breadcrumbCurrent: "ہمارے بارے میں",
    badgePrimary: "ادارہ جاتی ورثہ",
    badgeSecondary: "قیام 2006 • ڈیجیٹل تعمیراتی آرکائیو",
    title: "دبئی آرکیٹیکچر تاریخی آرکائیو کے بارے میں",
    subtitle: "2006 سے دبئی کی فلک بوس عمارتوں کی مسلسل دستاویزات: مستند انجینئرنگ آڈٹ، ڈی ایل ڈی ٹرانزیکشنز کی تصدیق اور غیر جانبدارانہ رئیل اسٹیٹ تجزیہ۔",
    sections: [
      {
        tag: "باب 01 • آرکائیو کا ورثہ",
        heading: "1. 2006 سے دبئی کے افق کے ارتقاء کی تاریخ",
        paragraphs: [
          "2006 میں قائم ہونے والا Dubai Architecture (dubai-architecture.info) ایک کھلے ڈیجیٹل آرکائیو کے طور پر شروع ہوا جب دبئی بلند عمارتوں کا عالمی مرکز بن رہا تھا۔ برج خلیفہ کی بنیادوں کے وقت سے ہی ہمارا آرکائیو شیخ زاید روڈ اور دبئی مرینا کے منصوبوں کو محفوظ کر رہا ہے۔",
          "تقریباً دو دہائیوں کے دوران ہم نے ون زعبيل اور میوزیم آف دی فیوچر جیسے جدید شاہکاروں تک دبئی کی تعمیراتی ترقی کو ریکارڈ کیا ہے۔",
        ],
        bullets: [
          "Springer Nature سمیت بین الاقوامی تحقیقی جرائد میں حوالہ دیا جانے والا مستند ماخذ۔",
          "گہری بنیادوں، ہوا کے دباؤ، شیشے کی کارکردگی اور لفٹ سسٹمز پر مبنی آزاد تکنیکی پاسپورٹس۔",
          "دبئی لینڈ ڈیپارٹمنٹ (DLD)، مولک اور RERA کے سرکاری ریکارڈ سے مسلسل تصدیق۔",
        ],
      },
      {
        tag: "باب 02 • انجینئرنگ کی خودمختاری",
        heading: "2. سرمایہ کار اور انجینئرز ہمارے آڈٹ پر اعتماد کیوں کرتے ہیں",
        paragraphs: [
          "عام اشتہاری پورٹلز کے برعکس ہم حقیقی سروس چارجز، کولنگ اخراجات، صوتی عزل اور منظر کے تحفظ کا غیر جانبدارانہ تجزیہ شائع کرتے ہیں۔",
          "تمام بروکریج اور ایسکرو معاملات صرف متحدہ عرب امارات کی RERA لائسنس یافتہ شراکت دار ایجنسیوں کے ذریعے انجام دیے جاتے ہیں۔",
        ],
      },
    ],
    ctaLabel: "تعمیراتی کیٹلاگ دیکھیں ←",
    ctaHref: "/buildings/",
  },
};

export const AFFILIATE_DISCLOSURE_I18N: Record<LanguageCode, StaticPageContent> = {
  en: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Affiliate Disclosure",
    badgePrimary: "Regulatory Compliance",
    badgeSecondary: "Dubai Law No. 85 of 2006 (Real Estate Brokers)",
    title: "Official Affiliate Disclosure & RERA Accreditation",
    subtitle: "In strict compliance with Dubai Real Estate Regulatory Agency (RERA), Dubai Land Department (DLD), and UAE federal regulations.",
    sections: [
      {
        tag: "Article 01 • Institutional Status",
        heading: "1. Independent Architectural Directory & Research Portal",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info) is an independent architectural archive and analytical research portal established in 2006. We are not a property developer and we never hold client funds.",
          "All architectural audits, floor plans, and engineering specifications are published strictly for research and informational purposes.",
        ],
      },
      {
        tag: "Article 02 • Licensed RERA Brokerage Routing",
        heading: "2. Accredited RERA Brokers & Zero Buyer Markup",
        paragraphs: [
          "When you submit an inquiry or request a developer dossier, your request is routed to accredited UAE real estate brokerages operating under valid RERA and DLD licenses.",
          "Referral partnerships do not add any markup to official developer prices: buyers pay 0% extra commission on primary developer allocations, and all funds are transferred directly into DLD-regulated escrow accounts.",
        ],
        callout: "Editorial Independence Guarantee: Commercial brokerage partnerships never influence building ratings, structural audits, or operational flaw disclosures.",
      },
    ],
    ctaLabel: "Review Editorial Policy →",
    ctaHref: "/editorial-policy/",
  },
  ru: {
    breadcrumbHome: "Главная",
    breadcrumbCurrent: "Раскрытие партнерства",
    badgePrimary: "Правовое регулирование",
    badgeSecondary: "Закон Дубая №85 от 2006 года (О брокерах недвижимости)",
    title: "Официальное раскрытие партнерства и аккредитация RERA",
    subtitle: "В строгом соответствии с требованиями Регулирующего агентства недвижимости Дубая (RERA), Земельного департамента (DLD) и законодательства ОАЭ.",
    sections: [
      {
        tag: "Статья 01 • Институциональный статус",
        heading: "1. Независимый архитектурный каталог и исследовательский ресурс",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info) является независимым архитектурным каталогом и аналитической платформой, основанной в 2006 году. Мы не являемся застройщиком и не принимаем средства клиентов.",
          "Все архитектурные аудиты, планировки и инженерные характеристики публикуются исключительно в исследовательских и информационных целях.",
        ],
      },
      {
        tag: "Статья 02 • Лицензированные брокеры RERA",
        heading: "2. Аккредитованные брокеры и 0% наценки для покупателя",
        paragraphs: [
          "При отправке заявки или запроса досье ваше обращение передается аккредитованным агентствам недвижимости ОАЭ с действующими лицензиями RERA и DLD.",
          "Партнерское вознаграждение не увеличивает стоимость объекта для покупателя: цены застройщиков официальные (0% наценки), а платежи зачисляются напрямую на регулируемые эскроу-счета DLD.",
        ],
        callout: "Гарантия редакционной независимости: коммерческие партнерства никогда не влияют на рейтинги зданий, инженерные выводы и раскрытие эксплуатационных недостатков.",
      },
    ],
    ctaLabel: "Изучить редакционную политику →",
    ctaHref: "/editorial-policy/",
  },
  ar: {
    breadcrumbHome: "الرئيسية",
    breadcrumbCurrent: "الإفصاح عن الشراكة",
    badgePrimary: "الامتثال القانوني",
    badgeSecondary: "قانون دبي رقم 85 لسنة 2006 (الوسطاء العقاريون)",
    title: "الإفصاح الرسمي عن الشراكة واعتماد مؤسسة RERA",
    subtitle: "وفقاً لأنظمة مؤسسة التنظيم العقاري بدبي (RERA) ودائرة الأراضي والأملاك (DLD) والتشريعات الاتحادية في دولة الإمارات.",
    sections: [
      {
        tag: "المادة 01 • الصفة المؤسسية",
        heading: "1. دليل معماري مستقل ومنصة أبحاث وتحليلات",
        paragraphs: [
          "تعمل منصة Dubai Architecture (dubai-architecture.info) كأرشيف معماري مستقل ومنصة أبحاث تأسست عام 2006. نحن لسنا مطوراً عقارياً ولا نحتفظ بأموال العملاء.",
          "تُنشر جميع التدقيقات المعمارية والمخططات والمواصفات الهندسية لأغراض بحثية ومعلوماتية بحتة.",
        ],
      },
      {
        tag: "المادة 02 • الوسطاء المرخصون من RERA",
        heading: "2. توجيه الطلبات إلى وسطاء مرخصين بدون أي رسوم إضافية",
        paragraphs: [
          "عند إرسال استفسار أو طلب ملف مشروع، يتم توجيه طلبك إلى شركات وساطة عقارية معتمدة في الإمارات تحمل تراخيص سارية من RERA وDLD.",
          "لا تفرض شراكات الإحالة أي زيادة على الأسعار الرسمية للمطورين (0% عمولة إضافية على المشتري)، وتُودع كافة الدفعات مباشرة في حسابات الضمان الخاضعة لرقابة DLD.",
        ],
        callout: "ضمان الاستقلالية التحريرية: لا تؤثر أي شراكة تجارية على تقييمات الأبراج أو التدقيق الهندسي أو كشف العيوب التشغيلية.",
      },
    ],
    ctaLabel: "الاطلاع على السياسة التحريرية ←",
    ctaHref: "/editorial-policy/",
  },
  zh: {
    breadcrumbHome: "首页",
    breadcrumbCurrent: "合作披露",
    badgePrimary: "法规合规声明",
    badgeSecondary: "迪拜 2006 年第 85 号不动产经纪法",
    title: "官方合作伙伴披露与 RERA 资质声明",
    subtitle: "严格遵循迪拜房地产监管局（RERA）、迪拜土地局（DLD）及阿联酋联邦法规要求。",
    sections: [
      {
        tag: "第一条 • 机构定位",
        heading: "1. 独立建筑档案与研究分析平台",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info) 是创立于 2006 年的独立建筑百科与工程研究平台。本平台并非开发商，也不经手或托管任何客户资金。",
          "所有建筑审计、户型图与工程参数均仅用于研究与信息参考。",
        ],
      },
      {
        tag: "第二条 • RERA 持牌经纪对接",
        heading: "2. 官方持牌机构执行与买方零加价",
        paragraphs: [
          "当您提交咨询或索取楼盘档案时，您的需求将对接至持有有效 RERA 与 DLD 牌照的阿联酋合作经纪机构。",
          "推荐合作不会向买家增加任何额外费用：一手新房按开发商官方价格执行（0% 买方加价），所有购房款均直接汇入 DLD 监管的官方信托账户。",
        ],
        callout: "编辑独立性承诺：任何商业合作均不会影响建筑评分、工程审计结论或运营缺点的客观披露。",
      },
    ],
    ctaLabel: "查看编辑政策 →",
    ctaHref: "/editorial-policy/",
  },
  de: {
    breadcrumbHome: "Startseite",
    breadcrumbCurrent: "Partner-Offenlegung",
    badgePrimary: "Rechtskonformität",
    badgeSecondary: "Dubai Gesetz Nr. 85 von 2006 (Immobilienmakler)",
    title: "Offizielle Partner-Offenlegung & RERA-Akkreditierung",
    subtitle: "In strikter Übereinstimmung mit der Dubai Real Estate Regulatory Agency (RERA), dem Dubai Land Department (DLD) und den Gesetzen der VAE.",
    sections: [
      {
        tag: "Artikel 01 • Institutioneller Status",
        heading: "1. Unabhängiges Architekturverzeichnis & Forschungsportal",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info) ist ein 2006 gegründetes unabhängiges Architekturarchiv und Analyseportal. Wir sind kein Bauträger und verwalten keine Kundengelder.",
          "Alle Architektur-Audits, Grundrisse und technischen Daten dienen ausschließlich Informations- und Forschungszwecken.",
        ],
      },
      {
        tag: "Artikel 02 • RERA-lizenzierte Maklerpartner",
        heading: "2. Akkreditierte Makler & 0% Preisaufschlag für Käufer",
        paragraphs: [
          "Ihre Anfragen werden an akkreditierte Maklerunternehmen in den VAE mit gültiger RERA- und DLD-Lizenz weitergeleitet.",
          "Vermittlungspartnerschaften führen zu keinem Preisaufschlag auf offizielle Bauträgerpreise; alle Zahlungen erfolgen direkt auf DLD-regulierte Treuhandkonten.",
        ],
        callout: "Redaktionelle Unabhängigkeit: Kommerzielle Partnerschaften beeinflussen niemals Gebäudebewertungen oder die Offenlegung technischer Mängel.",
      },
    ],
    ctaLabel: "Zur Redaktionsrichtlinie →",
    ctaHref: "/editorial-policy/",
  },
  fr: {
    breadcrumbHome: "Accueil",
    breadcrumbCurrent: "Divulgation des partenariats",
    badgePrimary: "Conformité réglementaire",
    badgeSecondary: "Loi de Dubaï n° 85 de 2006 (Courtiers immobiliers)",
    title: "Divulgation officielle des partenariats et accréditation RERA",
    subtitle: "En stricte conformité avec la RERA, le Dubai Land Department (DLD) et la réglementation des Émirats arabes unis.",
    sections: [
      {
        tag: "Article 01 • Statut institutionnel",
        heading: "1. Répertoire architectural indépendant et portail de recherche",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info) est une archive architecturale et une plateforme d'analyse indépendante fondée en 2006. Nous ne sommes pas promoteur et ne détenons aucun fonds client.",
          "Tous les audits, plans et fiches techniques sont publiés exclusivement à des fins d'information et de recherche.",
        ],
      },
      {
        tag: "Article 02 • Courtiers agréés RERA",
        heading: "2. Réseau agréé RERA et 0% de majoration pour l'acheteur",
        paragraphs: [
          "Les demandes de dossiers ou de renseignements sont transmises à des agences de courtage agréées aux Émirats titulaires de licences RERA et DLD en règle.",
          "Les partenariats n'entraînent aucun surcoût sur les tarifs officiels des promoteurs ; les paiements sont versés directement sur les comptes séquestres supervisés par le DLD.",
        ],
        callout: "Garantie d'indépendance éditoriale : aucun partenariat commercial n'influence nos notes techniques ni la publication des défauts d'exploitation.",
      },
    ],
    ctaLabel: "Consulter la politique éditoriale →",
    ctaHref: "/editorial-policy/",
  },
  it: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Informativa sulle affiliazioni",
    badgePrimary: "Conformità normativa",
    badgeSecondary: "Legge di Dubai n. 85 del 2006 (Agenti immobiliari)",
    title: "Informativa ufficiale sulle partnership e accreditamento RERA",
    subtitle: "In piena conformità con la RERA, il Dubai Land Department (DLD) e le normative federali degli Emirati Arabi Uniti.",
    sections: [
      {
        tag: "Articolo 01 • Status istituzionale",
        heading: "1. Archivio architettonico indipendente e portale di ricerca",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info) è un archivio architettonico e portale di analisi indipendente fondato nel 2006. Non siamo uno sviluppatore immobiliare e non deteniamo fondi dei clienti.",
          "Tutti gli audit, le planimetrie e le specifiche tecniche sono pubblicati esclusivamente a scopo informativo e di ricerca.",
        ],
      },
      {
        tag: "Articolo 02 • Broker autorizzati RERA",
        heading: "2. Partner accreditati RERA e 0% di sovrapprezzo",
        paragraphs: [
          "Le richieste di dossier o consulenza vengono indirizzate ad agenzie immobiliari accreditate negli EAU munite di regolare licenza RERA e DLD.",
          "Le partnership non comportano alcun ricarico sui prezzi ufficiali dei costruttori e tutti i pagamenti confluiscono direttamente nei conti vincolati (escrow) vigilati dal DLD.",
        ],
        callout: "Garanzia di indipendenza editoriale: le collaborazioni commerciali non influenzano mai le valutazioni tecniche o la segnalazione dei difetti operativi.",
      },
    ],
    ctaLabel: "Leggi la politica editoriale →",
    ctaHref: "/editorial-policy/",
  },
  tr: {
    breadcrumbHome: "Ana Sayfa",
    breadcrumbCurrent: "Ortaklık Bildirimi",
    badgePrimary: "Yasal Uyumluluk",
    badgeSecondary: "2006 Tarihli 85 Sayılı Dubai Emlak Brokerları Kanunu",
    title: "Resmi İş Ortaklığı Bildirimi ve RERA Akreditasyonu",
    subtitle: "Dubai Gayrimenkul Düzenleme Kurumu (RERA), Dubai Tapu Dairesi (DLD) ve BAE mevzuatına tam uyum çerçevesinde.",
    sections: [
      {
        tag: "Madde 01 • Kurumsal Statü",
        heading: "1. Bağımsız Mimari Katalog ve Araştırma Platformu",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info), 2006 yılında kurulmuş bağımsız bir mimari arşiv ve analiz platformudur. İnşaat geliştiricisi değiliz ve müşteri fonu tutmayız.",
          "Tüm mimari denetimler, kat planları ve teknik özellikler yalnızca araştırma ve bilgilendirme amaçlı yayınlanır.",
        ],
      },
      {
        tag: "Madde 02 • RERA Lisanslı Broker Ağı",
        heading: "2. Lisanslı Brokerlar ve Alıcıya %0 Ek Maliyet",
        paragraphs: [
          "Gönderdiğiniz talepler, BAE'de geçerli RERA ve DLD lisanslarına sahip akredite emlak ortaklarına yönlendirilir.",
          "İş ortaklıkları resmi geliştirici fiyatlarına hiçbir ek maliyet getirmez; tüm ödemeler doğrudan DLD denetimindeki emanet (escrow) hesaplarına yapılır.",
        ],
        callout: "Editoryal Bağımsızlık Garantisi: Ticari iş birlikleri hiçbir zaman bina puanlarını veya teknik kusurların şeffaf şekilde paylaşılmasını etkilemez.",
      },
    ],
    ctaLabel: "Editoryal Politikayı İncele →",
    ctaHref: "/editorial-policy/",
  },
  hi: {
    breadcrumbHome: "होम",
    breadcrumbCurrent: "साझेदारी प्रकटीकरण",
    badgePrimary: "विनियामक अनुपालन",
    badgeSecondary: "दुबई कानून संख्या 85 (2006) — रियल एस्टेट ब्रोकर",
    title: "आधिकारिक साझेदारी प्रकटीकरण और RERA मान्यता",
    subtitle: "दुबई रियल एस्टेट रेगुलेटरी एजेंसी (RERA), दुबई भूमि विभाग (DLD) और यूएई कानूनों के पूर्ण अनुपालन में।",
    sections: [
      {
        tag: "अनुच्छेद 01 • संस्थागत स्थिति",
        heading: "1. स्वतंत्र वास्तुशिल्प निर्देशिका और अनुसंधान पोर्टल",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info) 2006 में स्थापित एक स्वतंत्र वास्तुशिल्प संग्रह और अनुसंधान मंच है। हम संपत्ति डेवलपर नहीं हैं और न ही ग्राहकों की धनराशि रखते हैं।",
          "सभी वास्तुशिल्प ऑडिट, फ्लोर प्लान और इंजीनियरिंग विवरण केवल अनुसंधान और जानकारी के उद्देश्य से प्रकाशित किए जाते हैं।",
        ],
      },
      {
        tag: "अनुच्छेद 02 • RERA लाइसेंस प्राप्त ब्रोकर",
        heading: "2. मान्यता प्राप्त ब्रोकर और खरीदार के लिए 0% अतिरिक्त शुल्क",
        paragraphs: [
          "आपकी पूछताछ या डोजियर अनुरोध यूएई की वैध RERA और DLD लाइसेंस प्राप्त साझेदार एजेंसियों को भेजे जाते हैं।",
          "साझेदारी से डेवलपर की आधिकारिक कीमतों में कोई अतिरिक्त शुल्क नहीं जुड़ता और सभी भुगतान सीधे DLD द्वारा विनियमित एस्क्रो खातों में जाते हैं।",
        ],
        callout: "संपादकीय स्वतंत्रता की गारंटी: व्यावसायिक साझेदारियां कभी भी इमारत की रेटिंग या तकनीकी कमियों के निष्पक्ष खुलासे को प्रभावित नहीं करतीं।",
      },
    ],
    ctaLabel: "संपादकीय नीति देखें →",
    ctaHref: "/editorial-policy/",
  },
  ur: {
    breadcrumbHome: "ہوم",
    breadcrumbCurrent: "شراکت داری کا اعلان",
    badgePrimary: "قانونی تعمیل",
    badgeSecondary: "دبئی قانون نمبر 85 مجریہ 2006 (رئیل اسٹیٹ بروکرز)",
    title: "شراکت داری کا باضابطہ اعلان اور RERA منظوری",
    subtitle: "دبئی رئیل اسٹیٹ ریگولیٹری ایجنسی (RERA)، دبئی لینڈ ڈیپارٹمنٹ (DLD) اور متحدہ عرب امارات کے قوانین کے عین مطابق۔",
    sections: [
      {
        tag: "دفعہ 01 • ادارہ جاتی حیثیت",
        heading: "1. آزاد تعمیراتی ڈائریکٹری اور تحقیقی پلیٹ فارم",
        paragraphs: [
          "Dubai Architecture (dubai-architecture.info) 2006 میں قائم ہونے والا ایک آزاد تعمیراتی آرکائیو اور تحقیقی پورٹل ہے۔ ہم پراپرٹی ڈویلپر نہیں ہیں اور نہ ہی کلائنٹس کی رقوم رکھتے ہیں۔",
          "تمام تعمیراتی آڈٹ، فلور پلانز اور انجینئرنگ تفصیلات صرف تحقیق اور معلومات کے لیے شائع کی جاتی ہیں۔",
        ],
      },
      {
        tag: "دفعہ 02 • RERA لائسنس یافتہ بروکرز",
        heading: "2. منظور شدہ بروکرز اور خریدار کے لیے 0% اضافی فیس",
        paragraphs: [
          "آپ کی درخواستیں متحدہ عرب امارات کی مستند RERA اور DLD لائسنس یافتہ بروکریج ایجنسیوں کو بھیجی جاتی ہیں۔",
          "شراکت داری سے ڈویلپر کی سرکاری قیمتوں میں کوئی اضافہ نہیں ہوتا اور تمام ادائیگیاں براہ راست DLD کے زیر نگرانی ایسکرو اکاؤنٹس میں منتقل ہوتی ہیں۔",
        ],
        callout: "ادارتی خودمختاری کی ضمانت: تجارتی شراکت داریاں کبھی بھی عمارتوں کی درجہ بندی یا تکنیکی خامیوں کے غیر جانبدارانہ انکشاف پر اثر انداز نہیں ہوتیں۔",
      },
    ],
    ctaLabel: "ادارتی پالیسی پڑھیں ←",
    ctaHref: "/editorial-policy/",
  },
};

export const EDITORIAL_POLICY_I18N: Record<LanguageCode, StaticPageContent> = {
  en: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Editorial Policy",
    badgePrimary: "E-E-A-T Standards",
    badgeSecondary: "Independent Audit • No Paid Advertorials",
    title: "Editorial Policy & Technical Verification Standards",
    subtitle: "How Dubai Architecture maintains strict editorial independence from developers and real estate marketing interests.",
    sections: [
      {
        tag: "Standard 01 • Impartiality",
        heading: "1. Strict Separation Between Editorial Audits & Commercial Inquiries",
        paragraphs: [
          "No developer can purchase a building rating, remove resident-verified observations, or alter our Independent Technical Audit.",
          "Every tower dossier is compiled using structural and operational criteria. If a building suffers from peak-hour elevator congestion, weak acoustic isolation, or high district cooling charges, those facts are disclosed transparently.",
        ],
        callout: "Core Principle: Facade aesthetics never excuse engineering or operational shortcomings. Honest architectural criticism serves the resident and investor.",
      },
      {
        tag: "Standard 02 • Fact-Checking Hierarchy",
        heading: "2. Primary Data Verification Protocols",
        paragraphs: [
          "All heights, floor counts, structural systems, service charges, and sales records are cross-checked against CTBUH records, Dubai Land Department (DLD) open registries, Mollak service charge filings, and municipal engineering filings.",
        ],
      },
    ],
    ctaLabel: "Read Calculation Methodology →",
    ctaHref: "/methodology/",
  },
  ru: {
    breadcrumbHome: "Главная",
    breadcrumbCurrent: "Редакционная политика",
    badgePrimary: "Стандарты E-E-A-T",
    badgeSecondary: "Независимый аудит • Без платных рекламных статей",
    title: "Редакционная политика и стандарты технической верификации",
    subtitle: "Как Dubai Architecture сохраняет полную независимость архитектурной экспертизы от коммерческих интересов агентств недвижимости и девелоперов.",
    sections: [
      {
        tag: "Стандарт 01 • Беспристрастность",
        heading: "1. Полное разделение редакции и коммерческих запросов",
        paragraphs: [
          "Ни один девелопер не может купить рейтинг башни, удалить объективные замечания жильцов или повлиять на наш независимый технический аудит.",
          "Каждое досье башни составляется по инженерным и эксплуатационным критериям. Если в здании медленные лифты в час пик, слабая шумоизоляция или высокие счета за охлаждение, эти факты публикуются открыто.",
        ],
        callout: "Ключевой принцип: эстетическая красота фасада не оправдывает инженерные и эксплуатационные огрехи. Честная критика служит жильцу и инвестору.",
      },
      {
        tag: "Стандарт 02 • Протоколы проверки",
        heading: "2. Первичные источники данных и иерархия проверки фактов",
        paragraphs: [
          "Все высоты, этажность, конструктивные схемы, сервисные сборы и сделки сверяются с базами CTBUH, открытыми реестрами Земельного департамента Дубая (DLD), системой Mollak и муниципальной документацией.",
        ],
      },
    ],
    ctaLabel: "Изучить методологию расчетов →",
    ctaHref: "/methodology/",
  },
  ar: {
    breadcrumbHome: "الرئيسية",
    breadcrumbCurrent: "السياسة التحريرية",
    badgePrimary: "معايير E-E-A-T",
    badgeSecondary: "تدقيق مستقل • بدون مقالات ترويجية مدفوعة",
    title: "السياسة التحريرية ومعايير التحقق الهندسي",
    subtitle: "كيف تحافظ منصة Dubai Architecture على الاستقلالية التامة للخبرة المعمارية بعيداً عن المصالح التسويقية للمطورين والوكالات.",
    sections: [
      {
        tag: "المعيار 01 • الحياد التام",
        heading: "1. الفصل الكامل بين التحرير الهندسي والطلبات التجارية",
        paragraphs: [
          "لا يمكن لأي مطور عقاري شراء تقييم لبرج، أو حذف ملاحظات السكان الموثقة، أو التأثير على نتائج التدقيق الهندسي المستقل.",
          "يُعد كل ملف برج وفق معايير إنشائية وتشغيلية صارمة؛ فإذا كان المبنى يعاني من بطء المصاعد وقت الذروة أو ضعف العزل الصوتي أو ارتفاع رسوم التبريد، تُنشر هذه الحقائق بشفافية كاملة.",
        ],
        callout: "المبدأ الأساسي: جمال الواجهة المعمارية لا يبرر العيوب الهندسية أو التشغيلية، والنقد المعماري الصادق يخدم الساكن والمستثمر.",
      },
      {
        tag: "المعيار 02 • بروتوكولات التحقق",
        heading: "2. مصادر البيانات الأولية وتسلسل تدقيق الحقائق",
        paragraphs: [
          "تُراجع كافة الارتفاعات وعدد الطوابق والأنظمة الإنشائية ورسوم الخدمات والصفقات مقابل سجلات CTBUH ودائرة الأراضي والأملاك (DLD) ونظام ملاك والوثائق البلدية.",
        ],
      },
    ],
    ctaLabel: "استعراض منهجية الحساب والتحقق ←",
    ctaHref: "/methodology/",
  },
  zh: {
    breadcrumbHome: "首页",
    breadcrumbCurrent: "编辑政策",
    badgePrimary: "E-E-A-T 权威标准",
    badgeSecondary: "独立审计 • 拒绝付费软文",
    title: "编辑政策与工程技术核验标准",
    subtitle: "Dubai Architecture 如何在建筑工程评测中保持完全独立，不受开发商与中介机构商业利益影响。",
    sections: [
      {
        tag: "准则 01 • 客观公正",
        heading: "1. 编辑审计与商业咨询严格隔离",
        paragraphs: [
          "任何开发商均不可购买大厦评分、删除经核实的住户反馈或干预我们的独立技术审计结论。",
          "每份建筑档案均依据结构与运营指标编制：若项目存在高峰期候梯过久、隔音偏弱或供冷费高昂等问题，我们将如实披露。",
        ],
        callout: "核心原则：立面美学不能掩盖工程与运营短板，诚实的建筑评测始终服务于住户与投资者。",
      },
      {
        tag: "准则 02 • 核验层级",
        heading: "2. 一手数据源与事实核查流程",
        paragraphs: [
          "所有建筑高度、楼层、结构体系、物业费与成交记录均交叉核验自 CTBUH、迪拜土地局（DLD）公开底册、Mollak 系统及市政工程档案。",
        ],
      },
    ],
    ctaLabel: "查看测算方法学 →",
    ctaHref: "/methodology/",
  },
  de: {
    breadcrumbHome: "Startseite",
    breadcrumbCurrent: "Redaktionsrichtlinie",
    badgePrimary: "E-E-A-T-Standards",
    badgeSecondary: "Unabhängiges Audit • Keine bezahlten Werbeartikel",
    title: "Redaktionsrichtlinie & technische Prüfstandards",
    subtitle: "Wie Dubai Architecture volle Unabhängigkeit der Architekturprüfung gegenüber Bauträgern und Vermarktungsinteressen wahrt.",
    sections: [
      {
        tag: "Standard 01 • Unparteilichkeit",
        heading: "1. Strikte Trennung von Redaktion und Vertrieb",
        paragraphs: [
          "Kein Bauträger kann eine Gebäudebewertung kaufen, verifizierte Bewohnerhinweise entfernen oder unser unabhängiges technisches Audit beeinflussen.",
          "Jedes Dossier basiert auf ingenieurtechnischen Kriterien: Aufzugswartezeiten, Schallschutzschwächen oder hohe Fernkältekosten werden offen benannt.",
        ],
        callout: "Grundprinzip: Fassadenästhetik entschuldigt keine technischen oder betrieblichen Mängel. Ehrliche Architekturkritik dient Bewohnern und Investoren.",
      },
      {
        tag: "Standard 02 • Faktenprüfung",
        heading: "2. Primärdatenquellen und Prüfprotokolle",
        paragraphs: [
          "Alle Höhen, Etagenzahlen, Tragwerke, Nebenkosten und Transaktionen werden mit CTBUH, den offenen DLD-Registern, Mollak und kommunalen Unterlagen abgeglichen.",
        ],
      },
    ],
    ctaLabel: "Zur Berechnungsmethodik →",
    ctaHref: "/methodology/",
  },
  fr: {
    breadcrumbHome: "Accueil",
    breadcrumbCurrent: "Politique éditoriale",
    badgePrimary: "Normes E-E-A-T",
    badgeSecondary: "Audit indépendant • Aucun publireportage payant",
    title: "Politique éditoriale et normes de vérification technique",
    subtitle: "Comment Dubai Architecture garantit l'indépendance totale de ses expertises face aux intérêts commerciaux des promoteurs et agences.",
    sections: [
      {
        tag: "Norme 01 • Impartialité",
        heading: "1. Séparation stricte entre rédaction et demandes commerciales",
        paragraphs: [
          "Aucun promoteur ne peut acheter une note, supprimer un retour vérifié de résidents ou modifier notre audit technique indépendant.",
          "Chaque fiche est établie selon des critères d'ingénierie et d'exploitation : attente d'ascenseurs, isolation phonique ou frais de climatisation élevés sont exposés sans filtre.",
        ],
        callout: "Principe clé : l'esthétique d'une façade n'excuse jamais les défauts techniques ou opérationnels.",
      },
      {
        tag: "Norme 02 • Vérification des faits",
        heading: "2. Sources primaires et protocoles de contrôle",
        paragraphs: [
          "Toutes les hauteurs, structures, charges de copropriété et ventes sont recoupées avec le CTBUH, les registres ouverts du DLD, Mollak et les archives municipales.",
        ],
      },
    ],
    ctaLabel: "Lire la méthodologie de calcul →",
    ctaHref: "/methodology/",
  },
  it: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Politica editoriale",
    badgePrimary: "Standard E-E-A-T",
    badgeSecondary: "Audit indipendente • Nessun articolo sponsorizzato",
    title: "Politica editoriale e standard di verifica tecnica",
    subtitle: "Come Dubai Architecture tutela la piena indipendenza delle proprie analisi architettoniche rispetto agli interessi commerciali di costruttori e agenzie.",
    sections: [
      {
        tag: "Standard 01 • Imparzialità",
        heading: "1. Netta separazione tra redazione e richieste commerciali",
        paragraphs: [
          "Nessuno sviluppatore può acquistare una valutazione, rimuovere osservazioni verificate dei residenti o influenzare il nostro audit tecnico indipendente.",
          "Ogni scheda è redatta su basi ingegneristiche e operative: attese degli ascensori, isolamento acustico o costi elevati di climatizzazione vengono riportati con trasparenza.",
        ],
        callout: "Principio fondamentale: l'estetica della facciata non giustifica carenze ingegneristiche o gestionali.",
      },
      {
        tag: "Standard 02 • Verifica dei dati",
        heading: "2. Fonti primarie e protocolli di fact-checking",
        paragraphs: [
          "Altezze, piani, sistemi strutturali, spese condominiali e compravendite sono incrociati con i dati CTBUH, i registri aperti DLD, Mollak e gli atti municipali.",
        ],
      },
    ],
    ctaLabel: "Scopri la metodologia di calcolo →",
    ctaHref: "/methodology/",
  },
  tr: {
    breadcrumbHome: "Ana Sayfa",
    breadcrumbCurrent: "Editoryal Politika",
    badgePrimary: "E-E-A-T Standartları",
    badgeSecondary: "Bağımsız Denetim • Ücretli Tanıtım Yazısı Yok",
    title: "Editoryal Politika ve Teknik Doğrulama Standartları",
    subtitle: "Dubai Architecture, mimari ve mühendislik değerlendirmelerinde geliştirici ve emlak ajansı çıkarlarından tam bağımsızlığı nasıl korur?",
    sections: [
      {
        tag: "Standart 01 • Tarafsızlık",
        heading: "1. Editoryal Denetim ile Ticari Taleplerin Kesin Ayrımı",
        paragraphs: [
          "Hiçbir geliştirici bina puanı satın alamaz, doğrulanmış sakin gözlemlerini sildiremez veya bağımsız teknik denetimimize müdahale edemez.",
          "Her kule dosyası mühendislik ve işletme verilerine göre hazırlanır: yoğun saatlerde asansör beklemesi, zayıf ses yalıtımı veya yüksek soğutma faturaları açıkça belirtilir.",
        ],
        callout: "Temel İlke: Cephe estetiği hiçbir zaman mühendislik veya işletme kusurlarını mazur göstermez.",
      },
      {
        tag: "Standart 02 • Veri Doğrulama",
        heading: "2. Birincil Veri Kaynakları ve Kontrol Protokolleri",
        paragraphs: [
          "Tüm yükseklikler, kat sayıları, taşıyıcı sistemler, aidatlar ve satış kayıtları CTBUH, Dubai Tapu Dairesi (DLD) açık sicilleri, Mollak ve belediye kayıtlarıyla doğrulanır.",
        ],
      },
    ],
    ctaLabel: "Hesaplama Metodolojisini İncele →",
    ctaHref: "/methodology/",
  },
  hi: {
    breadcrumbHome: "होम",
    breadcrumbCurrent: "संपादकीय नीति",
    badgePrimary: "E-E-A-T मानक",
    badgeSecondary: "स्वतंत्र ऑडिट • कोई सशुल्क विज्ञापन लेख नहीं",
    title: "संपादकीय नीति और तकनीकी सत्यापन मानक",
    subtitle: "Dubai Architecture डेवलपर्स और व्यावसायिक हितों से पूर्ण संपादकीय स्वतंत्रता कैसे बनाए रखता है।",
    sections: [
      {
        tag: "मानक 01 • निष्पक्षता",
        heading: "1. संपादकीय ऑडिट और व्यावसायिक पूछताछ का पूर्ण पृथक्करण",
        paragraphs: [
          "कोई भी डेवलपर किसी इमारत की रेटिंग खरीद नहीं सकता, सत्यापित निवासी टिप्पणियों को हटवा नहीं सकता या हमारे स्वतंत्र तकनीकी ऑडिट को प्रभावित नहीं कर सकता।",
          "प्रत्येक टावर का डोजियर इंजीनियरिंग और परिचालन मानकों पर तैयार किया जाता है। यदि लिफ्ट प्रतीक्षा समय अधिक है, ध्वनि अलगाव कमजोर है या कूलिंग शुल्क अधिक है, तो ये तथ्य स्पष्ट रूप से प्रकाशित किए जाते हैं।",
        ],
        callout: "मूल सिद्धांत: बाहरी सुंदरता कभी भी इंजीनियरिंग या परिचालन कमियों का बहाना नहीं हो सकती।",
      },
      {
        tag: "मानक 02 • तथ्य जांच",
        heading: "2. प्राथमिक डेटा स्रोत और सत्यापन प्रोटोकॉल",
        paragraphs: [
          "सभी ऊंचाइयां, संरचनात्मक प्रणालियां, सेवा शुल्क और बिक्री रिकॉर्ड CTBUH, दुबई भूमि विभाग (DLD), मोल्लाक और नगरपालिका दस्तावेजों से सत्यापित किए जाते हैं।",
        ],
      },
    ],
    ctaLabel: "गणना पद्धति पढ़ें →",
    ctaHref: "/methodology/",
  },
  ur: {
    breadcrumbHome: "ہوم",
    breadcrumbCurrent: "ادارتی پالیسی",
    badgePrimary: "E-E-A-T معیارات",
    badgeSecondary: "آزاد آڈٹ • کوئی اشتہاری مضمون نہیں",
    title: "ادارتی پالیسی اور تکنیکی تصدیق کے معیارات",
    subtitle: "دبئی آرکیٹیکچر کس طرح ڈویلپرز اور تجارتی مفادات سے مکمل ادارتی خودمختاری برقرار رکھتا ہے۔",
    sections: [
      {
        tag: "معیار 01 • غیر جانبداری",
        heading: "1. ادارتی آڈٹ اور تجارتی درخواستوں کی مکمل علیحدگی",
        paragraphs: [
          "کوئی بھی ڈویلپر کسی عمارت کی درجہ بندی نہیں خرید سکتا، رہائشیوں کے تصدیق شدہ مشاہدات نہیں ہٹا سکتا اور نہ ہی ہمارے آزاد تکنیکی آڈٹ پر اثر انداز ہو سکتا ہے۔",
          "ہر ٹاور کا ڈوزیئر انجینئرنگ اور آپریشنل معیارات پر تیار کیا جاتا ہے؛ اگر لفٹ میں زیادہ انتظار، کمزور صوتی عزل یا زیادہ کولنگ اخراجات ہوں تو انہیں شفاف انداز میں شائع کیا جاتا ہے۔",
        ],
        callout: "بنیادی اصول: عمارت کی بیرونی خوبصورتی کبھی بھی انجینئرنگ یا آپریشنل خامیوں کا جواز نہیں بن سکتی۔",
      },
      {
        tag: "معیار 02 • حقائق کی جانچ",
        heading: "2. بنیادی ڈیٹا کے ذرائع اور تصدیقی طریقہ کار",
        paragraphs: [
          "تمام اونچائیاں، ساختی نظام، سروس چارجز اور فروخت کے ریکارڈ CTBUH، دبئی لینڈ ڈیپارٹمنٹ (DLD)، مولک اور بلدیاتی ریکارڈ سے تصدیق کیے جاتے ہیں۔",
        ],
      },
    ],
    ctaLabel: "حساب کتاب کا طریقہ کار پڑھیں ←",
    ctaHref: "/methodology/",
  },
};
