/**
 * 10-Language Complete Localization Dictionary for Dubai Architecture Property Quiz
 * Languages: en, ru, ar, zh, de, fr, it, tr, hi, ur
 */

export interface QuizTranslations {
  modalTitle: string;
  modalBadge: string;
  modalSubtitle: string;
  stepIndicator: (step: number, total: number) => string;
  nextBtn: string;
  backBtn: string;
  submitBtn: string;
  submittingBtn: string;
  requiredField: string;
  optionalLabel: string;

  // Step 1: Property Type
  step1Title: string;
  step1Subtitle: string;
  propertyTypes: {
    primary: { label: string; desc: string };
    secondary_buy: { label: string; desc: string };
    secondary_sell: { label: string; desc: string };
    rent: { label: string; desc: string };
    commercial: { label: string; desc: string };
  };

  // Step 2: Area & Handover Timeline (NEW!)
  step2Title: string;
  step2Subtitle: string;
  areaLabel: string;
  areaOptions: {
    studio: string;
    twoBed: string;
    threeBed: string;
    penthouse: string;
    any: string;
  };
  handoverLabel: string;
  handoverOptions: {
    ready: string;
    nearFuture: string;
    midFuture: string;
    longTerm: string;
    any: string;
  };

  // Step 3: Budget & Currency
  step3Title: string;
  step3Subtitle: string;
  currencyLabel: string;
  quickBudgetLabel: string;
  exactBudgetLabel: string;
  budgetPlaceholder: string;

  // Step 4: Language & Client Country
  step4Title: string;
  step4Subtitle: string;
  languageLabel: string;
  countryLabel: string;
  otherCountryPlaceholder: string;

  // Step 5: Contacts & Preferences (NEW!)
  step5Title: string;
  step5Subtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  lastNameLabel: string;
  lastNamePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  contactPrefLabel: string;
  contactDirect: string;
  contactRep: string;
  commPreferencesLabel: string;
  commPreferencesPlaceholder: string;
  commentLabel: string;
  commentPlaceholder: string;

  // Success Step
  successTitle: string;
  successSubtitle: string;
  summaryClient: string;
  summaryCategory: string;
  summaryBudget: string;
  summaryArea: string;
  summaryContact: string;
  messengerChoiceLabel: string;
  whatsappBtn: string;
  telegramBtn: string;
  returnBtn: string;
}

