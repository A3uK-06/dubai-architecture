import { LanguageCode } from "@/i18n/languages";

export interface LocalizedDeveloperEntry {
  description: string;
  highlights: string[];
}

export const DEVELOPER_TIER_I18N: Record<string, Record<LanguageCode, string>> = {
  "Tier-1 Master Developer": {
    en: "Tier-1 Master Developer",
    ru: "Мастер-девелопер 1-го эшелона",
    ar: "مطور رئيسي من الفئة الأولى",
    zh: "一级核心开发商",
    de: "Tier-1 Master-Entwickler",
    fr: "Promoteur majeur de premier rang",
    it: "Sviluppatore principale di fascia 1",
    tr: "1. Sınıf Ana Geliştirici",
    hi: "टियर-1 मास्टर डेवलपर",
    ur: "ٹائر-1 ماسٹر ڈویلپر",
  },
  "Ultra-Luxury Boutique": {
    en: "Ultra-Luxury Boutique",
    ru: "Ультра-люкс бутик-девелопер",
    ar: "مطور بوتيك فائق الفخامة",
    zh: "超奢华精品开发商",
    de: "Ultra-Luxus-Boutique-Entwickler",
    fr: "Promoteur boutique ultra-luxe",
    it: "Sviluppatore boutique ultra-lusso",
    tr: "Ultra Lüks Butik Geliştirici",
    hi: "अल्ट्रा-लक्जरी बुटीक डेवलपर",
    ur: "الٹرا لگژری بوتیک ڈویلپر",
  },
  "Institutional Sovereign": {
    en: "Institutional Sovereign",
    ru: "Государственный суверенный девелопер",
    ar: "مطور مؤسسي حكومي سيادي",
    zh: "主权机构级开发商",
    de: "Staatlich-institutioneller Entwickler",
    fr: "Promoteur souverain institutionnel",
    it: "Sviluppatore sovrano istituzionale",
    tr: "Devlet Destekli Kurumsal Geliştirici",
    hi: "संस्थागत सरकारी डेवलपर",
    ur: "حکومتی ادارہ جاتی ڈویلپر",
  },
};

export const DEVELOPER_ESCROW_I18N: Record<string, Record<LanguageCode, string>> = {
  "AAA (Government Backed)": {
    en: "AAA (Government Backed)",
    ru: "AAA (Государственная поддержка)",
    ar: "AAA (مدعوم حكومياً)",
    zh: "AAA（政府背景背书）",
    de: "AAA (Staatlich gestützt)",
    fr: "AAA (Soutenu par le gouvernement)",
    it: "AAA (Sostenuto dal governo)",
    tr: "AAA (Devlet Destekli)",
    hi: "AAA (सरकार समर्थित)",
    ur: "AAA (حکومتی سرپرستی یافتہ)",
  },
  "AAA (Prime Track Record)": {
    en: "AAA (Prime Track Record)",
    ru: "AAA (Безупречная репутация)",
    ar: "AAA (سجل تسليم ممتاز)",
    zh: "AAA（卓越交付纪录）",
    de: "AAA (Erstklassige Erfolgsbilanz)",
    fr: "AAA (Historique d'excellence)",
    it: "AAA (Storico d'eccellenza)",
    tr: "AAA (Üstün Teslimat Geçmişi)",
    hi: "AAA (उत्कृष्ट ट्रैक रिकॉर्ड)",
    ur: "AAA (بہترین ٹریک ریکارڈ)",
  },
  "AA+ (High Reliability)": {
    en: "AA+ (High Reliability)",
    ru: "AA+ (Высокая надежность)",
    ar: "AA+ (موثوقية عالية)",
    zh: "AA+（高可靠性）",
    de: "AA+ (Hohe Zuverlässigkeit)",
    fr: "AA+ (Haute fiabilité)",
    it: "AA+ (Alta affidabilità)",
    tr: "AA+ (Yüksek Güvenilirlik)",
    hi: "AA+ (उच्च विश्वसनीयता)",
    ur: "AA+ (اعلیٰ اعتماد)",
  },
};

export const LOCALIZED_DEVELOPERS: Partial<Record<LanguageCode, Record<string, LocalizedDeveloperEntry>>> = {
  ar: {
    emaar: {
      description: "المطور الرئيسي المدرج المسؤول عن إنشاء وسط مدينة دبي وبرج خليفة ودبي مارينا وميناء خور دبي. المعيار العالمي الأول للبنية التحتية للمجتمعات المتكاملة والسيولة العقارية.",
      highlights: [
        "مطور وسط مدينة دبي وأطول برج في العالم (برج خليفة)",
        "الرائد في إطلاق نظام التملك الحر للأجانب في دولة الإمارات",
        "تسليم أكثر من 105,000 وحدة سكنية عالمياً منذ عام 2002",
        "أعلى سيولة إعادة بيع ونسبة موافقة للتمويل العقاري في الشرق الأوسط",
      ],
    },
    sobha: {
      description: "تشتهر بنموذج التكامل الخلفي الداخلي الفريد، حيث تصنع شوبا أعمال النجارة الإنشائية والزجاج المزدوج والشبكات الكهربائية والتشطيبات المعمارية داخلياً لضمان أعلى جودة تنفيذ.",
      highlights: [
        "نموذج تكامل داخلي بالكامل دون الاعتماد على مقاولين فرعيين",
        "المجتمع الرئيسي المميز: شوبا هارتلاند بمساحة 8 ملايين قدم مربع",
        "أيقونة الهندسة الساحلية: شوبا سيهيفن في دبي هاربور",
        "معايير دقة إنشائية صارمة وفق المواصفات الألمانية والنمساوية",
      ],
    },
    nakheel: {
      description: "جهة حكومية سيادية في دبي أعادت رسم خريطة السواحل العالمية عبر إنشاء نخلة جميرا ونخلة جبل علي وجزر دبي، مما أضاف أكثر من 300 كيلومتر إلى ساحل دبي.",
      highlights: [
        "المطور الرئيسي لجزيرة نخلة جميرا وبرج النخلة المكون من 50 طابقاً",
        "إعادة إطلاق المشروع العملاق نخلة جبل علي بضعف مساحة نخلة جميرا",
        "أكبر محفظة أراضٍ بحرية على الخليج العربي",
        "دعم سيادي ومؤسسي مباشر عبر مجموعة دبي القابضة",
      ],
    },
    omniyat: {
      description: "أبرز مطور للفن المعماري الفائق في دبي. تتعاون أمنيات حصرياً مع حائزي جائزة بريتزكر مثل زها حديد وفوستر وشركاه وعلامات الضيافة العالمية مثل دورشيستر كولكشن.",
      highlights: [
        "التحفة المعمارية: ذا أوبوس من تصميم زها حديد بفراغه المكعب المتصل",
        "مساكن حصرية بإدارة دورشيستر كولكشن (ون بالم، ذا لانا، فيلا)",
        "كثافة سكانية منخفضة جداً مع مصاعد خاصة ومراسي لليخوت الفاخرة",
        "سجلت عدة صفقات قياسية لشقق بنتهاوس في نخلة جميرا تجاوزت 250 مليون درهم",
      ],
    },
    binghatti: {
      description: "رائدة الأبراج السكنية ذات العلامات التجارية الفاخرة بالشراكة مع أرقى دور السيارات والساعات العالمية: برج بن غاطي جاكوب آند كو ومرسيدس-بنز بليسز وبوغاتي ريزيدنسز.",
      highlights: [
        "شراكات عالمية مع بوغاتي ومرسيدس-بنز وجاكوب آند كو",
        "سرعة تنفيذ إنشائية رائدة في الخليج التجاري ووسط مدينة دبي",
        "هوية معمارية مميزة بالشرفات الكابولية المتداخلة",
        "طلب استثماري قوي ونمو سريع في قيمة رأس المال",
      ],
    },
    meraas: {
      description: "ذراع التطوير الحضري التابعة لدبي القابضة، متخصصة في الوجهات العمرانية الراقية مثل سيتي ووك وجزيرة بلوواترز وبورت دو لا مير وجزيرة جميرا باي.",
      highlights: [
        "مطورة أرقى الجزر السكنية الخاصة في دبي (جميرا باي وبلوواترز)",
        "تخطيط حضري صديق للمشاة مع مساحات خضراء واسعة في سيتي ووك",
        "تكامل مباشر مع البنية التحتية الحكومية لمدينة دبي",
        "تصاميم معمارية أوروبية راقية منخفضة ومتوسطة الارتفاع",
      ],
    },
    icd: {
      description: "الذراع الاستثمارية السيادية لحكومة دبي، والمطور المباشر والمالك لأيقونات وطنية استراتيجية مثل ون زعبيل (صاحب أطول جسر معلق ذا لينك) ومنتجع أتلانتس ذا رويال.",
      highlights: [
        "المالك والمطور الرئيسي لمنتجع أتلانتس ذا رويال وبرجي ون زعبيل",
        "تشييد الجسر المعلق «ذا لينك» بطول 230 متراً فوق طريق سريع من 6 مسارات",
        "أعلى درجات الموثوقية المدعومة برأس المال السيادي الحكومي",
        "مساكن متصلة بأرقى مطاعم الطهاة العالميين الحائزين على نجوم ميشلان",
      ],
    },
    dmcc: {
      description: "الجهة الحكومية والمطور الرئيسي لمنطقة أبراج بحيرات جميرا (JLT) ومنطقة أبتاون دبي للأعمال. مطورة برج الماس وبرج أبتاون بارتفاع 340 متراً الحائز على شهادة LEED الذهبية.",
      highlights: [
        "الجهة المنظمة لمنطقة أبراج بحيرات جميرا التي تضم أكثر من 80 برجاً",
        "مطورة منطقة أبتاون دبي ومساكن SO/ أبتاون الفاخرة",
        "أفضل منطقة حرة في العالم لـ 9 سنوات متتالية وفق فايننشال تايمز",
        "خزائن مؤمنة متكاملة لتجارة الألماس والذهب داخل الأبراج",
      ],
    },
    "al-habtoor": {
      description: "إحدى أعرق المجموعات الاستثمارية في الإمارات بتاريخ يمتد لأكثر من 50 عاماً. تطور حالياً برج الحبتور على شارع الشيخ زايد كأحد أضخم الأبراج السكنية المبتكرة في العالم.",
      highlights: [
        "أكثر من 50 عاماً من الريادة في البناء والتطوير بدولة الإمارات",
        "مطورة مجمع الحبتور سيتي الساحلي على قناة دبي المائية",
        "رائدة تقنية التشييد العميق من الأعلى للأسفل في الأبراج الشاهقة",
        "ملاءة مالية قوية وميزانية خالية من الديون",
      ],
    },
    "dubai-holding": {
      description: "مجموعة استثمارية سيادية عالمية تابعة لحكومة دبي، ومالكة أبرز رموز الإمارات المعمارية مثل فندق برج العرب جميرا وأبراج الإمارات ومجمع مدينة جميرا ليفينج.",
      highlights: [
        "مطورة الرمز المعماري الأول لدبي الحديثة: برج العرب (1999)",
        "مطورة أبراج الإمارات التوأم التي دشنت حقبة شارع الشيخ زايد",
        "مطورة مجتمع مدينة جميرا ليفينج الفاخر المطل على برج العرب",
        "المجموعة الأم السيادية لشركتي نخيل ومراس",
      ],
    },
    azizi: {
      description: "أحد أبرز المطورين العقاريين الخاصين في الإمارات، يشتهر بمجتمعاته الضخمة ذات الطابع الأوروبي مثل عزيزي ريفييرا وعزيزي فينيسيا وتشييد برج عزيزي (725 متراً) ثاني أطول برج في العالم.",
      highlights: [
        "مطورة برج عزيزي (725 متراً) ثاني أطول ناطحة سحاب في العالم",
        "مطورة مجتمعات مائية واسعة مثل ريفييرا وفينيسيا في دبي الجنوب",
        "محفظة تضم أكثر من 30,000 وحدة سكنية مسلمة وقيد الإنشاء",
        "التزام كامل بضوابط حسابات الضمان لدى دائرة الأراضي والأملاك بدبي",
      ],
    },
    "select-group": {
      description: "تأسست سيليكت جروب عام 2002 ومقرها دبي مارينا، وهي من أبرز شركات التطوير العقاري الخاصة في المنطقة، وتشتهر بمشاريعها الساحلية البارزة مثل مارينا جيت وذا تورش وسيكس سينسز ريزيدنسز دبي مارينا وبينينسولا في الخليج التجاري.",
      highlights: [
        "أكثر من 20 عاماً في تطوير الأبراج السكنية الساحلية في دبي مارينا والخليج التجاري",
        "مطور أبراج مارينا جيت وذا تورش وبرج Six Senses بارتفاع 517 متراً",
        "المطور الرئيسي لمجتمع Peninsula الجزيري على قناة دبي المائية",
        "عوائد إيجارية قوية (6.8%–8.8%) وطلب مستدام من المستأجرين",
      ],
    },
    "tiger-properties": {
      description: "مجموعة بناء وتطوير عقاري خاصة رائدة في الإمارات تأسست عام 1976، أنجزت أكثر من 270 مشروعاً. تطور حالياً برج تايغر سكاي تاور (532 متراً) في الخليج التجاري.",
      highlights: [
        "أكثر من 45 عاماً من الخبرة المتواصلة في قطاع البناء بالإمارات",
        "أكثر من 270 مشروعاً سكنياً وتجارياً منجزاً بمساحة تتجاوز 100 مليون قدم مربع",
        "مطورة برج تايغر سكاي تاور (532 متراً) بخمسة أرقام قياسية عالمية",
        "ذراع مقاولات ومصانع مواد بناء مملوكة بالكامل للمجموعة",
      ],
    },
  },
  zh: {
    emaar: {
      description: "阿联酋上市龙头主开发商，打造了迪拜市中心、哈利法塔、迪拜码头和迪拜云溪港，是全球综合社区基建与房产流动性的标杆。",
      highlights: [
        "迪拜市中心与世界最高建筑哈利法塔的缔造者",
        "开创阿联酋外籍永久产权置业先河",
        "自2002年起在全球交付逾105,000套住宅",
        "拥有中东地区最高的二手转售流动性与银行按揭获批率",
      ],
    },
    sobha: {
      description: "以业内独树一帜的后向一体化自建模式闻名，自主生产结构木作、双层玻璃、机电管网与精装构件，彻底杜绝外包质量瑕疵。",
      highlights: [
        "全程自主设计、生产与施工的后向一体化模式",
        "标志性总体规划社区：800万平方英尺的 Sobha Hartland",
        "迪拜港湾地标超高层：Sobha SeaHaven",
        "执行严苛的德国与奥地利工程公差标准",
      ],
    },
    nakheel: {
      description: "迪拜政府主权开发机构，通过朱美拉棕榈岛、杰贝阿里棕榈岛与迪拜群岛重塑世界海岸线，为迪拜新增逾300公里海岸线。",
      highlights: [
        "朱美拉棕榈岛与50层棕榈塔的主开发商",
        "重启规模两倍于朱美拉棕榈岛的杰贝阿里棕榈岛超级工程",
        "掌控阿拉伯湾无可匹敌的滨水土地储备",
        "依托迪拜控股获得政府市政与基建直接支持",
      ],
    },
    omniyat: {
      description: "迪拜首屈一指的建筑艺术开发商，专与扎哈·哈迪德、福斯特建筑事务所等普利兹克奖得主及多切斯特精选酒店集团合作。",
      highlights: [
        "代表作：扎哈·哈迪德设计的 The Opus 镂空立方体建筑",
        "多切斯特精选独家品牌豪宅（One Palm、The Lana、VELA）",
        "超低密度户型，配备私家电梯厅与超级游艇泊位",
        "在朱美拉棕榈岛屡创逾2.5亿迪拉姆顶层复式成交纪录",
      ],
    },
    binghatti: {
      description: "超奢华跨界联名摩天大楼先锋，携手布加迪、梅赛德斯-奔驰与杰克宝打造 Burj Binghatti Jacob & Co 等地标项目。",
      highlights: [
        "与布加迪、梅赛德斯-奔驰和杰克宝建立全球品牌合作",
        "在商业湾与市中心保持行业领先的施工交付速度",
        "标志性交错悬挑阳台的动感建筑语言",
        "深受新一代国际投资者青睐的高成长性资产",
      ],
    },
    meraas: {
      description: "迪拜控股旗下城市生活方式开发商，打造了城市漫步（City Walk）、蓝水岛（Bluewaters）、Port de La Mer 及宝格丽岛。",
      highlights: [
        "打造迪拜最顶级的私密富豪岛屿（宝格丽岛、蓝水岛）",
        "以步行为核心的城市规划与中央公园生态社区",
        "与迪拜市政基础设施高度无缝衔接",
        "精致的低密度与中高层欧式现代建筑美学",
      ],
    },
    icd: {
      description: "迪拜政府主权投资基金，直接开发并持有 One Za'abeel（含全球最长悬挑建筑 The Link）与亚特兰蒂斯皇家酒店等国家地标。",
      highlights: [
        "亚特兰蒂斯皇家酒店与 One Za'abeel 的业主及主开发商",
        "在六车道高速公路上空建成230米悬挑空中连桥 The Link",
        "拥有最高等级主权资本信用背书",
        "直通多家米其林星级主厨餐厅与顶级配套",
      ],
    },
    dmcc: {
      description: "迪拜政府机构及朱美拉湖塔（JLT）与 Uptown Dubai 商务区主开发商，打造了钻石塔与340米 LEED 金级 Uptown Tower。",
      highlights: [
        "管理拥有80余座摩天大楼的 JLT 核心商务社区",
        "开发高端商务区 Uptown Dubai 及 SO/ Uptown 品牌公寓",
        "连续9年获《金融时报》评为全球最佳自由贸易区",
        "塔楼内集成高安保等级的钻石与黄金交易金库",
      ],
    },
    "al-habtoor": {
      description: "阿联酋历史最悠久的综合财团之一，拥有50余年发展史，目前正在谢赫扎耶德路兴建全球最具创新性的超高层住宅之一 Habtoor Tower。",
      highlights: [
        "逾50年阿联酋本土工程建设与开发积淀",
        "打造迪拜运河畔地标综合体 Al Habtoor City",
        "率先在住宅超高层应用深基坑逆作法施工工艺",
        "集团资产负债表稳健，零债务运营",
      ],
    },
    "dubai-holding": {
      description: "迪拜政府旗下全球主权投资集团，打造并守护帆船酒店（Burj Al Arab）、阿联酋大厦与 Madinat Jumeirah Living 等国家象征。",
      highlights: [
        "缔造现代迪拜最具代表性的建筑图腾：帆船酒店（1999年）",
        "开发开启谢赫扎耶德路天际线时代的阿联酋双子塔",
        "打造正对帆船酒店的高端社区 Madinat Jumeirah Living",
        "棕榈岛开发商 Nakheel 与 Meraas 的母公司",
      ],
    },
    azizi: {
      description: "阿联酋领先的私营主开发商，以 Azizi Riviera、Azizi Venice 等大型滨水社区闻名，并正在兴建世界第二高楼 Burj Azizi（725米）。",
      highlights: [
        "世界第二高摩天大楼 Burj Azizi（725米）开发商",
        "打造 MBR 城 Riviera 与迪拜南城 Venice 大型水岸社区",
        "在迪拜核心地段累计交付及在建逾30,000套住宅",
        "全面符合迪拜土地局（DLD）信托监管账户规范",
      ],
    },
    "select-group": {
      description: "成立于 2002 年、总部位于迪拜码头的 Select Group 是中东领先的私营房地产开发商之一，代表作涵盖 Marina Gate、The Torch、517 米高的 Six Senses Residences Dubai Marina 以及商业湾 Peninsula 滨水总体规划社区。",
      highlights: [
        "深耕迪拜码头与商业湾滨水高层住宅逾 20 年",
        "打造 Marina Gate、The Torch 及 517 米 Six Senses Residences Dubai Marina",
        "商业湾迪拜水运河畔 Peninsula 总体规划开发商",
        "租金回报率稳健（6.8%–8.8%），租赁需求持续强劲",
      ],
    },
    "tiger-properties": {
      description: "创立于1976年的阿联酋知名私营建筑集团，已交付逾270个项目，目前正在商业湾兴建532米超高层住宅地标 Tiger Sky Tower。",
      highlights: [
        "深耕阿联酋建筑与地产领域逾45年（始于1976年）",
        "累计交付逾270个住宅与商业项目，总建面超1亿平方英尺",
        "开发坐拥5项吉尼斯世界纪录的532米 Tiger Sky Tower",
        "拥有自有总承包公司与建材生产体系",
      ],
    },
  },
  de: {
    emaar: {
      description: "Börsennotierter Master-Entwickler hinter Downtown Dubai, Burj Khalifa, Dubai Marina und Dubai Creek Harbour. Weltweiter Maßstab für Stadtquartiere und Marktliquidität.",
      highlights: [
        "Schöpfer von Downtown Dubai und dem höchsten Gebäude der Welt (Burj Khalifa)",
        "Pionier des freien Immobilieneigentums für Ausländer in den VAE",
        "Über 105.000 weltweit übergebene Wohneinheiten seit 2002",
        "Höchste Wiederverkaufsliquidität und Hypotheken-Akzeptanz im Nahen Osten",
      ],
    },
    sobha: {
      description: "Bekannt für vertikale Vollintegration: Sobha fertigt Schreinerei, Doppelverglasung, Elektrotechnik und Ausbau im eigenen Haus ohne Subunternehmer-Qualitätsverluste.",
      highlights: [
        "Eigenes Rückwärtsintegrationsmodell ohne Qualitätsrisiko durch Drittanbieter",
        "Vorzeige-Quartier: Sobha Hartland (8 Mio. sq.ft)",
        "Küsten-Hochhausikone: Sobha SeaHaven im Dubai Harbour",
        "Strenge deutsche und österreichische Bautoleranzstandards",
      ],
    },
    nakheel: {
      description: "Staatlicher Entwickler Dubais, der mit Palm Jumeirah, Palm Jebel Ali und den Dubai Islands über 300 Kilometer neue Küstenlinie geschaffen hat.",
      highlights: [
        "Master-Entwickler von Palm Jumeirah und dem 50-stöckigen Palm Tower",
        "Neustart des Megaprojekts Palm Jebel Ali (doppelt so groß wie Palm Jumeirah)",
        "Unübertroffene Wassergrundstücks-Reserven am Arabischen Golf",
        "Direkte staatliche Infrastruktur-Unterstützung über Dubai Holding",
      ],
    },
    omniyat: {
      description: "Dubais führender Entwickler für architektonische Sammlerobjekte in exklusiver Zusammenarbeit mit Pritzker-Preisträgern wie Zaha Hadid und Foster + Partners.",
      highlights: [
        "Meisterwerk: The Opus von Zaha Hadid mit markanter Kubus-Öffnung",
        "Exklusive Dorchester-Collection-Residenzen (One Palm, The Lana, VELA)",
        "Extrem geringe Wohndichte mit privaten Aufzugsfoyers und Yachtliegeplätzen",
        "Mehrfache Rekordverkäufe für Penthouses auf Palm Jumeirah über 250 Mio. AED",
      ],
    },
    binghatti: {
      description: "Pionier für markengebundene Super-Hochhäuser mit globalen Luxusmarken: Burj Binghatti Jacob & Co, Mercedes-Benz Places und Bugatti Residences.",
      highlights: [
        "Globale Partnerschaften mit Bugatti, Mercedes-Benz und Jacob & Co",
        "Branchenführende Baugeschwindigkeit in Business Bay und Downtown",
        "Unverwechselbare dynamische Fassadensprache mit versetzten Balkonen",
        "Starke Kapitalwertsteigerung bei internationalen Investoren",
      ],
    },
    meraas: {
      description: "Teil der Dubai Holding mit Fokus auf urbane Lifestyle-Destinationen: City Walk, Bluewaters Island, Port de La Mer und Bulgari-Residenzen auf Jumeira Bay Island.",
      highlights: [
        "Schöpfer der exklusivsten Privatinseln Dubais (Jumeira Bay, Bluewaters)",
        "Fußgängerorientierte Stadtplanung mit Central Park in City Walk",
        "Direkte Einbindung in die staatliche Infrastruktur Dubais",
        "Hochwertige europäisch inspirierte Architektur im Niedrig- und Mittelbau",
      ],
    },
    icd: {
      description: "Staatlicher Investmentfonds Dubais und direkter Entwickler strategischer Wahrzeichen wie One Za'abeel (mit der Auskragung The Link) und Atlantis The Royal.",
      highlights: [
        "Eigentümer und Master-Entwickler von Atlantis The Royal und One Za'abeel",
        "230 Meter lange freitragende Brücke The Link über einer 6-spurigen Autobahn",
        "Höchste Bonität durch staatliches Eigenkapital",
        "Residenzen mit direktem Zugang zu Michelin-Sterne-Gastronomie",
      ],
    },
    dmcc: {
      description: "Staatliche Behörde und Master-Entwickler von Jumeirah Lakes Towers (JLT) sowie Uptown Dubai, einschließlich Almas Tower und dem 340 m hohen LEED-Gold Uptown Tower.",
      highlights: [
        "Verwaltung und Entwicklung von JLT mit über 80 Hochhäusern",
        "Entwickler des Geschäftsviertels Uptown Dubai und der SO/ Uptown Residences",
        "9 Jahre in Folge als weltweit beste Freihandelszone ausgezeichnet",
        "Integrierte Hochsicherheitstresore für Diamanten- und Goldhandel",
      ],
    },
    "al-habtoor": {
      description: "Einer der traditionsreichsten Konzerne der VAE mit über 50 Jahren Geschichte. Errichtet derzeit den innovativen Habtoor Tower an der Sheikh Zayed Road.",
      highlights: [
        "Über 50 Jahre Bau- und Entwicklungskompetenz in den VAE",
        "Entwickler des Großkomplexes Al Habtoor City am Dubai Water Canal",
        "Pionier der Top-Down-Tiefgründung bei Wohn-Superhochhäusern",
        "Schuldenfreie Konzernbilanz",
      ],
    },
    "dubai-holding": {
      description: "Globaler staatlicher Investmentkonzern der Regierung von Dubai, Schöpfer von Burj Al Arab Jumeirah, Emirates Towers und Madinat Jumeirah Living.",
      highlights: [
        "Schöpfer von Dubais bekanntestem Wahrzeichen: Burj Al Arab (1999)",
        "Entwickler der Emirates Towers an der Sheikh Zayed Road",
        "Entwickler der exklusiven Wohnanlage Madinat Jumeirah Living",
        "Staatliche Muttergesellschaft von Nakheel und Meraas",
      ],
    },
    azizi: {
      description: "Führender privater Master-Entwickler der VAE, bekannt für Azizi Riviera und Azizi Venice sowie den Bau des 725 Meter hohen Burj Azizi.",
      highlights: [
        "Entwickler des 725 m hohen Burj Azizi – zweithöchstes Gebäude der Welt",
        "Großflächige Wasser-Quartiere Riviera (MBR City) und Venice (Dubai South)",
        "Über 30.000 übergebene und im Bau befindliche Wohneinheiten",
        "Volle Einhaltung der DLD-Treuhandkontovorschriften",
      ],
    },
    "select-group": {
      description: "Die 2002 gegründete Select Group mit Sitz in Dubai Marina zählt zu den führenden privaten Immobilienentwicklern der Region. Ihr Portfolio umfasst Marina Gate, The Torch, die 517 m hohen Six Senses Residences Dubai Marina sowie die Peninsula-Community in Business Bay.",
      highlights: [
        "Über 20 Jahre Erfahrung mit erstklassigen Uferprojekten in Dubai Marina und Business Bay",
        "Entwickler von Marina Gate, The Torch und Six Senses Residences Dubai Marina (517 m)",
        "Masterentwickler der Insel-Community Peninsula am Dubai Water Canal",
        "Starke Mietrenditen (6,8 %–8,8 %) bei konstant hoher Nachfrage",
      ],
    },
    "tiger-properties": {
      description: "1976 gegründeter privater Baukonzern der VAE mit über 270 realisierten Projekten. Baut derzeit den 532 m hohen Tiger Sky Tower in Business Bay.",
      highlights: [
        "Über 45 Jahre kontinuierliche Baugeschichte in den VAE",
        "Mehr als 270 abgeschlossene Wohn- und Gewerbeprojekte",
        "Entwickler des 532 m hohen Tiger Sky Tower mit 5 Guinness-Weltrekorden",
        "Eigenes Generalbauunternehmen und eigene Baustoffproduktion",
      ],
    },
  },
  fr: {
    emaar: {
      description: "Promoteur majeur coté à l'origine de Downtown Dubai, Burj Khalifa, Dubai Marina et Dubai Creek Harbour. Référence mondiale en matière de quartiers intégrés et de liquidité.",
      highlights: [
        "Créateur de Downtown Dubai et de la plus haute tour du monde (Burj Khalifa)",
        "Pionnier de la pleine propriété pour les investisseurs étrangers aux Émirats",
        "Plus de 105 000 logements livrés dans le monde depuis 2002",
        "Meilleure liquidité à la revente et taux d'acceptation bancaire du Moyen-Orient",
      ],
    },
    sobha: {
      description: "Reconnu pour son intégration verticale complète : Sobha fabrique en interne ses menuiseries, vitrages, réseaux électriques et finitions afin de garantir une qualité irréprochable.",
      highlights: [
        "Modèle intégré sans sous-traitance critique",
        "Communauté phare : Sobha Hartland (8 millions de pieds carrés)",
        "Tour côtière emblématique : Sobha SeaHaven à Dubai Harbour",
        "Tolérances structurelles rigoureuses aux standards allemands et autrichiens",
      ],
    },
    nakheel: {
      description: "Entité souveraine de Dubaï ayant redessiné le littoral avec Palm Jumeirah, Palm Jebel Ali et Dubai Islands, ajoutant plus de 300 km de côtes.",
      highlights: [
        "Promoteur principal de Palm Jumeirah et de la Palm Tower (50 étages)",
        "Relance du mégaprojet Palm Jebel Ali (deux fois plus vaste que Palm Jumeirah)",
        "Réserve foncière en bord de mer sans équivalent sur le golfe Arabique",
        "Soutien souverain direct via Dubai Holding",
      ],
    },
    omniyat: {
      description: "Promoteur d'art architectural par excellence à Dubaï, collaborant exclusivement avec des lauréats du prix Pritzker (Zaha Hadid, Foster + Partners) et Dorchester Collection.",
      highlights: [
        "Chef-d'œuvre : The Opus par Zaha Hadid et son vide central sculptural",
        "Résidences exclusives Dorchester Collection (One Palm, The Lana, VELA)",
        "Très faible densité avec ascenseurs privés et postes d'amarrage pour superyachts",
        "Multiples records de vente de penthouses sur Palm Jumeirah au-delà de 250 M AED",
      ],
    },
    binghatti: {
      description: "Pionnier des gratte-ciel résidentiels co-brandés avec de grandes maisons automobiles et horlogères : Burj Binghatti Jacob & Co, Mercedes-Benz Places et Bugatti Residences.",
      highlights: [
        "Partenariats mondiaux avec Bugatti, Mercedes-Benz et Jacob & Co",
        "Vitesse d'exécution parmi les plus rapides à Business Bay et Downtown",
        "Signature architecturale reconnaissable à ses balcons en porte-à-faux",
        "Forte dynamique d'appréciation du capital",
      ],
    },
    meraas: {
      description: "Filiale de Dubai Holding dédiée aux destinations urbaines emblématiques : City Walk, Bluewaters Island, Port de La Mer et les résidences Bulgari sur Jumeira Bay Island.",
      highlights: [
        "Créateur des îles privées les plus prisées de Dubaï (Jumeira Bay, Bluewaters)",
        "Urbanisme piétonnier exemplaire avec Central Park à City Walk",
        "Intégration directe aux infrastructures publiques de Dubaï",
        "Esthétique européenne raffinée en basse et moyenne hauteur",
      ],
    },
    icd: {
      description: "Fonds souverain du gouvernement de Dubaï, développeur direct et propriétaire d'icônes nationales telles que One Za'abeel (pont suspendu The Link) et Atlantis The Royal.",
      highlights: [
        "Propriétaire et promoteur d'Atlantis The Royal et One Za'abeel",
        "Passerelle en porte-à-faux The Link de 230 mètres au-dessus d'une autoroute à 6 voies",
        "Sécurité maximale adossée au capital souverain de l'Émirat",
        "Résidences connectées à des tables gastronomiques étoilées Michelin",
      ],
    },
    dmcc: {
      description: "Autorité gouvernementale et promoteur principal de Jumeirah Lakes Towers (JLT) et d'Uptown Dubai, créateur d'Almas Tower et d'Uptown Tower (340 m, LEED Or).",
      highlights: [
        "Autorité gestionnaire de JLT (plus de 80 tours)",
        "Développeur du quartier d'affaires Uptown Dubai et de SO/ Uptown",
        "Élue meilleure zone franche du monde 9 années consécutives",
        "Coffres sécurisés intégrés pour le négoce de diamants et d'or",
      ],
    },
    "al-habtoor": {
      description: "L'un des plus anciens conglomérats des Émirats (plus de 50 ans d'histoire), construisant actuellement l'innovante Habtoor Tower sur Sheikh Zayed Road.",
      highlights: [
        "Plus de 50 ans de leadership dans la construction aux Émirats",
        "Créateur du complexe Al Habtoor City sur le canal de Dubaï",
        "Pionnier des fondations profondes en méthode top-down pour tours résidentielles",
        "Solidité financière sans endettement",
      ],
    },
    "dubai-holding": {
      description: "Holding souverain mondial du gouvernement de Dubaï, créateur des symboles emblématiques des Émirats : Burj Al Arab Jumeirah, Emirates Towers et Madinat Jumeirah Living.",
      highlights: [
        "Créateur du symbole mondial de Dubaï : Burj Al Arab (1999)",
        "Promoteur des tours jumelles Emirates Towers sur Sheikh Zayed Road",
        "Promoteur du quartier résidentiel Madinat Jumeirah Living",
        "Maison mère souveraine de Nakheel et Meraas",
      ],
    },
    azizi: {
      description: "Promoteur privé majeur des Émirats, connu pour ses vastes communautés Azizi Riviera et Azizi Venice ainsi que la construction de Burj Azizi (725 m), deuxième plus haute tour du monde.",
      highlights: [
        "Promoteur de Burj Azizi (725 m), 2e plus haut gratte-ciel au monde",
        "Créateur des communautés aquatiques Riviera (MBR City) et Venice (Dubai South)",
        "Plus de 30 000 logements livrés et en cours de réalisation",
        "Conformité totale aux comptes séquestres réglementés par le DLD",
      ],
    },
    "select-group": {
      description: "Fondé en 2002 et basé à Dubai Marina, Select Group est l'un des principaux promoteurs privés de la région, reconnu pour Marina Gate, The Torch, Six Senses Residences Dubai Marina (517 m) et la communauté Peninsula à Business Bay.",
      highlights: [
        "Plus de 20 ans de réalisations emblématiques sur les fronts d'eau de Dubai Marina et Business Bay",
        "Promoteur de Marina Gate, The Torch et Six Senses Residences Dubai Marina (517 m)",
        "Développeur principal du quartier insulaire Peninsula sur le Dubai Water Canal",
        "Rendements locatifs solides (6,8 %–8,8 %) soutenus par une forte demande",
      ],
    },
    "tiger-properties": {
      description: "Groupe privé de construction fondé aux Émirats en 1976, fort de plus de 270 projets livrés, qui érige actuellement la tour Tiger Sky Tower (532 m) à Business Bay.",
      highlights: [
        "Plus de 45 ans d'expérience continue dans la construction aux Émirats",
        "Plus de 270 projets résidentiels et commerciaux achevés",
        "Promoteur de Tiger Sky Tower (532 m) avec 5 records du monde Guinness",
        "Entreprise générale de construction et usines de matériaux intégrées",
      ],
    },
  },
  it: {
    emaar: {
      description: "Sviluppatore principale quotato artefice di Downtown Dubai, Burj Khalifa, Dubai Marina e Dubai Creek Harbour. Punto di riferimento globale per infrastrutture urbane e liquidità.",
      highlights: [
        "Creatore di Downtown Dubai e della torre più alta del mondo (Burj Khalifa)",
        "Pioniere della piena proprietà immobiliare per stranieri negli EAU",
        "Oltre 105.000 unità residenziali consegnate nel mondo dal 2002",
        "Massima liquidità di rivendita e approvazione mutui in Medio Oriente",
      ],
    },
    sobha: {
      description: "Celebre per la completa integrazione verticale interna: Sobha produce in proprio serramenti, doppi vetri, impianti elettrici e finiture eliminando difetti da subappalto.",
      highlights: [
        "Modello proprietario integrato senza esternalizzazioni critiche",
        "Comunità simbolo: Sobha Hartland (8 milioni di piedi quadrati)",
        "Torre costiera iconica: Sobha SeaHaven a Dubai Harbour",
        "Rigorosi standard strutturali tedeschi e austriaci",
      ],
    },
    nakheel: {
      description: "Ente sovrano del governo di Dubai che ha ridisegnato la costa mondiale con Palm Jumeirah, Palm Jebel Ali e Dubai Islands, aggiungendo oltre 300 km di litorale.",
      highlights: [
        "Sviluppatore principale di Palm Jumeirah e della Palm Tower di 50 piani",
        "Rilancio del megaprogetto Palm Jebel Ali (grande il doppio di Palm Jumeirah)",
        "Portafoglio impareggiabile di terreni fronte mare sul Golfo Persico",
        "Sostegno diretto sovrano tramite Dubai Holding",
      ],
    },
    omniyat: {
      description: "Il principale sviluppatore di architettura d'autore a Dubai, in collaborazione esclusiva con premi Pritzker (Zaha Hadid, Foster + Partners) e Dorchester Collection.",
      highlights: [
        "Capolavoro: The Opus di Zaha Hadid con il suo vuoto cubico iconico",
        "Residenze esclusive Dorchester Collection (One Palm, The Lana, VELA)",
        "Bassissima densità con ascensori privati e ormeggi per superyacht",
        "Record multipli di vendita di attici su Palm Jumeirah oltre 250 milioni di AED",
      ],
    },
    binghatti: {
      description: "Pioniere dei grattacieli residenziali firmati con marchi globali del lusso: Burj Binghatti Jacob & Co, Mercedes-Benz Places e Bugatti Residences.",
      highlights: [
        "Partnership globali con Bugatti, Mercedes-Benz e Jacob & Co",
        "Velocità costruttiva ai vertici del settore a Business Bay e Downtown",
        "Linguaggio architettonico dinamico con balconi a sbalzo intrecciati",
        "Forte apprezzamento del capitale tra investitori internazionali",
      ],
    },
    meraas: {
      description: "Divisione di Dubai Holding focalizzata su destinazioni urbane iconiche: City Walk, Bluewaters Island, Port de La Mer e le residenze Bulgari su Jumeira Bay Island.",
      highlights: [
        "Creatore delle isole private più esclusive di Dubai (Jumeira Bay, Bluewaters)",
        "Urbanistica pedonale di eccellenza con Central Park a City Walk",
        "Integrazione diretta nelle infrastrutture pubbliche di Dubai",
        "Architettura europea di pregio a bassa e media densità",
      ],
    },
    icd: {
      description: "Fondo sovrano del governo di Dubai, sviluppatore diretto e proprietario di icone nazionali tra cui One Za'abeel (con il ponte sospeso The Link) e Atlantis The Royal.",
      highlights: [
        "Proprietario e sviluppatore di Atlantis The Royal e One Za'abeel",
        "Ponte a sbalzo The Link lungo 230 metri sopra un'autostrada a 6 corsie",
        "Massima solidità garantita dal capitale sovrano",
        "Residenze collegate a ristoranti di chef stellati Michelin",
      ],
    },
    dmcc: {
      description: "Ente governativo e sviluppatore principale di Jumeirah Lakes Towers (JLT) e Uptown Dubai, creatore di Almas Tower e della torre LEED Gold Uptown Tower (340 m).",
      highlights: [
        "Autorità di gestione di JLT con oltre 80 grattacieli",
        "Sviluppatore del distretto Uptown Dubai e delle residenze SO/ Uptown",
        "Migliore zona franca al mondo per 9 anni consecutivi",
        "Caveau di massima sicurezza integrati per il commercio di diamanti e oro",
      ],
    },
    "al-habtoor": {
      description: "Uno dei più storici conglomerati degli EAU con oltre 50 anni di attività. Attualmente costruisce l'innovativa Habtoor Tower su Sheikh Zayed Road.",
      highlights: [
        "Oltre 50 anni di leadership edilizia negli Emirati Arabi Uniti",
        "Creatore del complesso Al Habtoor City sul Dubai Water Canal",
        "Pioniere della tecnica di fondazione top-down nei grattacieli residenziali",
        "Bilancio aziendale privo di debiti",
      ],
    },
    "dubai-holding": {
      description: "Holding sovrana globale del governo di Dubai, creatrice dei simboli iconici degli EAU: Burj Al Arab Jumeirah, Emirates Towers e Madinat Jumeirah Living.",
      highlights: [
        "Creatrice del simbolo architettonico di Dubai moderna: Burj Al Arab (1999)",
        "Sviluppatrice delle torri gemelle Emirates Towers su Sheikh Zayed Road",
        "Sviluppatrice del complesso esclusivo Madinat Jumeirah Living",
        "Capogruppo sovrana di Nakheel e Meraas",
      ],
    },
    azizi: {
      description: "Primario sviluppatore privato degli EAU, noto per le grandi comunità Azizi Riviera e Azizi Venice e per la costruzione del Burj Azizi (725 m), seconda torre più alta del mondo.",
      highlights: [
        "Sviluppatore del Burj Azizi (725 m), 2° grattacielo più alto del pianeta",
        "Creatore delle comunità sull'acqua Riviera (MBR City) e Venice (Dubai South)",
        "Oltre 30.000 unità residenziali consegnate e in costruzione",
        "Piena conformità ai conti vincolati regolamentati dal DLD",
      ],
    },
    "select-group": {
      description: "Fondato nel 2002 con sede a Dubai Marina, Select Group è uno dei principali sviluppatori privati della regione, celebre per Marina Gate, The Torch, Six Senses Residences Dubai Marina (517 m) e Peninsula a Business Bay.",
      highlights: [
        "Oltre 20 anni di esperienza in torri residenziali lungomare a Dubai Marina e Business Bay",
        "Sviluppatore di Marina Gate, The Torch e Six Senses Residences Dubai Marina (517 m)",
        "Master developer della comunità insulare Peninsula sul Dubai Water Canal",
        "Rendimenti da locazione elevati (6,8%–8,8%) e domanda costante",
      ],
    },
    "tiger-properties": {
      description: "Storico conglomerato edilizio privato degli EAU fondato nel 1976 con oltre 270 progetti completati. Sta realizzando la Tiger Sky Tower (532 m) a Business Bay.",
      highlights: [
        "Oltre 45 anni di esperienza continua nel settore edile negli EAU",
        "Più di 270 progetti residenziali e commerciali consegnati",
        "Sviluppatore della Tiger Sky Tower (532 m) con 5 Guinness World Record",
        "Impresa generale di costruzioni e impianti produttivi di proprietà",
      ],
    },
  },
  tr: {
    emaar: {
      description: "Downtown Dubai, Burj Khalifa, Dubai Marina ve Dubai Creek Harbour'ı hayata geçiren halka açık ana geliştirici. Planlı şehir yaşamı ve piyasa likiditesinde küresel ölçüt.",
      highlights: [
        "Downtown Dubai ve dünyanın en yüksek binası Burj Khalifa'nın yaratıcısı",
        "BAE'de yabancılara tam mülkiyet (freehold) sisteminin öncüsü",
        "2002'den bu yana dünya çapında 105.000'den fazla konut teslimatı",
        "Orta Doğu'nun en yüksek ikinci el likiditesi ve banka kredisi onay oranı",
      ],
    },
    sobha: {
      description: "Tamamen kurum içi geriye dönük entegrasyon modeliyle tanınır: Sobha ahşap doğrama, çift cam, elektrik altyapısı ve ince işçiliği kendi bünyesinde üreterek kusursuz kalite sunar.",
      highlights: [
        "Dış kaynak riski olmadan tamamen kurum içi üretim ve inşaat modeli",
        "İmza yaşam alanı: 8 milyon fit karelik Sobha Hartland",
        "Dubai Harbour'da ikonik sahil gökdeleni: Sobha SeaHaven",
        "Sıkı Alman ve Avusturya yapısal tolerans standartları",
      ],
    },
    nakheel: {
      description: "Palm Jumeirah, Palm Jebel Ali ve Dubai Islands projeleriyle Dubai kıyı şeridine 300 kilometreden fazla sahil ekleyen devlet destekli ana geliştirici.",
      highlights: [
        "Palm Jumeirah ve 50 katlı Palm Tower'ın ana geliştiricisi",
        "Palm Jumeirah'ın iki katı büyüklüğündeki Palm Jebel Ali mega projesinin yeniden başlatılması",
        "Basra Körfezi'nde rakipsiz sahil arsa portföyü",
        "Dubai Holding çatısı altında doğrudan kamu ve altyapı desteği",
      ],
    },
    omniyat: {
      description: "Dubai'nin önde gelen mimari sanat geliştiricisi. Yalnızca Zaha Hadid ve Foster + Partners gibi Pritzker ödüllü mimarlar ve Dorchester Collection ile çalışır.",
      highlights: [
        "Başyapıt: Zaha Hadid imzalı ikonik küp boşluklu The Opus",
        "Özel Dorchester Collection markalı rezidanslar (One Palm, The Lana, VELA)",
        "Özel asansör holleri ve süper yat marinalarıyla ultra düşük yoğunluk",
        "Palm Jumeirah'ta 250 milyon AED'yi aşan rekor penthouse satışları",
      ],
    },
    binghatti: {
      description: "Dünyaca ünlü otomotiv ve saat markalarıyla ortak markalı süper gökdelenlerin öncüsü: Burj Binghatti Jacob & Co, Mercedes-Benz Places ve Bugatti Residences.",
      highlights: [
        "Bugatti, Mercedes-Benz ve Jacob & Co ile küresel marka ortaklıkları",
        "Business Bay ve Downtown'da sektör lideri inşaat hızı",
        "Konsol balkonlarla öne çıkan dinamik mimari imza",
        "Uluslararası yatırımcılar arasında yüksek sermaye değer artışı",
      ],
    },
    meraas: {
      description: "Dubai Holding bünyesinde City Walk, Bluewaters Adası, Port de La Mer ve Jumeira Bay Adası'ndaki Bulgari rezidanslarını geliştiren kentsel yaşam geliştiricisi.",
      highlights: [
        "Dubai'nin en seçkin özel adalarının (Jumeira Bay, Bluewaters) yaratıcısı",
        "City Walk Central Park ile yaya odaklı modern şehircilik",
        "Dubai kamu altyapısıyla doğrudan bütünleşme",
        "Alçak ve orta katlı rafine Avrupa mimari estetiği",
      ],
    },
    icd: {
      description: "Dubai Hükümeti'nin egemen yatırım fonu; dünyanın en uzun konsol köprüsü The Link'i barındıran One Za'abeel ve Atlantis The Royal'in doğrudan geliştiricisi.",
      highlights: [
        "Atlantis The Royal ve One Za'abeel'in sahibi ve ana geliştiricisi",
        "6 şeritli otoyol üzerinde 230 metrelik The Link konsol köprüsü",
        "Devlet sermayesi güvencesiyle en üst düzey güvenilirlik",
        "Michelin yıldızlı şef restoranlarına doğrudan erişimli rezidanslar",
      ],
    },
    dmcc: {
      description: "Jumeirah Lakes Towers (JLT) ve Uptown Dubai iş bölgesinin kamu kurumu ve ana geliştiricisi; Almas Tower ve 340 metrelik LEED Altın sertifikalı Uptown Tower'ın yaratıcısı.",
      highlights: [
        "80'den fazla yüksek kuleye ev sahipliği yapan JLT bölgesinin yöneticisi",
        "Uptown Dubai iş merkezi ve SO/ Uptown rezidanslarının geliştiricisi",
        "Financial Times tarafından 9 yıl üst üste dünyanın en iyi serbest bölgesi seçildi",
        "Kule altlarında entegre yüksek güvenlikli elmas ve altın kasaları",
      ],
    },
    "al-habtoor": {
      description: "50 yılı aşkın geçmişiyle BAE'nin en köklü holdinglerinden biri. Şeyh Zayed Yolu üzerinde dünyanın en yenilikçi konut kulelerinden Habtoor Tower'ı inşa ediyor.",
      highlights: [
        "Birleşik Arap Emirlikleri'nde 50 yılı aşkın inşaat liderliği",
        "Dubai Su Kanalı kıyısında dev Al Habtoor City kompleksinin yaratıcısı",
        "Yüksek konut kulelerinde yukarıdan aşağıya derin temel teknolojisinin öncüsü",
        "Borçsuz ve güçlü kurumsal bilanço",
      ],
    },
    "dubai-holding": {
      description: "Dubai Hükümeti'nin küresel yatırım grubu; Burj Al Arab Jumeirah, Emirates Towers ve Madinat Jumeirah Living gibi ulusal simgelerin yaratıcısı.",
      highlights: [
        "Modern Dubai'nin küresel simgesi Burj Al Arab'ın yaratıcısı (1999)",
        "Şeyh Zayed Yolu dönemini başlatan Emirates Towers ikiz kulelerinin geliştiricisi",
        "Burj Al Arab manzaralı seçkin Madinat Jumeirah Living projesinin geliştiricisi",
        "Nakheel ve Meraas'ın çatı devlet holdingi",
      ],
    },
    azizi: {
      description: "Azizi Riviera ve Azizi Venice gibi büyük su kenarı topluluklarıyla tanınan, ayrıca dünyanın en yüksek ikinci gökdeleni Burj Azizi'yi (725 m) inşa eden önde gelen özel geliştirici.",
      highlights: [
        "Dünyanın en yüksek 2. gökdeleni Burj Azizi'nin (725 m) geliştiricisi",
        "MBR City'de Riviera ve Dubai South'ta Venice su kenarı yaşam alanları",
        "Dubai genelinde teslim edilmiş ve yapım aşamasında 30.000'den fazla konut",
        "DLD emanet (escrow) hesap yönetmeliklerine tam uyum",
      ],
    },
    "select-group": {
      description: "2002 yılında kurulan ve merkezi Dubai Marina'da bulunan Select Group, Marina Gate, The Torch, 517 metrelik Six Senses Residences Dubai Marina ve Business Bay'deki Peninsula projeleriyle tanınan bölgenin önde gelen özel geliştiricilerindendir.",
      highlights: [
        "Dubai Marina ve Business Bay'de 20 yılı aşkın sahil kulesi deneyimi",
        "Marina Gate, The Torch ve 517 m Six Senses Residences Dubai Marina geliştiricisi",
        "Dubai Water Canal üzerindeki Peninsula ada projesinin ana geliştiricisi",
        "Güçlü kira getirileri (%6,8–%8,8) ve sürdürülebilir kiracı talebi",
      ],
    },
    "tiger-properties": {
      description: "1976 yılında kurulan ve 270'ten fazla projeyi tamamlayan köklü BAE inşaat grubu. Business Bay'de 532 metrelik Tiger Sky Tower projesini inşa ediyor.",
      highlights: [
        "BAE'de 45 yılı aşkın kesintisiz inşaat deneyimi (1976'dan beri)",
        "100 milyon fit kareyi aşan 270'ten fazla tamamlanmış konut ve ticari proje",
        "5 Guinness Dünya Rekorlu 532 metrelik Tiger Sky Tower geliştiricisi",
        "Kendi ana müteahhitlik şirketi ve yapı malzemesi üretim tesisleri",
      ],
    },
  },
  hi: {
    emaar: {
      description: "डाउनटाउन दुबई, बुर्ज खलीफा, दुबई मरीना और दुबई क्रीक हार्बर का निर्माण करने वाला प्रमुख सूचीबद्ध मास्टर डेवलपर। मास्टर-कम्युनिटी बुनियादी ढांचे और तरलता का वैश्विक मानक।",
      highlights: [
        "डाउनटाउन दुबई और दुनिया की सबसे ऊंची इमारत (बुर्ज खलीफा) का निर्माता",
        "यूएई में विदेशी खरीदारों के लिए फ्रीहोल्ड संपत्ति स्वामित्व का अग्रदूत",
        "2002 से दुनिया भर में 105,000 से अधिक आवासीय इकाइयां वितरित",
        "मध्य पूर्व में सर्वाधिक पुनर्विक्रय तरलता और बैंक बंधक स्वीकृति दर",
      ],
    },
    sobha: {
      description: "इन-हाउस बैकवर्ड इंटीग्रेशन के लिए प्रसिद्ध: शोभा अपने स्वयं के स्ट्रक्चरल जॉइनरी, डबल ग्लेज़िंग, इलेक्ट्रिकल नेटवर्क और फिनिश का निर्माण करती है।",
      highlights: [
        "बाहरी ठेकेदारों पर निर्भरता के बिना पूर्ण इन-हाउस निर्माण मॉडल",
        "प्रमुख मास्टर-कम्युनिटी: शोभा हार्टलैंड (8 मिलियन वर्ग फुट)",
        "दुबई हार्बर में प्रतिष्ठित टावर: शोभा सीहेवन",
        "कठोर जर्मन और ऑस्ट्रियाई निर्माण मानकों का पालन",
      ],
    },
    nakheel: {
      description: "दुबई सरकार का संस्थान जिसने पाम जुमेराह, पाम जेबेल अली और दुबई आइलैंड्स के माध्यम से दुबई की तटरेखा में 300 किलोमीटर से अधिक का विस्तार किया।",
      highlights: [
        "पाम जुमेराह और 50 मंजिला पाम टावर का मास्टर डेवलपर",
        "पाम जुमेराह से दोगुने आकार की पाम जेबेल अली मेगा परियोजना का पुनरारंभ",
        "अरब की खाड़ी में बेजोड़ तटीय भूमि बैंक",
        "दुबई होल्डिंग के माध्यम से प्रत्यक्ष सरकारी समर्थन",
      ],
    },
    omniyat: {
      description: "दुबई का अग्रणी वास्तुशिल्प कला डेवलपर, जो विशेष रूप से ज़हा हदीद और फोस्टर + पार्टनर्स जैसे प्रित्जकर पुरस्कार विजेताओं और डोर्चेस्टर कलेक्शन के साथ काम करता है।",
      highlights: [
        "उत्कृष्ट कृति: ज़हा हदीद द्वारा डिज़ाइन किया गया द ओपस",
        "विशेष डोर्चेस्टर कलेक्शन ब्रांडेड निवास (वन पाम, द लाना, वेला)",
        "निजी लिफ्ट फ़ोयर और सुपरयॉट बर्थ के साथ अति-कम घनत्व",
        "पाम जुमेराह पर 250 मिलियन AED से अधिक के कई रिकॉर्ड पेंटहाउस सौदे",
      ],
    },
    binghatti: {
      description: "विश्व प्रसिद्ध ऑटोमोबाइल और घड़ी ब्रांडों के साथ को-ब्रांडेड सुपर-टावरों का अग्रदूत: बुर्ज बिनघट्टी जैकब एंड कंपनी, मर्सिडीज-बेंज प्लेसेस और बुगाटी रेजिडेंस।",
      highlights: [
        "बुगाटी, मर्सिडीज-बेंज और जैकब एंड कंपनी के साथ वैश्विक साझेदारी",
        "बिजनेस बे और डाउनटाउन में उद्योग की सबसे तेज निर्माण गति",
        "कैंटिलीवर बालकनियों वाली विशिष्ट वास्तुशिल्प पहचान",
        "अंतर्राष्ट्रीय निवेशकों के बीच मजबूत पूंजी वृद्धि",
      ],
    },
    meraas: {
      description: "दुबई होल्डिंग का शहरी विकास प्रभाग जिसने सिटी वॉक, ब्लूवाटर्स आइलैंड, पोर्ट डी ला मेर और जुमेराह बे आइलैंड पर बुलगारी रेजिडेंस का निर्माण किया।",
      highlights: [
        "दुबई के सबसे विशिष्ट निजी द्वीपों (जुमेराह बे, ब्लूवाटर्स) का निर्माता",
        "सिटी वॉक में सेंट्रल पार्क के साथ पैदल-अनुकूल शहरी डिज़ाइन",
        "दुबई के सरकारी बुनियादी ढांचे के साथ सीधा एकीकरण",
        "प्रीमियम कम और मध्यम ऊंचाई वाली यूरोपीय वास्तुकला",
      ],
    },
    icd: {
      description: "दुबई सरकार का संप्रभु निवेश कोष, वन ज़ाबील (द लिंक कैंटिलीवर ब्रिज सहित) और अटलांटिस द रॉयल जैसी राष्ट्रीय इमारतों का प्रत्यक्ष डेवलपर और मालिक।",
      highlights: [
        "अटलांटिस द रॉयल और वन ज़ाबील का मालिक और मास्टर डेवलपर",
        "6-लेन राजमार्ग के ऊपर 230 मीटर लंबा 'द लिंक' कैंटिलीवर पुल",
        "संप्रभु सरकारी पूंजी द्वारा समर्थित सर्वोच्च विश्वसनीयता",
        "मिशेलिन-स्टार रेस्तरां तक सीधी पहुंच वाले लक्जरी निवास",
      ],
    },
    dmcc: {
      description: "जुमेराह लेक्स टावर्स (JLT) और अपटाउन दुबई का सरकारी प्राधिकरण और मास्टर डेवलपर, अलमास टावर और 340 मीटर ऊंचे LEED गोल्ड अपटाउन टावर का निर्माता।",
      highlights: [
        "80 से अधिक टावरों वाले JLT जिले का प्रबंधक",
        "अपटाउन दुबई और SO/ अपटाउन रेजिडेंस का डेवलपर",
        "लगातार 9 वर्षों तक विश्व का सर्वश्रेष्ठ फ्री ज़ोन",
        "टावरों के भीतर हीरे और सोने के व्यापार के लिए उच्च-सुरक्षा वॉल्ट",
      ],
    },
    "al-habtoor": {
      description: "50 से अधिक वर्षों के इतिहास वाला यूएई का अग्रणी समूह, जो वर्तमान में शेख जायद रोड पर विश्व के सबसे नवोन्मेषी आवासीय टावरों में से एक हबतूर टावर बना रहा है।",
      highlights: [
        "संयुक्त अरब अमीरात में 50 से अधिक वर्षों का निर्माण नेतृत्व",
        "दुबई वाटर कैनाल पर अल हबतूर सिटी का निर्माता",
        "आवासीय सुपरटावरों में टॉप-डाउन गहरी नींव तकनीक का अग्रदूत",
        "पूरी तरह से ऋण-मुक्त कॉर्पोरेट बैलेंस शीट",
      ],
    },
    "dubai-holding": {
      description: "दुबई सरकार का वैश्विक निवेश समूह, जिसने बुर्ज अल अरब जुमेराह, एमिरेट्स टावर्स और मदीनात जुमेराह लिविंग जैसे राष्ट्रीय प्रतीकों का निर्माण किया।",
      highlights: [
        "आधुनिक दुबई के वैश्विक प्रतीक बुर्ज अल अरब (1999) का निर्माता",
        "शेख जायद रोड युग की शुरुआत करने वाले एमिरेट्स टावर्स का डेवलपर",
        "बुर्ज अल अरब के दृश्य वाले मदीनात जुमेराह लिविंग का डेवलपर",
        "नखील और मिरास की संप्रभु मूल कंपनी",
      ],
    },
    azizi: {
      description: "यूएई का प्रमुख निजी मास्टर डेवलपर, अज़ीज़ी रिवेरा और अज़ीज़ी वेनिस जैसे समुदायों और दुनिया की दूसरी सबसे ऊंची इमारत बुर्ज अज़ीज़ी (725 मीटर) के निर्माण के लिए प्रसिद्ध।",
      highlights: [
        "दुनिया की दूसरी सबसे ऊंची इमारत बुर्ज अज़ीज़ी (725 मीटर) का डेवलपर",
        "MBR सिटी में रिवेरा और दुबई साउथ में वेनिस जल-तटीय समुदाय",
        "दुबई में 30,000 से अधिक वितरित और निर्माणाधीन आवासीय इकाइयां",
        "डीएलडी एस्क्रो खाता नियमों का पूर्ण अनुपालन",
      ],
    },
    "select-group": {
      description: "2002 में स्थापित और दुबई मरीना में मुख्यालय वाला Select Group क्षेत्र के प्रमुख निजी रियल एस्टेट डेवलपर्स में से एक है, जिसके पोर्टफोलियो में Marina Gate, The Torch, Six Senses Residences Dubai Marina (517 मी) और बिजनेस बे में Peninsula शामिल हैं।",
      highlights: [
        "दुबई मरीना और बिजनेस बे में 20+ वर्षों से प्रमुख वाटरफ्रंट टावरों का निर्माण",
        "Marina Gate, The Torch और 517 मी Six Senses Residences Dubai Marina का डेवलपर",
        "दुबई वाटर कैनाल पर Peninsula मास्टर कम्युनिटी का निर्माता",
        "मजबूत किराया रिटर्न (6.8%–8.8%) और निरंतर किरायेदार मांग",
      ],
    },
    "tiger-properties": {
      description: "1976 में स्थापित यूएई का प्रतिष्ठित निजी निर्माण समूह जिसने 270 से अधिक परियोजनाएं पूरी की हैं। वर्तमान में बिजनेस बे में 532 मीटर ऊंचा टाइगर स्काई टावर बना रहा है।",
      highlights: [
        "यूएई में 45 से अधिक वर्षों का निरंतर निर्माण इतिहास (1976 से)",
        "100 मिलियन वर्ग फुट से अधिक की 270+ पूर्ण परियोजनाएं",
        "5 गिनीज वर्ल्ड रिकॉर्ड वाले 532 मीटर टाइगर स्काई टावर का डेवलपर",
        "स्वयं की निर्माण कंपनी और भवन सामग्री उत्पादन सुविधाएं",
      ],
    },
  },
  ur: {
    emaar: {
      description: "ڈاؤن ٹاؤن دبئی، برج خلیفہ، دبئی مرینا اور دبئی کریک ہاربر کا خالق پبلک ماسٹر ڈویلپر۔ ماسٹر کمیونٹی انفراسٹرکچر اور ری سیل لیکویڈیٹی کا عالمی معیار۔",
      highlights: [
        "ڈاؤن ٹاؤن دبئی اور دنیا کے بلند ترین ٹاور (برج خلیفہ) کا معمار",
        "متحدہ عرب امارات میں غیر ملکیوں کے لیے فری ہولڈ ملکیت کا بانی",
        "2002 سے دنیا بھر میں 105,000 سے زائد رہائشی یونٹس کی حوالگی",
        "مشرق وسطیٰ میں سب سے زیادہ ری سیل لیکویڈیٹی اور بینک فنانسنگ منظوری",
      ],
    },
    sobha: {
      description: "اپنے منفرد ان ہاؤس بیک ورڈ انٹیگریشن ماڈل کے لیے مشہور: شوبا اپنی لکڑی، ڈبل گلیزنگ، الیکٹریکل نیٹ ورکس اور فنشنگ خود تیار کرتی ہے۔",
      highlights: [
        "مکمل ان ہاؤس ڈیزائن اور تعمیراتی ماڈل بغیر بیرونی ٹھیکیداروں کے",
        "نمایاں کمیونٹی: 8 ملین مربع فٹ پر مشتمل شوبا ہارٹ لینڈ",
        "دبئی ہاربر میں شاندار ساحلی ٹاور: شوبا سی ہیون",
        "سخت جرمن اور آسٹرین تعمیراتی معیار کی پابندی",
      ],
    },
    nakheel: {
      description: "حکومت دبئی کا خودمختار ادارہ جس نے پام جمیرہ، پام جبل علی اور دبئی آئی لینڈز کے ذریعے دبئی کے ساحل میں 300 کلومیٹر سے زائد کا اضافہ کیا۔",
      highlights: [
        "پام جمیرہ اور 50 منزلہ پام ٹاور کا ماسٹر ڈویلپر",
        "پام جمیرہ سے دوگنے رقبے کے پام جبل علی میگا پراجیکٹ کا دوبارہ آغاز",
        "خلیج عرب میں بے مثال ساحلی اراضی کا مالک",
        "دبئی ہولڈنگ کے ذریعے براہ راست حکومتی اور بنیادی ڈھانچے کی سرپرستی",
      ],
    },
    omniyat: {
      description: "دبئی کا صف اول کا آرکیٹیکچرل آرٹ ڈویلپر، جو خصوصی طور پر زہا حدید اور فوسٹر + پارٹنرز جیسے عالمی معماروں اور ڈورچیسٹر کلیکشن کے ساتھ کام کرتا ہے۔",
      highlights: [
        "شاہکار: زہا حدید کا ڈیزائن کردہ دی اوپس (The Opus)",
        "خصوصی ڈورچیسٹر کلیکشن برانڈڈ رہائش گاہیں (ون پام، دی لانا، ویلا)",
        "انتہائی کم گنجائش، نجی لفٹ لابیز اور سپر یاٹ برتھس",
        "پام جمیرہ پر 250 ملین درہم سے زائد کے متعدد ریکارڈ پینٹ ہاؤس سودے",
      ],
    },
    binghatti: {
      description: "عالمی لگژری آٹوموبائل اور واچ برانڈز کے ساتھ مشترکہ سپر ٹاورز کا بانی: برج بن غاطی جیکب اینڈ کمپنی، مرسڈیز بینز پلیسز اور بوگاٹی ریزیڈنسز۔",
      highlights: [
        "بوگاٹی، مرسڈیز بینز اور جیکب اینڈ کمپنی کے ساتھ عالمی شراکت داری",
        "بزنس بے اور ڈاؤن ٹاؤن میں تیز ترین تعمیراتی رفتار",
        "متحرک کینٹی لیور بالکونیوں والا منفرد تعمیراتی انداز",
        "عالمی سرمایہ کاروں میں تیز رفتار سرمائے کی نمو",
      ],
    },
    meraas: {
      description: "دبئی ہولڈنگ کا شہری طرز زندگی کا ذیلی ادارہ جس نے سٹی واک، بلو واٹرز آئی لینڈ، پورٹ ڈی لا میر اور جمیرہ بے آئی لینڈ پر بلغاری ریزیڈنسز تعمیر کیں۔",
      highlights: [
        "دبئی کے سب سے خصوصی نجی جزیروں (جمیرہ بے، بلو واٹرز) کا خالق",
        "سٹی واک میں سینٹرل پارک کے ساتھ پیدل چلنے والوں کے لیے مثالی منصوبہ بندی",
        "دبئی کے سرکاری انفراسٹرکچر کے ساتھ براہ راست انضمام",
        "اعلیٰ معیار کی کم اور درمیانی بلندی والی یورپی طرز کی عمارتیں",
      ],
    },
    icd: {
      description: "حکومت دبئی کا خودمختار سرمایہ کاری فنڈ، جو ون زعبيل (دی لنک کینٹی لیور برج سمیت) اور اٹلانٹس دی رائل جیسے قومی شاہکاروں کا براہ راست ڈویلپر ہے۔",
      highlights: [
        "اٹلانٹس دی رائل اور ون زعبيل کا مالک اور ماسٹر ڈویلپر",
        "6 لین ہائی وے کے اوپر 230 میٹر طویل دی لنک معلق پل",
        "حکومتی خودمختار سرمائے کی پشت پناہی سے اعلیٰ ترین اعتماد",
        "مشیلین اسٹار ریستورانوں تک براہ راست رسائی والی رہائش گاہیں",
      ],
    },
    dmcc: {
      description: "جمیرہ لیکس ٹاورز (JLT) اور اپ ٹاؤن دبئی کا سرکاری ادارہ اور ماسٹر ڈویلپر، الماس ٹاور اور 340 میٹر بلند LEED گولڈ اپ ٹاؤن ٹاور کا خالق۔",
      highlights: [
        "80 سے زائد بلند عمارتوں پر مشتمل JLT ڈسٹرکٹ کا منتظم",
        "اپ ٹاؤن دبئی اور SO/ اپ ٹاؤن ریزیڈنسز کا ڈویلپر",
        "فنانشل ٹائمز کی جانب سے مسلسل 9 سال دنیا کا بہترین فری زون قرار",
        "ٹاورز کے اندر ہیرے اور سونے کی تجارت کے لیے محفوظ والٹس",
      ],
    },
    "al-habtoor": {
      description: "50 سال سے زائد کی تاریخ رکھنے والا متحدہ عرب امارات کا معروف گروپ، جو شیخ زاید روڈ پر دنیا کے جدید ترین رہائشی ٹاورز میں سے ایک الحبتور ٹاور تعمیر کر رہا ہے۔",
      highlights: [
        "متحدہ عرب امارات میں 50 سال سے زائد کی تعمیراتی قیادت",
        "دبئی واٹر کینال پر الحبتور سٹی کمپلیکس کا خالق",
        "بلند رہائشی ٹاورز میں ٹاپ ڈاؤن گہری بنیادوں کی ٹیکنالوجی کا بانی",
        "قرض سے مکمل طور پر پاک مضبوط مالیاتی حیثیت",
      ],
    },
    "dubai-holding": {
      description: "حکومت دبئی کا عالمی خودمختار سرمایہ کاری گروپ، جو برج العرب جمیرہ، ایمریٹس ٹاورز اور مدینۃ جمیرہ لیونگ جیسے قومی نشانات کا خالق ہے۔",
      highlights: [
        "جدید دبئی کی عالمی علامت برج العرب (1999) کا خالق",
        "شیخ زاید روڈ کے دور کا آغاز کرنے والے ایمریٹس ٹاورز کا ڈویلپر",
        "برج العرب کے نظارے والی مدینۃ جمیرہ لیونگ کمیونٹی کا ڈویلپر",
        "نخیل اور مراس کی خودمختار بنیادی کمپنی",
      ],
    },
    azizi: {
      description: "متحدہ عرب امارات کا نمایاں نجی ماسٹر ڈویلپر، جو عزیزی رویرا، عزیزی وینس اور دنیا کی دوسری بلند ترین عمارت برج عزیزی (725 میٹر) کی تعمیر کے لیے مشہور ہے۔",
      highlights: [
        "دنیا کی دوسری بلند ترین عمارت برج عزیزی (725 میٹر) کا ڈویلپر",
        "MBR سٹی میں رویرا اور دبئی ساؤتھ میں وینس واٹر فرنٹ کمیونٹیز",
        "دبئی میں 30,000 سے زائد مکمل اور زیر تعمیر رہائشی یونٹس",
        "ڈی ایل ڈی ایسکرو اکاؤنٹ قوانین کی مکمل پابندی",
      ],
    },
    "select-group": {
      description: "2002 میں قائم اور دبئی مرینا میں ہیڈ کوارٹر کے ساتھ Select Group خطے کے سرکردہ نجی ڈویلپرز میں سے ایک ہے، جس کے منصوبوں میں Marina Gate، The Torch، Six Senses Residences Dubai Marina (517 میٹر) اور بزنس بے میں Peninsula شامل ہیں۔",
      highlights: [
        "دبئی مرینا اور بزنس بے میں 20 سال سے زائد عرصے سے واٹر فرنٹ ٹاورز کی تعمیر",
        "Marina Gate، The Torch اور 517 میٹر Six Senses Residences Dubai Marina کا ڈویلپر",
        "دبئی واٹر کینال پر Peninsula ماسٹر کمیونٹی کا خالق",
        "مضبوط کرایہ منافع (6.8%–8.8%) اور مستقل کرائے دار طلب",
      ],
    },
    "tiger-properties": {
      description: "1976 میں قائم ہونے والا متحدہ عرب امارات کا معروف نجی تعمیراتی گروپ جس نے 270 سے زائد منصوبے مکمل کیے ہیں۔ اس وقت بزنس بے میں 532 میٹر بلند ٹائیگر اسکائی ٹاور تعمیر کر رہا ہے۔",
      highlights: [
        "متحدہ عرب امارات میں 45 سال سے زائد کا مسلسل تعمیراتی تجربہ",
        "100 ملین مربع فٹ سے زائد کے 270 مکمل رہائشی و تجارتی منصوبے",
        "5 گنیز ورلڈ ریکارڈز کے حامل 532 میٹر ٹائیگر اسکائی ٹاور کا ڈویلپر",
        "اپنی تعمیراتی کمپنی اور تعمیراتی مواد کے کارخانے",
      ],
    },
  },
};