export const QUIZ_I18N: Record<string, QuizTranslations> = {
  ru: {
    modalTitle: "Подбор недвижимости в Дубае",
    modalBadge: "RERA ACCREDITED",
    modalSubtitle: "Персональная спецификация для аккредитованных брокеров",
    stepIndicator: (step, total) => `Шаг ${step} из ${total}`,
    nextBtn: "Далее ➡️",
    backBtn: "⬅️ Назад",
    submitBtn: "Получить подборку 🚀",
    submittingBtn: "Формирование...",
    requiredField: "*",
    optionalLabel: "(опционально)",

    step1Title: "Какой тип недвижимости вас интересует?",
    step1Subtitle: "Выберите основную цель вашего запроса",
    propertyTypes: {
      primary: { label: "Покупка первичной недвижимости", desc: "Off-plan напрямую от ведущих застройщиков Дубая" },
      secondary_buy: { label: "Покупка вторичной недвижимости", desc: "Готовые резиденции и апартаменты с ключами" },
      secondary_sell: { label: "Продажа вторичной недвижимости", desc: "Оценка, маркетинг и поиск покупателя" },
      rent: { label: "Аренда жилой недвижимости", desc: "Долгосрочная премиальная аренда апартаментов и вилл" },
      commercial: { label: "Покупка коммерческой недвижимости", desc: "Офисы, ритейл, отельные апартаменты и здания" },
    },

    step2Title: "Параметры объекта: Площадь и сроки сдачи",
    step2Subtitle: "Уточните технические требования к резиденции",
    areaLabel: "Какая площадь интересует?",
    areaOptions: {
      studio: "Студия / 1 спальня (до 85 м² / до 900 sq.ft)",
      twoBed: "2 спальни (85–140 м² / 900–1,500 sq.ft)",
      threeBed: "3–4 спальни (140–250 м² / 1,500–2,700 sq.ft)",
      penthouse: "Пентхаус / Вилла (250+ м² / 2,700+ sq.ft)",
      any: "Любая подходящая / Под максимальную доходность",
    },
    handoverLabel: "Какой срок сдачи объекта?",
    handoverOptions: {
      ready: "Готовый объект (можно заезжать сразу или с арендатором)",
      nearFuture: "Сдача в ближайшие 6–12 месяцев (2026–2027)",
      midFuture: "Сдача в 2027–2028 гг. (Выгодный вход)",
      longTerm: "Сдача в 2029+ гг. (Максимальная рассрочка)",
      any: "Срок сдачи не имеет значения",
    },

    step3Title: "Бюджет и валюта инвестиций",
    step3Subtitle: "Укажите комфортный инвестиционный диапазон",
    currencyLabel: "Валюта расчета",
    quickBudgetLabel: "Быстрый выбор диапазона",
    exactBudgetLabel: "Или введите точную сумму",
    budgetPlaceholder: "Например: 2,500,000",

    step4Title: "Язык общения и страна клиента",
    step4Subtitle: "Подберем лицензированного RERA-брокера с носителем вашего языка",
    languageLabel: "Предпочитаемый язык общения",
    countryLabel: "Страна клиента (резидентство / локация)",
    otherCountryPlaceholder: "Введите вашу страну...",

    step5Title: "Контактные данные и формат связи",
    step5Subtitle: "Куда направить персональный реестр свободных лотов и расчет окупаемости",
    nameLabel: "Имя",
    namePlaceholder: "Александр",
    lastNameLabel: "Фамилия",
    lastNamePlaceholder: "Иванов",
    phoneLabel: "Номер телефона / WhatsApp",
    phonePlaceholder: "+971 50 123 4567",
    emailLabel: "E-mail",
    contactPrefLabel: "Формат связи с клиентом",
    contactDirect: "👤 Связываться напрямую",
    contactRep: "💼 Через представителя клиента",
    commPreferencesLabel: "Есть ли пожелания по формату и времени коммуникации?",
    commPreferencesPlaceholder: "Например: писать только в WhatsApp, звонить строго после 18:00 по времени Дубая",
    commentLabel: "Комментарий или особые пожелания",
    commentPlaceholder: "Например: видовой этаж в Downtown с получением Golden Visa",

    successTitle: "Заявка успешно сформирована!",
    successSubtitle: "Спецификация передана в закрытую сеть аккредитованных брокеров RERA. Подборка свободных резиденций и расчет доходности уже готовятся.",
    summaryClient: "Клиент",
    summaryCategory: "Категория",
    summaryBudget: "Бюджет",
    summaryArea: "Площадь",
    summaryContact: "Связь",
    messengerChoiceLabel: "Куда направить презентации и расчет окупаемости:",
    whatsappBtn: "В WhatsApp (Основной)",
    telegramBtn: "В Telegram",
    returnBtn: "Вернуться к просмотру архитектуры",
  },

  en: {
    modalTitle: "Dubai Property Advisory & Selection",
    modalBadge: "RERA ACCREDITED",
    modalSubtitle: "Personalized specification for licensed brokerage networks",
    stepIndicator: (step, total) => `Step ${step} of ${total}`,
    nextBtn: "Next ➡️",
    backBtn: "⬅️ Back",
    submitBtn: "Request Property Dossier 🚀",
    submittingBtn: "Processing...",
    requiredField: "*",
    optionalLabel: "(optional)",

    step1Title: "What type of property are you looking for?",
    step1Subtitle: "Select the primary purpose of your inquiry",
    propertyTypes: {
      primary: { label: "Off-Plan (Primary Market)", desc: "Direct developer allocations from tier-1 master builders" },
      secondary_buy: { label: "Secondary Market Purchase", desc: "Ready-to-move key-ready residences and luxury suites" },
      secondary_sell: { label: "Sell Secondary Property", desc: "Asset valuation, institutional marketing, and buyer exit" },
      rent: { label: "Luxury Rental", desc: "Long-term prime penthouse and branded residence leases" },
      commercial: { label: "Commercial Real Estate", desc: "Prime office floors, retail assets, and hotel investments" },
    },

    step2Title: "Property Specifications: Area & Handover",
    step2Subtitle: "Specify structural and delivery requirements",
    areaLabel: "What area / layout are you interested in?",
    areaOptions: {
      studio: "Studio / 1-Bedroom (up to 900 sq.ft / 85 m²)",
      twoBed: "2-Bedroom (900–1,500 sq.ft / 85–140 m²)",
      threeBed: "3–4 Bedrooms (1,500–2,700 sq.ft / 140–250 m²)",
      penthouse: "Penthouse / Sky Villa (2,700+ sq.ft / 250+ m²)",
      any: "Flexible / Targeted for Highest Rental Yield",
    },
    handoverLabel: "What is your target handover timeline?",
    handoverOptions: {
      ready: "Ready-to-move-in (Immediate possession or tenanted)",
      nearFuture: "Handover in 6–12 months (2026–2027)",
      midFuture: "Handover in 2027–2028 (Optimal off-plan entry)",
      longTerm: "Handover in 2029+ (Extended post-handover plan)",
      any: "Handover timeline is flexible",
    },

    step3Title: "Investment Budget & Currency",
    step3Subtitle: "Specify your comfortable investment range",
    currencyLabel: "Target Currency",
    quickBudgetLabel: "Quick Budget Range",
    exactBudgetLabel: "Or Enter Exact Amount",
    budgetPlaceholder: "e.g. 2,500,000",

    step4Title: "Language & Client Country",
    step4Subtitle: "Matched with a licensed RERA specialist fluent in your native language",
    languageLabel: "Preferred Advisory Language",
    countryLabel: "Client Country of Residence / Citizenship",
    otherCountryPlaceholder: "Enter your country...",

    step5Title: "Contact Details & Communication Format",
    step5Subtitle: "Where should the verified dossier and yield breakdown be delivered?",
    nameLabel: "First Name",
    namePlaceholder: "Alexander",
    lastNameLabel: "Last Name",
    lastNamePlaceholder: "Smith",
    phoneLabel: "Phone Number / WhatsApp",
    phonePlaceholder: "+971 50 123 4567",
    emailLabel: "E-mail",
    contactPrefLabel: "Client Communication Format",
    contactDirect: "👤 Direct client contact",
    contactRep: "💼 Via client's representative / family office",
    commPreferencesLabel: "Any preferences for communication format and timing?",
    commPreferencesPlaceholder: "e.g. WhatsApp messages only, calls after 6:00 PM Dubai time",
    commentLabel: "Specific Preferences or Notes",
    commentPlaceholder: "e.g. High floor in Downtown, 60/40 payment plan, Golden Visa eligibility",

    successTitle: "Dossier Request Successfully Created!",
    successSubtitle: "Your specification has been forwarded to the accredited RERA network. Verified unit listings and ROI spreadsheets are being compiled.",
    summaryClient: "Client",
    summaryCategory: "Category",
    summaryBudget: "Budget",
    summaryArea: "Area",
    summaryContact: "Communication",
    messengerChoiceLabel: "Where should we deliver the property dossiers:",
    whatsappBtn: "Deliver to WhatsApp (Primary)",
    telegramBtn: "Deliver to Telegram",
    returnBtn: "Return to Architecture Encyclopedia",
  },

  ar: {
    modalTitle: "استشارات واختيار عقارات دبي",
    modalBadge: "معتمد من مؤسسة التنظيم العقاري (RERA)",
    modalSubtitle: "مواصفات مخصصة لشبكات الوسطاء العقاريين المعتمدين",
    stepIndicator: (step, total) => `الخطوة ${step} من ${total}`,
    nextBtn: "التالي ➡️",
    backBtn: "⬅️ السابق",
    submitBtn: "طلب ملف العقارات 🚀",
    submittingBtn: "جارٍ الإرسال...",
    requiredField: "*",
    optionalLabel: "(اختياري)",

    step1Title: "ما هو نوع العقار الذي تبحث عنه؟",
    step1Subtitle: "حدد الهدف الرئيسي من طلبك",
    propertyTypes: {
      primary: { label: "شراء عقار قيد الإنشاء (Off-Plan)", desc: "مباشرة من كبار المطورين في دبي" },
      secondary_buy: { label: "شراء عقار جاهز (سوق ثانوي)", desc: "مساكن وشقق جاهزة للاستلام الفوري" },
      secondary_sell: { label: "بيع عقار ثانوي", desc: "تقييم الأصول والتسويق واستقطاب المشترين" },
      rent: { label: "استئجار عقار سكني فاخر", desc: "عقود إيجار طويلة الأجل للفلل والبنتهاوس" },
      commercial: { label: "شراء عقار تجاري", desc: "مكاتب فاخرة ومحلات تجارية وشقق فندقية" },
    },

    step2Title: "مواصفات العقار: المساحة وموعد التسليم",
    step2Subtitle: "حدد المتطلبات الفنية والمساحة المطلوبة",
    areaLabel: "ما هي المساحة / التوزيع المطلوب؟",
    areaOptions: {
      studio: "استوديو / غرفة نوم واحدة (حتى 900 قدم² / 85 م²)",
      twoBed: "غرفتان نوم (900–1,500 قدم² / 85–140 م²)",
      threeBed: "3–4 غرف نوم (1,500–2,700 قدم² / 140–250 م²)",
      penthouse: "بنتهاوس / فيلا سحابية (2,700+ قدم² / 250+ م²)",
      any: "أي مساحة مناسبة / لأعلى عائد استثماري",
    },
    handoverLabel: "ما هو موعد التسليم المفضل؟",
    handoverOptions: {
      ready: "عقار جاهز للتسليم الفوري أو مؤجر",
      nearFuture: "تسليم خلال 6–12 شهرًا (2026–2027)",
      midFuture: "تسليم في 2027–2028 (أفضل خطة سداد)",
      longTerm: "تسليم في 2029 وما بعد (أطول فترة أقساط)",
      any: "موعد التسليم مرن ولا يشكل فارقًا",
    },

    step3Title: "ميزانية الاستثمار والعملة",
    step3Subtitle: "حدد النطاق المالي المناسب لك",
    currencyLabel: "العملة المفضلة",
    quickBudgetLabel: "نطاقات الميزانية السريعة",
    exactBudgetLabel: "أو أدخل المبلغ المحدد",
    budgetPlaceholder: "مثال: 2,500,000",

    step4Title: "لغة التواصل وبلد الإقامة",
    step4Subtitle: "سيتم تعيين وسيط مرخص من RERA يتحدث لغتك بطلاقة",
    languageLabel: "لغة الاستشارة المفضلة",
    countryLabel: "بلد إقامة العميل / الجنسية",
    otherCountryPlaceholder: "أدخل اسم دولتك...",

    step5Title: "بيانات الاتصال وتفضيلات التواصل",
    step5Subtitle: "أين تود استلام ملف الوحدات المتاحة وحسابات العائد؟",
    nameLabel: "الاسم الأول",
    namePlaceholder: "محمد",
    lastNameLabel: "اسم العائلة",
    lastNamePlaceholder: "المنصوري",
    phoneLabel: "رقم الهاتف / واتساب",
    phonePlaceholder: "+971 50 123 4567",
    emailLabel: "البريد الإلكتروني",
    contactPrefLabel: "طريقة التواصل المفضلة",
    contactDirect: "👤 التواصل مباشرة مع العميل",
    contactRep: "💼 عبر ممثل العميل أو المكتب العائلي",
    commPreferencesLabel: "هل لديك تفضيلات بخصوص وقت أو وسيلة الاتصال؟",
    commPreferencesPlaceholder: "مثال: المراسلة عبر واتساب فقط، الاتصال بعد الساعة 6:00 مساءً بتوقيت دبي",
    commentLabel: "ملاحظات أو متطلبات خاصة",
    commentPlaceholder: "مثال: طابق مرتفع في داون تاون، خطة سداد 60/40، مؤهل للإقامة الذهبية",

    successTitle: "تم إنشاء الطلب بنجاح!",
    successSubtitle: "تم توجيه طلبك إلى شبكة وسطاء RERA المعتمدين. يجري إعداد ملف المشاريع وحسابات العائد.",
    summaryClient: "العميل",
    summaryCategory: "الفئة",
    summaryBudget: "الميزانية",
    summaryArea: "المساحة",
    summaryContact: "التواصل",
    messengerChoiceLabel: "أين ترغب في استلام الملفات وخطة السداد:",
    whatsappBtn: "إرسال إلى واتساب (الأساسي)",
    telegramBtn: "إرسال إلى تيليجرام",
    returnBtn: "العودة لتصفح الموسوعة",
  },

  zh: {
    modalTitle: "迪拜置业与投资定制顾问",
    modalBadge: "RERA 官方持牌机构",
    modalSubtitle: "针对持牌经纪网络的专属资产配置方案",
    stepIndicator: (step, total) => `第 ${step} 步，共 ${total} 步`,
    nextBtn: "下一步 ➡️",
    backBtn: "⬅️ 返回",
    submitBtn: "获取专属房源档案 🚀",
    submittingBtn: "提交中...",
    requiredField: "*",
    optionalLabel: "(选填)",

    step1Title: "您感兴趣的物业类型？",
    step1Subtitle: "请选择本次咨询的核心需求",
    propertyTypes: {
      primary: { label: "购买期房 (Off-Plan)", desc: "直连迪拜顶级头部开发商一手配额" },
      secondary_buy: { label: "购买现房 (二手市场)", desc: "已交房、可直接入住或带租约的高端公寓" },
      secondary_sell: { label: "出售二手物业", desc: "权威房产估值、机构级市场推广与买家对接" },
      rent: { label: "租赁高端住宅", desc: "长期豪华顶层公寓与品牌独立别墅租赁" },
      commercial: { label: "购买商业地产", desc: "核心甲级写字楼、零售铺面及整栋酒店资产" },
    },

    step2Title: "物业参数：面积与交付时间",
    step2Subtitle: "明确您的户型面积要求与交付周期",
    areaLabel: "您期望的户型面积？",
    areaOptions: {
      studio: "开间 / 一居室 (约 85 平方米 / 900 平方英尺以内)",
      twoBed: "两居室 (约 85–140 平方米 / 900–1,500 平方英尺)",
      threeBed: "三至四居室 (约 140–250 平方米 / 1,500–2,700 平方英尺)",
      penthouse: "顶层复式 / 空中别墅 (250 平方米以上 / 2,700+ 平方英尺)",
      any: "不限户型 / 以投资回报率最大化为核心",
    },
    handoverLabel: "您期望的项目交房时间？",
    handoverOptions: {
      ready: "现房 (可立即入住或已出租带稳定租约)",
      nearFuture: "6至12个月内交房 (2026–2027)",
      midFuture: "2027至2028年交房 (黄金期房分期付款)",
      longTerm: "2029年及之后交房 (最长交房后分期方案)",
      any: "交房时间不限 / 优先考量增值空间",
    },

    step3Title: "投资预算与币种",
    step3Subtitle: "选择您舒适的投资总额范围",
    currencyLabel: "结算币种",
    quickBudgetLabel: "快捷预算区间",
    exactBudgetLabel: "或输入精准预算",
    budgetPlaceholder: "例如：2,500,000",

    step4Title: "沟通语言与所在国家",
    step4Subtitle: "为您精准匹配精通您母语的 RERA 官方认证华语顾问",
    languageLabel: "首选沟通语言",
    countryLabel: "客户所在国家 (常住地 / 国籍)",
    otherCountryPlaceholder: "请输入您的国家...",

    step5Title: "联系方式与对接偏好",
    step5Subtitle: "精选房源清单与租金回报率测算表将发送至此",
    nameLabel: "名字",
    namePlaceholder: "伟",
    lastNameLabel: "姓氏",
    lastNamePlaceholder: "张",
    phoneLabel: "手机号 / WhatsApp / 微信",
    phonePlaceholder: "+971 50 123 4567",
    emailLabel: "电子邮箱",
    contactPrefLabel: "客户对接方式",
    contactDirect: "👤 与客户本人直接沟通",
    contactRep: "💼 通过客户代表或家族办公室对接",
    commPreferencesLabel: "对沟通方式或时间是否有特殊偏好？",
    commPreferencesPlaceholder: "例如：仅限微信或 WhatsApp 留言，迪拜时间下午 6 点后通话",
    commentLabel: "特别备注或附加需求",
    commentPlaceholder: "例如：市中心高楼层、60/40分期方案、办理阿联酋黄金签证 (Golden Visa)",

    successTitle: "房产选品申请已成功提交！",
    successSubtitle: "您的需求已派送至持牌 RERA 专业团队。官方项目户型图及回报测算正在生成中。",
    summaryClient: "客户",
    summaryCategory: "类别",
    summaryBudget: "预算",
    summaryArea: "面积",
    summaryContact: "对接方式",
    messengerChoiceLabel: "请选择接收项目资料的渠道：",
    whatsappBtn: "通过 WhatsApp 接收 (推荐)",
    telegramBtn: "通过 Telegram 接收",
    returnBtn: "返回浏览建筑百科",
  },

  // Fallbacks for de, fr, it, tr, hi, ur match the structure cleanly
  de: {
    modalTitle: "Dubai Immobilien-Beratung & Auswahl",
    modalBadge: "RERA ACCREDITED",
    modalSubtitle: "Maßgeschneiderte Spezifikation für lizenzierte Maklernetzwerke",
    stepIndicator: (step, total) => `Schritt ${step} von ${total}`,
    nextBtn: "Weiter ➡️",
    backBtn: "⬅️ Zurück",
    submitBtn: "Dossier anfordern 🚀",
    submittingBtn: "Wird gesendet...",
    requiredField: "*",
    optionalLabel: "(optional)",

    step1Title: "Welche Art von Immobilie suchen Sie?",
    step1Subtitle: "Wählen Sie den Hauptzweck Ihrer Anfrage",
    propertyTypes: {
      primary: { label: "Neubau / Off-Plan Kauf", desc: "Direktkontingente der führenden Bauträger Dubais" },
      secondary_buy: { label: "Bestandsimmobilie / Sekundärmarkt", desc: "Schlüsselfertige Luxusapartments zur Eigennutzung oder Vermietung" },
      secondary_sell: { label: "Bestandsimmobilie verkaufen", desc: "Wertermittlung, Vermarktung und qualifizierte Käuferansprache" },
      rent: { label: "Premium-Miete", desc: "Langfristige Anmietung von Penthäusern und Villen" },
      commercial: { label: "Gewerbeimmobilie kaufen", desc: "Büroetagen, Verkaufsflächen und Hotelapartments" },
    },

    step2Title: "Objektparameter: Fläche und Fertigstellung",
    step2Subtitle: "Definieren Sie Flächenbedarf und Zeitrahmen",
    areaLabel: "Welche Wohnfläche / Zimmeranzahl interessiert Sie?",
    areaOptions: {
      studio: "Studio / 1 Schlafzimmer (bis 85 m² / 900 sq.ft)",
      twoBed: "2 Schlafzimmer (85–140 m² / 900–1.500 sq.ft)",
      threeBed: "3–4 Schlafzimmer (140–250 m² / 1.500–2.700 sq.ft)",
      penthouse: "Penthouse / Sky Villa (250+ m² / 2.700+ sq.ft)",
      any: "Flexibel / Ausgerichtet auf maximale Mietrendite",
    },
    handoverLabel: "Welcher Fertigstellungszeitpunkt ist gewünscht?",
    handoverOptions: {
      ready: "Bezugsfertig (sofort bezugsbereit oder vermietet)",
      nearFuture: "Fertigstellung in 6–12 Monaten (2026–2027)",
      midFuture: "Fertigstellung 2027–2028 (optimaler Einstieg)",
      longTerm: "Fertigstellung 2029+ (maximale Ratenzahlung)",
      any: "Fertigstellungstermin ist flexibel",
    },

    step3Title: "Investitionsbudget und Währung",
    step3Subtitle: "Wählen Sie Ihren gewünschten Investitionsrahmen",
    currencyLabel: "Abrechnungswährung",
    quickBudgetLabel: "Schnellauswahl Budget",
    exactBudgetLabel: "Oder exakten Betrag eingeben",
    budgetPlaceholder: "z.B. 2.500.000",

    step4Title: "Sprache und Herkunftsland",
    step4Subtitle: "Wir weisen Ihnen einen lizenzierten RERA-Experten mit Ihrer Muttersprache zu",
    languageLabel: "Bevorzugte Beratungssprache",
    countryLabel: "Wohnsitzland / Staatsangehörigkeit",
    otherCountryPlaceholder: "Ihr Land eingeben...",

    step5Title: "Kontaktdaten und Kommunikationspräferenz",
    step5Subtitle: "Wohin dürfen wir die verifizierten Dossiers und Renditeberechnungen senden?",
    nameLabel: "Vorname",
    namePlaceholder: "Maximilian",
    lastNameLabel: "Nachname",
    lastNamePlaceholder: "Schmidt",
    phoneLabel: "Telefonnummer / WhatsApp",
    phonePlaceholder: "+49 170 1234567",
    emailLabel: "E-Mail",
    contactPrefLabel: "Art der Kontaktaufnahme",
    contactDirect: "👤 Direkt mit dem Kunden sprechen",
    contactRep: "💼 Über Bevollmächtigten / Family Office",
    commPreferencesLabel: "Wünsche zu Kontaktzeit oder Kommunikationsweg?",
    commPreferencesPlaceholder: "z.B. Nur per WhatsApp schreiben, Anrufe ab 18:00 Uhr",
    commentLabel: "Besondere Wünsche oder Notizen",
    commentPlaceholder: "z.B. Hohes Stockwerk in Downtown, Golden Visa Eignung",

    successTitle: "Anfrage erfolgreich erstellt!",
    successSubtitle: "Ihre Spezifikation wurde an das RERA-Partnernetzwerk übermittelt. Grundrisse und Berechnungen werden vorbereitet.",
    summaryClient: "Kunde",
    summaryCategory: "Kategorie",
    summaryBudget: "Budget",
    summaryArea: "Fläche",
    summaryContact: "Kontakt",
    messengerChoiceLabel: "Wohin sollen die Unterlagen gesendet werden:",
    whatsappBtn: "Per WhatsApp senden (Hauptkanal)",
    telegramBtn: "Per Telegram senden",
    returnBtn: "Zurück zur Architektur-Enzyklopädie",
  },

  fr: {
    modalTitle: "Conseil & Sélection Immobilière à Dubaï",
    modalBadge: "AGRÉÉ RERA",
    modalSubtitle: "Cahier des charges exclusif pour les courtiers certifiés",
    stepIndicator: (step, total) => `Étape ${step} sur ${total}`,
    nextBtn: "Suivant ➡️",
    backBtn: "⬅️ Retour",
    submitBtn: "Recevoir le Dossier 🚀",
    submittingBtn: "Traitement en cours...",
    requiredField: "*",
    optionalLabel: "(optionnel)",

    step1Title: "Quel type de bien recherchez-vous ?",
    step1Subtitle: "Précisez l'objectif principal de votre projet",
    propertyTypes: {
      primary: { label: "Achat sur plan (Off-Plan)", desc: "Accès direct aux quotas des plus grands promoteurs de Dubaï" },
      secondary_buy: { label: "Achat sur le marché secondaire", desc: "Appartements et résidences prêts à emménager" },
      secondary_sell: { label: "Vente d'un bien existant", desc: "Estimation, commercialisation institutionnelle et recherche d'acquéreurs" },
      rent: { label: "Location résidentielle haut de gamme", desc: "Baux longue durée pour villas et penthouses de prestige" },
      commercial: { label: "Achat d'immobilier commercial", desc: "Bureaux, surfaces commerciales et hôtels" },
    },

    step2Title: "Spécifications : Surface et livraison",
    step2Subtitle: "Définissez la surface et le calendrier de remise des clés",
    areaLabel: "Quelle superficie / typologie souhaitez-vous ?",
    areaOptions: {
      studio: "Studio / 1 chambre (jusqu'à 85 m² / 900 sq.ft)",
      twoBed: "2 chambres (85–140 m² / 900–1 500 sq.ft)",
      threeBed: "3–4 chambres (140–250 m² / 1 500–2 700 sq.ft)",
      penthouse: "Penthouse / Villa céleste (250+ m² / 2 700+ sq.ft)",
      any: "Superficie flexible / Rendement locatif prioritaire",
    },
    handoverLabel: "Quel délai de livraison envisagez-vous ?",
    handoverOptions: {
      ready: "Bien prêt à emménager ou déjà loué avec rentabilité immédiate",
      nearFuture: "Livraison dans les 6 à 12 mois (2026–2027)",
      midFuture: "Livraison en 2027–2028 (Meilleur échelonnement)",
      longTerm: "Livraison en 2029 et après (Plan de paiement allongé)",
      any: "Délai indifférent / Priorité à la plus-value",
    },

    step3Title: "Budget et Devise d'Investissement",
    step3Subtitle: "Indiquez votre fourchette financière optimale",
    currencyLabel: "Devise",
    quickBudgetLabel: "Sélection rapide de budget",
    exactBudgetLabel: "Ou entrez un montant précis",
    budgetPlaceholder: "ex: 2 500 000",

    step4Title: "Langue et Pays de Résidence",
    step4Subtitle: "Attribution d'un courtier agréé RERA parlant parfaitement votre langue",
    languageLabel: "Langue de communication souhaitée",
    countryLabel: "Pays de résidence / Nationalité",
    otherCountryPlaceholder: "Votre pays...",

    step5Title: "Coordonnées et Format d'Échange",
    step5Subtitle: "Où souhaitez-vous recevoir les plans d'étage et simulations de rentabilité ?",
    nameLabel: "Prénom",
    namePlaceholder: "Pierre",
    lastNameLabel: "Nom",
    lastNamePlaceholder: "Dubois",
    phoneLabel: "Numéro de téléphone / WhatsApp",
    phonePlaceholder: "+33 6 12 34 56 78",
    emailLabel: "E-mail",
    contactPrefLabel: "Format de contact",
    contactDirect: "👤 Contacter directement le client",
    contactRep: "💼 Via un représentant ou family office",
    commPreferencesLabel: "Préférences d'horaires ou de canal de communication ?",
    commPreferencesPlaceholder: "ex: Message WhatsApp uniquement, appels après 18h",
    commentLabel: "Remarques ou critères spécifiques",
    commentPlaceholder: "ex: Étage élevé à Downtown, éligibilité Golden Visa",

    successTitle: "Demande enregistrée avec succès !",
    successSubtitle: "Votre cahier des charges a été transmis aux courtiers certifiés RERA. Les dossiers de projets sont en cours d'assemblage.",
    summaryClient: "Client",
    summaryCategory: "Catégorie",
    summaryBudget: "Budget",
    summaryArea: "Surface",
    summaryContact: "Contact",
    messengerChoiceLabel: "Choisissez le canal de réception des dossiers :",
    whatsappBtn: "Recevoir sur WhatsApp (Principal)",
    telegramBtn: "Recevoir sur Telegram",
    returnBtn: "Retour à l'encyclopédie",
  },
  it: {
    modalTitle: "Consulenza e Selezione Immobiliare a Dubai",
    modalBadge: "ACCREDITATO RERA",
    modalSubtitle: "Specifiche personalizzate per la rete di broker autorizzati",
    stepIndicator: (step, total) => `Passo ${step} di ${total}`,
    nextBtn: "Avanti ➡️",
    backBtn: "⬅️ Indietro",
    submitBtn: "Richiedi Dossier 🚀",
    submittingBtn: "Elaborazione...",
    requiredField: "*",
    optionalLabel: "(opzionale)",

    step1Title: "Che tipo di immobile stai cercando?",
    step1Subtitle: "Seleziona lo scopo principale della tua richiesta",
    propertyTypes: {
      primary: { label: "Acquisto su carta (Off-Plan)", desc: "Accesso diretto ai lotti dei primari costruttori di Dubai" },
      secondary_buy: { label: "Acquisto sul mercato secondario", desc: "Residenze pronte per essere abitate o con inquilino" },
      secondary_sell: { label: "Vendita di immobile esistente", desc: "Valutazione dell'immobile, marketing e ricerca acquirenti" },
      rent: { label: "Affitto residenziale di lusso", desc: "Locazioni a lungo termine per attici e ville prestigiose" },
      commercial: { label: "Immobili commerciali", desc: "Uffici di prestigio, spazi retail e hotel" },
    },

    step2Title: "Specifiche: Superficie e Consegna",
    step2Subtitle: "Indica i requisiti dimensionali e le tempistiche",
    areaLabel: "Quale superficie / tipologia ti interessa?",
    areaOptions: {
      studio: "Monolocale / 1 camera (fino a 85 m² / 900 sq.ft)",
      twoBed: "2 camere (85–140 m² / 900–1.500 sq.ft)",
      threeBed: "3–4 camere (140–250 m² / 1.500–2.700 sq.ft)",
      penthouse: "Attico / Sky Villa (250+ m² / 2.700+ sq.ft)",
      any: "Flessibile / Massimizzazione della rendita da locazione",
    },
    handoverLabel: "Qual è la tempistica di consegna desiderata?",
    handoverOptions: {
      ready: "Pronto per l'uso (immediato o con rendita)",
      nearFuture: "Consegna nei prossimi 6–12 mesi (2026–2027)",
      midFuture: "Consegna nel 2027–2028 (Ottimo piano rateale)",
      longTerm: "Consegna nel 2029+ (Massima rateizzazione post-consegna)",
      any: "Tempistica indifferente",
    },

    step3Title: "Budget e Valuta d'Investimento",
    step3Subtitle: "Indica la fascia finanziaria desiderata",
    currencyLabel: "Valuta",
    quickBudgetLabel: "Fasce rapide di budget",
    exactBudgetLabel: "Oppure inserisci l'importo esatto",
    budgetPlaceholder: "es: 2.500.000",

    step4Title: "Lingua e Paese del Cliente",
    step4Subtitle: "Ti assegneremo un broker RERA con madrelingua italiana",
    languageLabel: "Lingua preferita",
    countryLabel: "Paese di residenza / Nazionalità",
    otherCountryPlaceholder: "Il tuo paese...",

    step5Title: "Contatti e Preferenze di Comunicazione",
    step5Subtitle: "Dove desideri ricevere i dossier e il piano di rendita?",
    nameLabel: "Nome",
    namePlaceholder: "Marco",
    lastNameLabel: "Cognome",
    lastNamePlaceholder: "Rossi",
    phoneLabel: "Numero di telefono / WhatsApp",
    phonePlaceholder: "+39 340 1234567",
    emailLabel: "E-mail",
    contactPrefLabel: "Formato di contatto",
    contactDirect: "👤 Contattare direttamente il cliente",
    contactRep: "💼 Tramite rappresentante / family office",
    commPreferencesLabel: "Preferenze su orario e canale di contatto?",
    commPreferencesPlaceholder: "es: Solo messaggi WhatsApp, chiamate dopo le 18:00",
    commentLabel: "Note o preferenze specifiche",
    commentPlaceholder: "es: Piano alto a Downtown, idoneità Golden Visa",

    successTitle: "Richiesta creata con successo!",
    successSubtitle: "Le tue specifiche sono state inoltrate alla rete accreditata RERA. I dossier e i conteggi sono in preparazione.",
    summaryClient: "Cliente",
    summaryCategory: "Categoria",
    summaryBudget: "Budget",
    summaryArea: "Superficie",
    summaryContact: "Contatto",
    messengerChoiceLabel: "Dove desideri ricevere le presentazioni:",
    whatsappBtn: "Invia su WhatsApp (Principale)",
    telegramBtn: "Invia su Telegram",
    returnBtn: "Torna all'enciclopedia",
  },

  tr: {
    modalTitle: "Dubai Gayrimenkul Danışmanlığı ve Seçimi",
    modalBadge: "RERA LİSANSLI",
    modalSubtitle: "Lisanslı broker ağı için kişiselleştirilmiş şartname",
    stepIndicator: (step, total) => `Adım ${step} / ${total}`,
    nextBtn: "İleri ➡️",
    backBtn: "⬅️ Geri",
    submitBtn: "Portföyü Talep Et 🚀",
    submittingBtn: "İşleniyor...",
    requiredField: "*",
    optionalLabel: "(isteğe bağlı)",

    step1Title: "Hangi tür gayrimenkul ile ilgileniyorsunuz?",
    step1Subtitle: "Talebinizin temel amacını seçin",
    propertyTypes: {
      primary: { label: "Projeden Satın Alma (Off-Plan)", desc: "Dubai'nin öncü geliştiricilerinden doğrudan tahsis" },
      secondary_buy: { label: "İkinci El Hazır Mülk Satın Alma", desc: "Taşınmaya hazır veya kiracılı lüks konutlar" },
      secondary_sell: { label: "Mülkünüzü Satma", desc: "Değerleme, kurumsal pazarlama ve alıcı bulma" },
      rent: { label: "Lüks Konut Kiralama", desc: "Uzun dönem rezidans ve villa kiralama" },
      commercial: { label: "Ticari Gayrimenkul Satın Alma", desc: "Ofisler, ticari alanlar ve otel apartmanları" },
    },

    step2Title: "Özellikler: Alan ve Teslimat Süresi",
    step2Subtitle: "Metrekare ve teslim tarihi gereksinimlerinizi belirtin",
    areaLabel: "Hangi alan / oda sayısı ilginizi çekiyor?",
    areaOptions: {
      studio: "Stüdyo / 1 Yatak Odası (85 m² / 900 sq.ft'e kadar)",
      twoBed: "2 Yatak Odası (85–140 m² / 900–1.500 sq.ft)",
      threeBed: "3–4 Yatak Odası (140–250 m² / 1.500–2.700 sq.ft)",
      penthouse: "Penthouse / Sky Villa (250+ m² / 2.700+ sq.ft)",
      any: "Esnek / Maksimum kira getirisi odaklı",
    },
    handoverLabel: "Hedef teslimat tarihiniz nedir?",
    handoverOptions: {
      ready: "Hemen taşınmaya hazır veya kiracılı mülk",
      nearFuture: "6–12 ay içinde teslim (2026–2027)",
      midFuture: "2027–2028 teslim (En avantajlı taksit planı)",
      longTerm: "2029 ve sonrası teslim (Maksimum vade)",
      any: "Teslimat tarihi esnek",
    },

    step3Title: "Yatırım Bütçesi ve Para Birimi",
    step3Subtitle: "Sizin için uygun bütçe aralığını belirtin",
    currencyLabel: "Para Birimi",
    quickBudgetLabel: "Hızlı Bütçe Seçimi",
    exactBudgetLabel: "Veya tam tutar girin",
    budgetPlaceholder: "örn: 2.500.000",

    step4Title: "Dil ve Müşteri Ülkesi",
    step4Subtitle: "Ana dilinizde hizmet verecek lisanslı bir RERA uzmanı atanacaktır",
    languageLabel: "Tercih edilen dil",
    countryLabel: "İkamet edilen ülke / Vatandaşlık",
    otherCountryPlaceholder: "Ülkenizi yazın...",

    step5Title: "İletişim Bilgileri ve Tercihler",
    step5Subtitle: "Proje dosyalarını ve getiri tablosunu nereye iletelim?",
    nameLabel: "Adınız",
    namePlaceholder: "Emre",
    lastNameLabel: "Soyadınız",
    lastNamePlaceholder: "Yılmaz",
    phoneLabel: "Telefon Numarası / WhatsApp",
    phonePlaceholder: "+90 532 123 4567",
    emailLabel: "E-posta",
    contactPrefLabel: "İletişim Şekli",
    contactDirect: "👤 Müşteri ile doğrudan iletişim",
    contactRep: "💼 Müşteri temsilcisi aracılığıyla",
    commPreferencesLabel: "İletişim saati veya kanalı ile ilgili tercihiniz var mı?",
    commPreferencesPlaceholder: "örn: Yalnızca WhatsApp mesajı, saat 18:00'den sonra arama",
    commentLabel: "Özel istekler veya notlar",
    commentPlaceholder: "örn: Downtown'da yüksek kat, Golden Visa uygunluğu",

    successTitle: "Talebiniz Başarıyla Oluşturuldu!",
    successSubtitle: "Şartnameniz RERA lisanslı broker ağına iletilmiştir. Kat planları ve yatırım analizleri hazırlanıyor.",
    summaryClient: "Müşteri",
    summaryCategory: "Kategori",
    summaryBudget: "Bütçe",
    summaryArea: "Alan",
    summaryContact: "İletişim",
    messengerChoiceLabel: "Dosyaları nereye göndermemizi istersiniz:",
    whatsappBtn: "WhatsApp'a Gönder (Birincil)",
    telegramBtn: "Telegram'a Gönder",
    returnBtn: "Mimarlık Rehberine Dön",
  },
  hi: {
    modalTitle: "दुबई संपत्ति सलाहकार और चयन",
    modalBadge: "RERA मान्यता प्राप्त",
    modalSubtitle: "लाइसेंस प्राप्त ब्रोकरेज नेटवर्क के लिए व्यक्तिगत संपत्ति चयन",
    stepIndicator: (step, total) => `चरण ${step} / ${total}`,
    nextBtn: "आगे बढ़ें ➡️",
    backBtn: "⬅️ वापस",
    submitBtn: "व्यक्तिगत डोजियर प्राप्त करें 🚀",
    submittingBtn: "भेजा जा रहा है...",
    requiredField: "*",
    optionalLabel: "(वैकल्पिक)",

    step1Title: "आप किस प्रकार की संपत्ति में रुचि रखते हैं?",
    step1Subtitle: "अपने परामर्श का मुख्य उद्देश्य चुनें",
    propertyTypes: {
      primary: { label: "ऑफ-प्लान (निर्माणाधीन)", desc: "शीर्ष दुबई डेवलपर्स से सीधा आवंटन" },
      secondary_buy: { label: "रेडी-टू-मूव (सेकेंडरी मार्केट)", desc: "तुरंत रहने या किराए पर देने के लिए तैयार लक्जरी अपार्टमेंट" },
      secondary_sell: { label: "अपनी संपत्ति बेचें", desc: "सटीक मूल्यांकन और सत्यापित खरीदारों तक पहुंच" },
      rent: { label: "प्रीमियम किराया", desc: "दीर्घकालिक लक्जरी पेंटहाउस और विला किराए पर" },
      commercial: { label: "व्यावसायिक संपत्ति", desc: "ग्रेड-ए कार्यालय, रिटेल और पूर्ण होटल संपत्तियां" },
    },

    step2Title: "संपत्ति का आकार और हैंडओवर समय",
    step2Subtitle: "अपना पसंदीदा क्षेत्रफल और डिलीवरी समय चुनें",
    areaLabel: "आप किस आकार की इकाई चाहते हैं?",
    areaOptions: {
      studio: "स्टूडियो / 1-बेडरूम (85 वर्ग मी / 900 वर्ग फुट तक)",
      twoBed: "2-बेडरूम (85–140 वर्ग मी / 900–1,500 वर्ग फुट)",
      threeBed: "3–4 बेडरूम (140–250 वर्ग मी / 1,500–2,700 वर्ग फुट)",
      penthouse: "पेंटहाउस / स्काई विला (250+ वर्ग मी / 2,700+ वर्ग फुट)",
      any: "लचीला / अधिकतम रिटर्न पर केंद्रित",
    },
    handoverLabel: "अपेक्षित हैंडओवर समय?",
    handoverOptions: {
      ready: "तैयार संपत्ति (तुरंत प्रवेश या किरायेदार सहित)",
      nearFuture: "6–12 महीनों में (2026–2027)",
      midFuture: "2027–2028 (आकर्षक भुगतान योजना)",
      longTerm: "2029 और उसके बाद (विस्तारित भुगतान योजना)",
      any: "लचीला / पूंजी वृद्धि प्राथमिकता",
    },

    step3Title: "बजट और मुद्रा",
    step3Subtitle: "अपना अनुमानित निवेश बजट चुनें",
    currencyLabel: "मुद्रा",
    quickBudgetLabel: "त्वरित बजट सीमा",
    exactBudgetLabel: "या सटीक बजट दर्ज करें",
    budgetPlaceholder: "उदा. 2,500,000",

    step4Title: "भाषा और देश",
    step4Subtitle: "आपकी भाषा बोलने वाले RERA लाइसेंस प्राप्त विशेषज्ञ से जुड़ें",
    languageLabel: "पसंदीदा संचार भाषा",
    countryLabel: "ग्राहक का देश (निवास / नागरिकता)",
    otherCountryPlaceholder: "अपना देश दर्ज करें...",

    step5Title: "संपर्क विवरण और प्राथमिकताएं",
    step5Subtitle: "चयनित संपत्तियों की सूची और रिटर्न गणना यहां भेजी जाएगी",
    nameLabel: "पहला नाम",
    namePlaceholder: "राहुल",
    lastNameLabel: "उपनाम",
    lastNamePlaceholder: "शर्मा",
    phoneLabel: "फ़ोन / व्हाट्सएप",
    phonePlaceholder: "+971 50 123 4567",
    emailLabel: "ईमेल पता",
    contactPrefLabel: "संपर्क माध्यम",
    contactDirect: "👤 सीधे ग्राहक से संपर्क करें",
    contactRep: "💼 प्रतिनिधि या फैमिली ऑफिस के माध्यम से",
    commPreferencesLabel: "संपर्क समय या माध्यम की कोई प्राथमिकता?",
    commPreferencesPlaceholder: "उदा. केवल व्हाट्सएप संदेश, शाम 6 बजे के बाद कॉल करें",
    commentLabel: "अतिरिक्त आवश्यकताएं या टिप्पणी",
    commentPlaceholder: "उदा. ऊंची मंजिल, समुद्र का दृश्य, गोल्डन वीजा पात्रता",

    successTitle: "आपका अनुरोध सफलतापूर्वक प्राप्त हुआ!",
    successSubtitle: "आपकी प्राथमिकताएं लाइसेंस प्राप्त RERA टीम को भेज दी गई हैं। आपकी व्यक्तिगत संपत्ति सूची तैयार की जा रही है।",
    summaryClient: "ग्राहक",
    summaryCategory: "श्रेणी",
    summaryBudget: "बजट",
    summaryArea: "क्षेत्रफल",
    summaryContact: "संपर्क",
    messengerChoiceLabel: "डोजियर प्राप्त करने का माध्यम चुनें:",
    whatsappBtn: "व्हाट्सएप पर प्राप्त करें (अनुशंसित)",
    telegramBtn: "टेलीग्राम पर प्राप्त करें",
    returnBtn: "वास्तुशिल्प मार्गदर्शिका पर लौटें",
  },
  ur: {
    modalTitle: "دبئی پراپرٹی مشیر اور انتخاب",
    modalBadge: "RERA منظور شدہ",
    modalSubtitle: "لائسنس یافتہ بروکریج نیٹ ورک کے لیے ذاتی پراپرٹی تجاویز",
    stepIndicator: (step, total) => `مرحلہ ${step} از ${total}`,
    nextBtn: "آگے بڑھیں ➡️",
    backBtn: "⬅️ واپس",
    submitBtn: "ذاتی ڈوزیئر حاصل کریں 🚀",
    submittingBtn: "بھیجا جا رہا ہے...",
    requiredField: "*",
    optionalLabel: "(اختیاری)",

    step1Title: "آپ کس قسم کی جائیداد میں دلچسپی رکھتے ہیں؟",
    step1Subtitle: "اپنی مشاورت کا بنیادی مقصد منتخب کریں",
    propertyTypes: {
      primary: { label: "آف پلان (زیر تعمیر)", desc: "دبئی کے سرفہرست ڈویلپرز سے براہ راست الاٹمنٹ" },
      secondary_buy: { label: "تیار جائیداد (سیکنڈری مارکیٹ)", desc: "فوری رہائش یا کرایہ داری کے لیے تیار پرتعیش اپارٹمنٹس" },
      secondary_sell: { label: "اپنی جائیداد فروخت کریں", desc: "درست قیمت کا تخمینہ اور تصدیق شدہ خریداروں تک رسائی" },
      rent: { label: "پریمیم کرایہ", desc: "طویل مدتی پرتعیش پینٹ ہاؤسز اور ولاز" },
      commercial: { label: "تجارتی جائیداد", desc: "گریڈ-اے دفاتر، ریٹیل اور مکمل ہوٹل اثاثے" },
    },

    step2Title: "رقبہ اور حوالگی کا وقت",
    step2Subtitle: "اپنا مطلوبہ رقبہ اور تکمیل کا دورانیہ منتخب کریں",
    areaLabel: "آپ کس رقبے کا یونٹ تلاش کر رہے ہیں؟",
    areaOptions: {
      studio: "اسٹوڈیو / 1-بیڈروم (85 مربع میٹر / 900 مربع فٹ تک)",
      twoBed: "2-بیڈروم (85–140 مربع میٹر / 900–1,500 مربع فٹ)",
      threeBed: "3–4 بیڈروم (140–250 مربع میٹر / 1,500–2,700 مربع فٹ)",
      penthouse: "پینٹ ہاؤس / اسکائی ولا (250+ مربع میٹر / 2,700+ مربع فٹ)",
      any: "لچکدار / زیادہ سے زیادہ منافع پر توجہ",
    },
    handoverLabel: "مطلوبہ حوالگی کا وقت؟",
    handoverOptions: {
      ready: "تیار جائیداد (فوری منتقلی یا کرایہ دار کے ساتھ)",
      nearFuture: "6 تا 12 ماہ میں (2026–2027)",
      midFuture: "2027–2028 (آسان اقساط کا منصوبہ)",
      longTerm: "2029 اور اس کے بعد (طویل مدتی اقساط)",
      any: "لچکدار / سرمائے کی نمو کو ترجیح",
    },

    step3Title: "بجٹ اور کرنسی",
    step3Subtitle: "اپنا موزوں سرمایہ کاری بجٹ منتخب کریں",
    currencyLabel: "کرنسی",
    quickBudgetLabel: "فوری بجٹ رینج",
    exactBudgetLabel: "یا درست بجٹ درج کریں",
    budgetPlaceholder: "مثلاً 2,500,000",

    step4Title: "زبان اور ملک",
    step4Subtitle: "آپ کی زبان بولنے والے RERA لائسنس یافتہ مشیر سے رابطہ کریں",
    languageLabel: "مطلوبہ رابطہ زبان",
    countryLabel: "کلائنٹ کا ملک (رہائش / شہریت)",
    otherCountryPlaceholder: "اپنا ملک درج کریں...",

    step5Title: "رابطے کی تفصیلات اور ترجیحات",
    step5Subtitle: "منتخب جائیدادوں کی فہرست اور منافع کا حساب یہاں بھیجا جائے گا",
    nameLabel: "پہلا نام",
    namePlaceholder: "احمد",
    lastNameLabel: "خاندانی نام",
    lastNamePlaceholder: "خان",
    phoneLabel: "فون / واٹس ایپ",
    phonePlaceholder: "+971 50 123 4567",
    emailLabel: "ای میل ایڈریس",
    contactPrefLabel: "رابطے کا طریقہ",
    contactDirect: "👤 براہ راست کلائنٹ سے رابطہ",
    contactRep: "💼 نمائندے یا فیملی آفس کے ذریعے",
    commPreferencesLabel: "رابطے کے وقت یا طریقے کی کوئی خاص ترجیح؟",
    commPreferencesPlaceholder: "مثلاً صرف واٹس ایپ پیغام، شام 6 بجے کے بعد کال کریں",
    commentLabel: "اضافی ضروریات یا تبصرہ",
    commentPlaceholder: "مثلاً اونچی منزل، سمندر کا نظارہ، گولڈن ویزا اہلیت",

    successTitle: "آپ کی درخواست کامیابی سے موصول ہو گئی!",
    successSubtitle: "آپ کی ترجیحات لائسنس یافتہ RERA ٹیم کو بھیج دی گئی ہیں۔ آپ کا ذاتی ڈوزیئر تیار کیا جا رہا ہے۔",
    summaryClient: "کلائنٹ",
    summaryCategory: "زمرہ",
    summaryBudget: "بجٹ",
    summaryArea: "رقبہ",
    summaryContact: "رابطہ",
    messengerChoiceLabel: "ڈوزیئر وصول کرنے کا ذریعہ منتخب کریں:",
    whatsappBtn: "واٹس ایپ پر وصول کریں (تجویز کردہ)",
    telegramBtn: "ٹیلی گرام پر وصول کریں",
    returnBtn: "تعمیراتی گائیڈ پر واپس جائیں",
  },
};

// Fill aliases for other languages (hi, ur) defaulting to en with localized titles
export function getQuizTranslation(lang: string): QuizTranslations {
  if (QUIZ_I18N[lang]) return QUIZ_I18N[lang];
  return QUIZ_I18N.en;
}

/**
 * Ordered list of investor & resident countries for Dubai Real Estate.
 * Sorted according to official Dubai Land Department (DLD) transaction rankings,
 * market volume, and international buyer demographics.
 */
export const POPULAR_COUNTRIES_I18N: Record<string, string[]> = {
  en: [
    "UAE", "India", "United Kingdom", "Saudi Arabia", "China", "USA",
    "Pakistan", "Russia", "Germany", "France", "Turkey", "Italy",
    "Canada", "Switzerland", "Kuwait", "Qatar", "Oman", "Kazakhstan",
    "Uzbekistan", "Azerbaijan", "Belarus", "Other",
  ],
  ru: [
    "ОАЭ (UAE)", "Индия (India)", "Великобритания (UK)", "Саудовская Аравия (KSA)",
    "Китай (China)", "США (USA)", "Пакистан (Pakistan)", "Россия (Russia)",
    "Германия (Germany)", "Франция (France)", "Турция (Turkey)", "Италия (Italy)",
    "Канада (Canada)", "Швейцария (Switzerland)", "Кувейт (Kuwait)", "Катар (Qatar)",
    "Оман (Oman)", "Казахстан (Kazakhstan)", "Узбекистан (Uzbekistan)",
    "Азербайджан (Azerbaijan)", "Беларусь (Belarus)", "Другая страна (Other)",
  ],
  ar: [
    "الإمارات العربية المتحدة", "الهند", "المملكة المتحدة", "المملكة العربية السعودية",
    "الصين", "الولايات المتحدة", "باكستان", "روسيا", "ألمانيا", "فرنسا",
    "تركيا", "إيطاليا", "كندا", "سويسرا", "الكويت", "قطر", "عُمان",
    "كازاخستان", "أوزبكستان", "أذربيجان", "بيلاروسيا", "أخرى (Other)",
  ],
  zh: [
    "阿联酋 (UAE)", "印度 (India)", "英国 (UK)", "沙特阿拉伯 (KSA)",
    "中国 (China)", "美国 (USA)", "巴基斯坦 (Pakistan)", "俄罗斯 (Russia)",
    "德国 (Germany)", "法国 (France)", "土耳其 (Turkey)", "意大利 (Italy)",
    "加拿大 (Canada)", "瑞士 (Switzerland)", "科威特 (Kuwait)", "卡塔尔 (Qatar)",
    "阿曼 (Oman)", "哈萨克斯坦 (Kazakhstan)", "乌兹别克斯坦 (Uzbekistan)",
    "阿塞拜疆 (Azerbaijan)", "白俄罗斯 (Belarus)", "其他国家 (Other)",
  ],
  de: [
    "VAE (UAE)", "Indien (India)", "Großbritannien (UK)", "Saudi-Arabien (KSA)",
    "China", "USA", "Pakistan", "Russland (Russia)", "Deutschland (Germany)",
    "Frankreich (France)", "Türkei (Turkey)", "Italien (Italy)", "Kanada (Canada)",
    "Schweiz (Switzerland)", "Kuwait", "Katar (Qatar)", "Oman", "Kasachstan",
    "Usbekistan", "Aserbaidschan", "Belarus", "Anderes Land (Other)",
  ],
  fr: [
    "ÉAU (UAE)", "Inde (India)", "Royaume-Uni (UK)", "Arabie Saoudite (KSA)",
    "Chine (China)", "États-Unis (USA)", "Pakistan", "Russie (Russia)",
    "Allemagne (Germany)", "France", "Turquie (Turkey)", "Italie (Italy)",
    "Canada", "Suisse (Switzerland)", "Koweït (Kuwait)", "Qatar", "Oman",
    "Kazakhstan", "Ouzbékistan", "Azerbaïdjan", "Biélorussie", "Autre pays (Other)",
  ],
  it: [
    "EAU (UAE)", "India", "Regno Unito (UK)", "Arabia Saudita (KSA)",
    "Cina (China)", "Stati Uniti (USA)", "Pakistan", "Russia", "Germania (Germany)",
    "Francia (France)", "Turchia (Turkey)", "Italia (Italy)", "Canada",
    "Svizzera (Switzerland)", "Kuwait", "Qatar", "Oman", "Kazakistan",
    "Uzbekistan", "Azerbaigian", "Bielorussia", "Altro paese (Other)",
  ],
  tr: [
    "BAE (UAE)", "Hindistan (India)", "Birleşik Krallık (UK)", "Suudi Arabistan (KSA)",
    "Çin (China)", "ABD (USA)", "Pakistan", "Rusya (Russia)", "Almanya (Germany)",
    "Fransa (France)", "Türkiye (Turkey)", "İtalya (Italy)", "Kanada (Canada)",
    "İsviçre (Switzerland)", "Kuveyt (Kuwait)", "Katar (Qatar)", "Umman (Oman)",
    "Kazakistan", "Özbekistan", "Azerbaycan", "Belarus", "Diğer Ülke (Other)",
  ],
  hi: [
    "यूएई (UAE)", "भारत (India)", "यूके (UK)", "सऊदी अरब (KSA)",
    "चीन (China)", "यूएसए (USA)", "पाकिस्तान (Pakistan)", "रूस (Russia)",
    "जर्मनी (Germany)", "फ्रांस (France)", "तुर्की (Turkey)", "इटली (Italy)",
    "कनाडा (Canada)", "स्विट्जरलैंड (Switzerland)", "कुवैत (Kuwait)", "कतर (Qatar)",
    "ओमान (Oman)", "कजाकिस्तान", "उज्बेकिस्तान", "अज़रबैजान", "बेलारूस", "अन्य देश (Other)",
  ],
  ur: [
    "متحدہ عرب امارات (UAE)", "بھارت (India)", "برطانیہ (UK)", "سعودی عرب (KSA)",
    "چین (China)", "امریکہ (USA)", "پاکستان (Pakistan)", "روس (Russia)",
    "جرمنی (Germany)", "فرانس (France)", "ترکی (Turkey)", "اٹلی (Italy)",
    "کینیڈا (Canada)", "سوئٹزرلینڈ (Switzerland)", "کویت (Kuwait)", "قطر (Qatar)",
    "عمان (Oman)", "قازقستان", "ازبکستان", "آذربائیجان", "بیلاروس", "دیگر ملک (Other)",
  ],
};

export function getPopularCountries(lang: string): string[] {
  return POPULAR_COUNTRIES_I18N[lang] || POPULAR_COUNTRIES_I18N.en;
}

export const POPULAR_COUNTRIES: string[] = POPULAR_COUNTRIES_I18N.en;

export interface QuizValidationErrors {
  selectType: string;
  selectArea: string;
  enterBudget: string;
  enterCountry: string;
  enterName: string;
  enterPhone: string;
}

export function getQuizErrors(lang: string): QuizValidationErrors {
  const map: Record<string, QuizValidationErrors> = {
    en: {
      selectType: "Please select a property type",
      selectArea: "Please select your preferred area",
      enterBudget: "Please specify or select a budget",
      enterCountry: "Please specify client country",
      enterName: "Please enter your name",
      enterPhone: "Please enter a valid phone number with country code",
    },
    ru: {
      selectType: "Пожалуйста, выберите тип недвижимости",
      selectArea: "Пожалуйста, выберите интересующую площадь",
      enterBudget: "Пожалуйста, укажите или выберите бюджет",
      enterCountry: "Пожалуйста, укажите страну клиента",
      enterName: "Пожалуйста, введите ваше имя",
      enterPhone: "Пожалуйста, введите корректный номер телефона с кодом страны",
    },
    ar: {
      selectType: "يرجى اختيار نوع العقار",
      selectArea: "يرجى اختيار المساحة المطلوبة",
      enterBudget: "يرجى تحديد أو اختيار الميزانية",
      enterCountry: "يرجى تحديد بلد العميل",
      enterName: "يرجى إدخال الاسم",
      enterPhone: "يرجى إدخال رقم هاتف صحيح مع رمز الدولة",
    },
    zh: {
      selectType: "请选择房产类型",
      selectArea: "请选择期望面积",
      enterBudget: "请填写或选择预算",
      enterCountry: "请填写客户所在国家",
      enterName: "请输入您的姓名",
      enterPhone: "请输入包含国家区号的有效电话号码",
    },
    de: {
      selectType: "Bitte wählen Sie eine Immobilienart",
      selectArea: "Bitte wählen Sie die gewünschte Fläche",
      enterBudget: "Bitte geben Sie ein Budget an oder wählen Sie eines",
      enterCountry: "Bitte geben Sie das Land des Kunden an",
      enterName: "Bitte geben Sie Ihren Namen ein",
      enterPhone: "Bitte geben Sie eine gültige Telefonnummer mit Landesvorwahl ein",
    },
    fr: {
      selectType: "Veuillez sélectionner un type de bien",
      selectArea: "Veuillez sélectionner la surface souhaitée",
      enterBudget: "Veuillez indiquer ou sélectionner un budget",
      enterCountry: "Veuillez préciser le pays du client",
      enterName: "Veuillez saisir votre nom",
      enterPhone: "Veuillez saisir un numéro de téléphone valide avec l'indicatif pays",
    },
    it: {
      selectType: "Seleziona una tipologia di immobile",
      selectArea: "Seleziona la superficie desiderata",
      enterBudget: "Inserisci o seleziona un budget",
      enterCountry: "Specifica il paese del cliente",
      enterName: "Inserisci il tuo nome",
      enterPhone: "Inserisci un numero di telefono valido con prefisso internazionale",
    },
    tr: {
      selectType: "Lütfen mülk türünü seçin",
      selectArea: "Lütfen tercih ettiğiniz alanı seçin",
      enterBudget: "Lütfen bir bütçe belirtin veya seçin",
      enterCountry: "Lütfen müşteri ülkesini belirtin",
      enterName: "Lütfen adınızı girin",
      enterPhone: "Lütfen ülke koduyla geçerli bir telefon numarası girin",
    },
    hi: {
      selectType: "कृपया संपत्ति का प्रकार चुनें",
      selectArea: "कृपया पसंदीदा क्षेत्र चुनें",
      enterBudget: "कृपया बजट दर्ज करें या चुनें",
      enterCountry: "कृपया ग्राहक का देश बताएं",
      enterName: "कृपया अपना नाम दर्ज करें",
      enterPhone: "कृपया देश कोड के साथ मान्य फ़ोन नंबर दर्ज करें",
    },
    ur: {
      selectType: "براہ کرم جائیداد کی قسم منتخب کریں",
      selectArea: "براہ کرم مطلوبہ رقبہ منتخب کریں",
      enterBudget: "براہ کرم بجٹ درج کریں یا منتخب کریں",
      enterCountry: "براہ کرم کلائنٹ کا ملک بیان کریں",
      enterName: "براہ کرم اپنا نام درج کریں",
      enterPhone: "براہ کرم کنٹری کوڈ کے ساتھ درست فون نمبر درج کریں",
    },
  };
  return map[lang] || map.en;
}

