import { ViewBlockerRadar, SunHeatExposure, WalkabilityIndex, Building } from "./buildings";
import { LanguageCode } from "@/i18n/languages";

export interface BespokeTowerReality {
  viewRadar: ViewBlockerRadar;
  solarExposure: SunHeatExposure;
  walkability: WalkabilityIndex;
}

export const WALKABILITY_CATEGORIES_I18N: Record<LanguageCode, Record<string, string>> = {
  en: {
    "Walker's Paradise": "Walker's Paradise",
    "Very Walkable": "Very Walkable",
    "Somewhat Walkable": "Somewhat Walkable",
    "Car-Dependent": "Car-Dependent"
  },
  ru: {
    "Walker's Paradise": "Рай для пешехода (Вся инфраструктура рядом)",
    "Very Walkable": "Высокая пешеходная доступность",
    "Somewhat Walkable": "Частичная пешеходность (рекомендуется авто)",
    "Car-Dependent": "Автомобильная зависимость"
  },
  ar: {
    "Walker's Paradise": "جنة للمشاة (كافة الخدمات سيراً على الأقدام)",
    "Very Walkable": "مناسب جداً للمشي اليومي",
    "Somewhat Walkable": "محدود المشي (يُفضل استخدام سيارة)",
    "Car-Dependent": "تعتمد كلياً على السيارات"
  },
  zh: {
    "Walker's Paradise": "步行者天堂（生活全配套步行即达）",
    "Very Walkable": "高度适宜步行",
    "Somewhat Walkable": "部分适宜步行（建议私家车或打车）",
    "Car-Dependent": "完全依赖汽车出行"
  },
  de: {
    "Walker's Paradise": "Fußgänger-Paradies (Alles zu Fuß erreichbar)",
    "Very Walkable": "Sehr fußgängerfreundlich",
    "Somewhat Walkable": "Eingeschränkt fußgängerfreundlich (PKW empfohlen)",
    "Car-Dependent": "Auto-abhängig"
  },
  fr: {
    "Walker's Paradise": "Paradis pour piétons (Tout à pied)",
    "Very Walkable": "Très facile à pied",
    "Somewhat Walkable": "Partiellement marchable (véhicule conseillé)",
    "Car-Dependent": "Dépendant de l'automobile"
  },
  it: {
    "Walker's Paradise": "Paradiso dei pedoni (Tutto a piedi)",
    "Very Walkable": "Molto accessibile a piedi",
    "Somewhat Walkable": "Parzialmente pedonabile (auto consigliata)",
    "Car-Dependent": "Dipendente dall'auto"
  },
  tr: {
    "Walker's Paradise": "Yaya Cenneti (Tüm ihtiyaçlar yürüme mesafesinde)",
    "Very Walkable": "Yüksek Yürüme Kolaylığı",
    "Somewhat Walkable": "Kısmen Yürünebilir (Araç önerilir)",
    "Car-Dependent": "Araç Bağımlı"
  },
  hi: {
    "Walker's Paradise": "पैदल चलने वालों का स्वर्ग (सभी सुविधाएं पैदल दूरी पर)",
    "Very Walkable": "अत्यधिक सुगम पैदल क्षेत्र",
    "Somewhat Walkable": "आंशिक रूप से पैदल सुगम (कार अनुशंसित)",
    "Car-Dependent": "कार पर निर्भर"
  },
  ur: {
    "Walker's Paradise": "پیدل چلنے والوں کی جنت (تمام سہولیات واکنگ ڈسٹنس پر)",
    "Very Walkable": "انتہائی پیدل رسائی کا حامل",
    "Somewhat Walkable": "کچھ حد تک پیدل رسائی (گاڑی تجویز کی جاتی ہے)",
    "Car-Dependent": "گاڑی پر منحصر"
  }
};

export const METRO_ACCESS_TYPES_I18N: Record<LanguageCode, Record<string, string>> = {
  en: {
    "Direct Air-Conditioned Travellator Tunnel": "Direct Air-Conditioned Travellator Tunnel",
    "Shaded Boulevard Walk": "Shaded Boulevard Walk",
    "Direct Covered Walkway": "Direct Covered Walkway",
    "Open Street Walk": "Open Street Walk"
  },
  ru: {
    "Direct Air-Conditioned Travellator Tunnel": "Прямой кондиционированный траволаторный тоннель",
    "Shaded Boulevard Walk": "Затененный променад вдоль бульвара",
    "Direct Covered Walkway": "Прямой крытый пешеходный переход",
    "Open Street Walk": "Пешеходный тротуар вдоль улицы"
  },
  ar: {
    "Direct Air-Conditioned Travellator Tunnel": "نفق مكيف مباشر مع ممشى متحرك",
    "Shaded Boulevard Walk": "ممشى بوليفارد مظلل",
    "Direct Covered Walkway": "ممر مشاة مغطى ومباشر",
    "Open Street Walk": "رصيف مشاة مفتوح"
  },
  zh: {
    "Direct Air-Conditioned Travellator Tunnel": "全天候恒温空调自动人行步道连桥",
    "Shaded Boulevard Walk": "绿荫覆盖林荫大道步行道",
    "Direct Covered Walkway": "直通式全天候有顶遮阳廊桥",
    "Open Street Walk": "开放式市政人行步道"
  },
  de: {
    "Direct Air-Conditioned Travellator Tunnel": "Direkter klimatisierter Fahrsteig-Tunnel",
    "Shaded Boulevard Walk": "Schattiger Boulevard-Spaziergang",
    "Direct Covered Walkway": "Direkter überdachter Fußweg",
    "Open Street Walk": "Offener Straßenfußweg"
  },
  fr: {
    "Direct Air-Conditioned Travellator Tunnel": "Tunnel climatisé direct avec tapis roulant",
    "Shaded Boulevard Walk": "Promenade ombragée sur boulevard",
    "Direct Covered Walkway": "Passerelle piétonne couverte directe",
    "Open Street Walk": "Trottoir de rue ouvert"
  },
  it: {
    "Direct Air-Conditioned Travellator Tunnel": "Tunnel diretto climatizzato con tapis roulant",
    "Shaded Boulevard Walk": "Passeggiata ombreggiata sul viale",
    "Direct Covered Walkway": "Percorso pedonale coperto diretto",
    "Open Street Walk": "Marciapiede stradale aperto"
  },
  tr: {
    "Direct Air-Conditioned Travellator Tunnel": "Doğrudan Klimalı Yürüyen Bant Tüneli",
    "Shaded Boulevard Walk": "Gölgeli Bulvar Yolu",
    "Direct Covered Walkway": "Doğrudan Kapalı Yaya Yolu",
    "Open Street Walk": "Açık Cadde Yürüyüş Yolu"
  },
  hi: {
    "Direct Air-Conditioned Travellator Tunnel": "सीधा वातानुकूलित स्वचालित वॉकवे टनल",
    "Shaded Boulevard Walk": "छायादार बुलेवार्ड वॉक",
    "Direct Covered Walkway": "सीधा कवर्ड पैदल मार्ग",
    "Open Street Walk": "सड़क किनारे खुला फुटपाथ"
  },
  ur: {
    "Direct Air-Conditioned Travellator Tunnel": "براہ راست ایئر کنڈیشنڈ متحرک واک وے ٹنل",
    "Shaded Boulevard Walk": "سایہ دار پام بلیوارڈ واک",
    "Direct Covered Walkway": "براہ راست کورڈ پیدل پاتھ وے",
    "Open Street Walk": "کھلی سڑک کا پیدل راستہ"
  }
};

export const ZERO_THREAT_LABELS_I18N: Record<LanguageCode, string> = {
  en: "Zero horizon obstruction threats (unobstructable open sea/coastal frontline).",
  ru: "Угрозы застройки горизонта отсутствуют (первая береговая линия / открытый залив).",
  ar: "لا توجد مخاطر لحجب الأفق (واجهة بحرية مفتوحة ومحمية قانونياً).",
  zh: "无任何天际线遮挡威胁（不可逾越的永久一线海景与水岸前瞻）。",
  de: "Keine Sichtbehinderungs-Gefahr (unverbaubare offene Küsten- und Meeresfront).",
  fr: "Aucun risque d'obstruction de l'horizon (front de mer ouvert et protégé en permanence).",
  it: "Zero minacce di ostruzione dell'orizzonte (fronte mare aperto permanentemente protetto).",
  tr: "Ufuk engelleme riski yoktur (kesintisiz açık deniz ve kalıcı kıyı cephesi).",
  hi: "क्षितिज पर कोई अवरोध खतरा नहीं (स्थायी रूप से सुरक्षित खुला समुद्र तट)।",
  ur: "افق کی رکاوٹ کا کوئی خطرہ نہیں (مستقل محفوظ کھلا ساحلی اور سمندری فرنٹ)۔"
};

export const BESPOKE_INVESTOR_AUDITS_I18N: Record<string, Partial<Record<LanguageCode, BespokeTowerReality>>> = {
  "burj-khalifa": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Permanent Protected View (Lake, Fountain & Gulf)",
        assessment: "Frontline orientation towards the Dubai Fountain, Burj Lake and Arabian Gulf is permanently protected by masterplan zoning with zero risk of construction obstruction. Upper tiers (levels 76+) clear all surrounding downtown towers with permanent 360-degree horizon dominance.",
        protectedOrientations: [
          "South-West (Dubai Fountain & Burj Lake - 100% Unobstructable)",
          "North-West (Sea & Sunset Horizon above DIFC skyline)",
          "South-East (Dubai Opera District Plaza)"
        ],
        threatOrientations: [
          "East / North-East (Denser Downtown cluster below level 50 faces Blvd point & Address towers)"
        ]
      },
      solarExposure: {
        optimalAspect: "North-East (Morning Light, Cool Ambient)",
        harshAspect: "South-West (Intense 14:00–18:30 Desert Afternoon Sun)",
        coolingEnergyImpact: "Moderate (+15% on SW tiers, Low on NE)",
        solarHeatGainRating: "Superior (Double-glazed reflective Low-E with thermal break, SHGC 0.20)",
        residentTip: "Select North-facing residences to enjoy soft diffused sunlight without activating motorized cooling shades; South-West units require scheduled automatic thermal blinds after 2 PM."
      },
      walkability: {
        score: 96,
        category: "Walker's Paradise",
        metroStation: "Burj Khalifa / Dubai Mall Metro Station (Red Line)",
        metroDistanceMinutes: 4,
        metroAccessType: "Direct Air-Conditioned Travellator Tunnel",
        dailyEssentialsOnFoot: "Waitrose supermarket, 1,200+ retail stores, Dubai Opera, and 200+ dining options directly reachable via climate-controlled indoor tunnels."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Пожизненно защищенный вид (Озеро, Фонтаны и Залив)",
        assessment: "Фронтальный обзор в сторону Дубайских фонтанов, озера Бурдж и Персидского залива навсегда защищен мастер-планом застройки с нулевым риском перекрытия. Верхние ярусы (от 76 этажа) возвышаются над всеми окружающими башнями Даунтауна с панорамным обзором на 360 градусов.",
        protectedOrientations: [
          "Юго-Запад (Фонтан Дубай и озеро Бурдж — 100% защита от застройки)",
          "Северо-Запад (Морской горизонт и закат над скайлайном DIFC)",
          "Юго-Восток (Площадь Дубайской оперы)"
        ],
        threatOrientations: [
          "Восток / Северо-Восток (Ниже 50 этажа плотный массив Даунтауна с башнями Boulevard Point и Address)"
        ]
      },
      solarExposure: {
        optimalAspect: "Северо-Восток (Мягкий утренний свет, прохладный микроклимат)",
        harshAspect: "Юго-Запад (Интенсивное солнце пустыни с 14:00 до 18:30)",
        coolingEnergyImpact: "Умеренное (+15% на ЮЗ фасадах, минимальное на СВ)",
        solarHeatGainRating: "Превосходный (Двойной рефлекторный Low-E с терморазрывом, SHGC 0.20)",
        residentTip: "Выбирайте резиденции на северной стороне для рассеянного дневного света без нагрева; окнам на юго-запад требуются термошторы после 14:00."
      },
      walkability: {
        score: 96,
        category: "Рай для пешехода (Вся инфраструктура рядом)",
        metroStation: "Станция метро Burj Khalifa / Dubai Mall (Красная ветка)",
        metroDistanceMinutes: 4,
        metroAccessType: "Прямой кондиционированный траволаторный тоннель",
        dailyEssentialsOnFoot: "Супермаркет Waitrose, 1200+ магазинов, Дубайская опера и 200+ ресторанов доступны напрямую по крытым кондиционированным переходам."
      }
    },
    ar: {
      viewRadar: {
        riskLevel: "protected",
        status: "إطلالة محمية بشكل دائم (البحيرة، النافورة والخليج)",
        assessment: "الواجهة الأمامية المطلة على نافورة دبي وبحيرة البرج والخليج العربي محمية نهائياً بموجب المخطط الرئيسي مع انعدام أي خطر للحجب. الطوابق العليا (76 وما فوق) تعلو فوق كافة أبراج الداون تاون المحيطة ببانوراما كاملة 360 درجة.",
        protectedOrientations: [
          "الجنوب الغربي (نافورة دبي وبحيرة البرج - غير قابلة للحجب 100%)",
          "الشمال الغربي (أفق البحر وغروب الشمس فوق أبراج مركز دبي المالي)",
          "الجنوب الشرقي (ساحة أوبرا دبي)"
        ],
        threatOrientations: [
          "الشرق / الشمال الشرقي (كثافة عمرانية أدنى من الطابق 50 باتجاه أبراج العنوان وبوليفارد بوينت)"
        ]
      },
      solarExposure: {
        optimalAspect: "الشمال الشرقي (شمس صباحية لطيفة وبيئة معتدلة)",
        harshAspect: "الجنوب الغربي (حرارة شمس بعد الظهر الحارقة 14:00-18:30)",
        coolingEnergyImpact: "معتدل (+15% على الواجهات الجنوبية الغربية، منخفض على الشمالية الشرقية)",
        solarHeatGainRating: "فائق (زجاج مزدوج عاكس منخفض الانبعاثية مع عازل حراري، SHGC 0.20)",
        residentTip: "اختر الوحدات ذات الواجهة الشمالية للاستمتاع بضوء طبيعي دون الحاجة للستائر العازلة؛ بينما تتطلب الواجهات الجنوبية الغربية تشغيل الستائر الحرارية بعد الثانية ظهراً."
      },
      walkability: {
        score: 96,
        category: "جنة للمشاة (كافة الخدمات سيراً على الأقدام)",
        metroStation: "محطة مترو برج خليفة / دبي مول (الخط الأحمر)",
        metroDistanceMinutes: 4,
        metroAccessType: "نفق مكيف مباشر مع ممشى متحرك",
        dailyEssentialsOnFoot: "سوبرماركت ويتروز، أكثر من 1200 متجر تجزئة، أوبرا دبي وأكثر من 200 مطعم ترتبط مباشرة عبر أنفاق مشاة مكيفة."
      }
    },
    zh: {
      viewRadar: {
        riskLevel: "protected",
        status: "永久不可遮挡视野（人工湖、音乐喷泉及海湾天际线）",
        assessment: "面向迪拜音乐喷泉、哈利法塔人工湖及阿拉伯湾的一线朝向受市政总体规划永久保护，遮挡风险为零。76层及以上中高层完全俯瞰周边市中心建筑群，拥有360度绝对视野统驭力。",
        protectedOrientations: [
          "西南朝向（迪拜音乐喷泉与人工湖 - 100%永久不可遮挡）",
          "西北朝向（越过DIFC天际线的海景与落日地平线）",
          "东南朝向（迪拜歌剧院核心艺术广场）"
        ],
        threatOrientations: [
          "东北/东侧（50层以下朝向市中心中密建筑群，正对Boulevard Point与Address塔楼）"
        ]
      },
      solarExposure: {
        optimalAspect: "东北向（清晨柔和朝阳，室内全天清凉宜人）",
        harshAspect: "西南向（午后14:00–18:30强烈的沙漠西晒暴晒）",
        coolingEnergyImpact: "中等（西南向空调能耗上浮15%，东北向维持低负荷）",
        solarHeatGainRating: "极佳（双层断桥中空Low-E镀膜反射玻璃，SHGC 0.20）",
        residentTip: "建议优先选购北向/东北向住宅，享受全天通透漫射光而无需常开遮阳帘；西南向套房需在午后2点后设定自动隔热百叶。"
      },
      walkability: {
        score: 96,
        category: "步行者天堂（生活全配套步行即达）",
        metroStation: "哈利法塔/迪拜商场地铁站（红线）",
        metroDistanceMinutes: 4,
        metroAccessType: "全天候恒温空调自动人行步道连桥",
        dailyEssentialsOnFoot: "Waitrose高端超市、1200余家品牌商户、迪拜歌剧院及200多家餐厅均可通过全封闭恒温自动人行通道直达。"
      }
    },
    de: {
      viewRadar: {
        riskLevel: "protected",
        status: "Dauerhaft unverbaubarer Blick (See, Fontänen & Golf)",
        assessment: "Die Ausrichtung zu den Dubai Fountains, dem Burj Lake und dem Arabischen Golf ist durch Masterplan-Zonierung dauerhaft geschützt. Obere Etagen (ab Ebene 76) überragen alle umliegenden Türme mit uneingeschränkter 360-Grad-Sicht.",
        protectedOrientations: [
          "Südwest (Dubai Fountain & Burj Lake – 100% unverbaubar)",
          "Nordwest (Meer- und Sonnenuntergangshorizont über DIFC)",
          "Südost (Vorplatz des Dubai Opera District)"
        ],
        threatOrientations: [
          "Ost / Nordost (Dichtere Downtown-Bebauung unter Ebene 50 mit Blick auf Nachbartürme)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nordost (Morgensonne, kühles angenehmes Raumklima)",
        harshAspect: "Südwest (Intensive Wüstenhitze von 14:00 bis 18:30 Uhr)",
        coolingEnergyImpact: "Moderat (+15% auf SW-Seiten, sehr gering auf NO)",
        solarHeatGainRating: "Hervorragend (Doppelt verglastes Low-E mit thermischer Trennung, SHGC 0.20)",
        residentTip: "Nordausrichtungen bieten angenehmes diffuses Tageslicht ohne motorisierte Rollos; Südwest-Einheiten erfordern automatisierte Hitzeblenden am Nachmittag."
      },
      walkability: {
        score: 96,
        category: "Fußgänger-Paradies (Alles zu Fuß erreichbar)",
        metroStation: "Burj Khalifa / Dubai Mall Metro Station (Rote Linie)",
        metroDistanceMinutes: 4,
        metroAccessType: "Direkter klimatisierter Fahrsteig-Tunnel",
        dailyEssentialsOnFoot: "Waitrose-Supermarkt, über 1.200 Geschäfte, die Dubai Opera und 200+ Restaurants sind wettergeschützt über klimatisierte Tunnel erreichbar."
      }
    },
    fr: {
      viewRadar: {
        riskLevel: "protected",
        status: "Vue Définitivement Imprenable (Lac, Fontaines & Golfe)",
        assessment: "L'orientation vers la fontaine de Dubaï, le lac Burj et le golfe Persique est sanctuarisée par le plan d'urbanisme sans aucun risque d'obstruction. Les étages supérieurs (76+) dominent l'ensemble de Downtown à 360 degrés.",
        protectedOrientations: [
          "Sud-Ouest (Fontaine de Dubaï & Lac Burj — 100% inconstructible)",
          "Nord-Ouest (Horizon marin et coucher de soleil sur le DIFC)",
          "Sud-Est (Esplanade de l'Opéra de Dubaï)"
        ],
        threatOrientations: [
          "Est / Nord-Est (Sous le 50e étage, vis-à-vis partiel avec les tours du boulevard)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nord-Est (Lumière matinale douce, fraîcheur ambiante)",
        harshAspect: "Sud-Ouest (Chaleur solaire désertique intense de 14h00 à 18h30)",
        coolingEnergyImpact: "Modéré (+15% sur les façades SO, très faible au NE)",
        solarHeatGainRating: "Supérieur (Double vitrage Low-E réflectif avec rupture de pont thermique, SHGC 0.20)",
        residentTip: "Les appartements orientés Nord bénéficient d'une lumière douce sans surchauffe; les unités Sud-Ouest nécessitent des stores occultants thermiques dès 14h."
      },
      walkability: {
        score: 96,
        category: "Paradis pour piétons (Tout à pied)",
        metroStation: "Station de métro Burj Khalifa / Dubai Mall (Ligne Rouge)",
        metroDistanceMinutes: 4,
        metroAccessType: "Tunnel climatisé direct avec tapis roulant",
        dailyEssentialsOnFoot: "Supermarché Waitrose, 1200+ boutiques, Opéra de Dubaï et plus de 200 restaurants directement accessibles via tunnels climatisés."
      }
    },
    it: {
      viewRadar: {
        riskLevel: "protected",
        status: "Vista Permanentemente Libera (Lago, Fontane e Golfo)",
        assessment: "L'orientamento frontale verso la Dubai Fountain, il lago Burj e il Golfo Arabico è protetto in modo permanente dal piano regolatore con rischio zero di ostruzione. I piani alti (livelli 76+) dominano lo skyline a 360 gradi.",
        protectedOrientations: [
          "Sud-Ovest (Fontana di Dubai e Lago Burj - 100% Inostruibile)",
          "Nord-Ovest (Orizzonte marino e tramonto sullo skyline DIFC)",
          "Sud-Est (Piazza dell'Opera di Dubai)"
        ],
        threatOrientations: [
          "Est / Nord-Est (Sotto il livello 50 presenza di torri adiacenti su Downtown Boulevard)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nord-Est (Luce mattutina soffusa, ambiente fresco)",
        harshAspect: "Sud-Ovest (Forte irraggiamento pomeridiano 14:00–18:30)",
        coolingEnergyImpact: "Moderato (+15% sulle facciate SO, basso a NE)",
        solarHeatGainRating: "Superiore (Doppio vetro Low-E riflettente con taglio termico, SHGC 0.20)",
        residentTip: "Gli alloggi esposti a nord godono di luce diffusa senza surriscaldamento; i quadranti a sud-ovest richiedono tende termiche dopo le 14:00."
      },
      walkability: {
        score: 96,
        category: "Paradiso dei pedoni (Tutto a piedi)",
        metroStation: "Stazione Metro Burj Khalifa / Dubai Mall (Linea Rossa)",
        metroDistanceMinutes: 4,
        metroAccessType: "Tunnel diretto climatizzato con tapis roulant",
        dailyEssentialsOnFoot: "Supermercato Waitrose, oltre 1.200 negozi, Dubai Opera e più di 200 ristoranti accessibili tramite tunnel pedonali climatizzati."
      }
    },
    tr: {
      viewRadar: {
        riskLevel: "protected",
        status: "Kalıcı Olarak Açık Manzara (Göl, Fıskiye ve Körfez)",
        assessment: "Dubai Fıskiyesi, Burj Gölü ve Basra Körfezi'ne bakan ön cephe, imar planı gereği sıfır engellenme riskiyle kalıcı olarak korunmaktadır. 76. kat ve üzeri tüm Downtown kulelerini aşarak 360 derece kesintisiz ufuk hakimiyeti sağlar.",
        protectedOrientations: [
          "Güneybatı (Dubai Fıskiyesi ve Burj Gölü - %100 Engellenemez)",
          "Kuzeybatı (DIFC silueti üzerinde deniz ve gün batımı)",
          "Güneydoğu (Dubai Opera Meydanı)"
        ],
        threatOrientations: [
          "Doğu / Kuzeydoğu (50. kat altı Downtown kuleleri ile yakın mesafe)"
        ]
      },
      solarExposure: {
        optimalAspect: "Kuzeydoğu (Sabah güneşi, serin iç ortam)",
        harshAspect: "Güneybatı (14:00–18:30 arası şiddetli çöl öğleden sonra güneşi)",
        coolingEnergyImpact: "Orta (GB cephede +%15, KD cephede düşük)",
        solarHeatGainRating: "Üstün (Termal bariyerli çift camlı yansıtıcı Low-E, SHGC 0.20)",
        residentTip: "Kuzey cepheli daireler gölgelendirmeye ihtiyaç duymadan yumuşak gün ışığı alır; Güneybatı cepheli dairelerde saat 14:00 sonrası otomatik panjur önerilir."
      },
      walkability: {
        score: 96,
        category: "Yaya Cenneti (Tüm ihtiyaçlar yürüme mesafesinde)",
        metroStation: "Burj Khalifa / Dubai Mall Metro İstasyonu (Kırmızı Hat)",
        metroDistanceMinutes: 4,
        metroAccessType: "Doğrudan Klimalı Yürüyen Bant Tüneli",
        dailyEssentialsOnFoot: "Waitrose süpermarket, 1.200+ mağaza, Dubai Operası ve 200+ restoran klimalı kapalı yürüyüş tünelleriyle doğrudan bağlantılıdır."
      }
    },
    hi: {
      viewRadar: {
        riskLevel: "protected",
        status: "स्थायी रूप से सुरक्षित खुला दृश्य (झील, फव्वारा और खाड़ी)",
        assessment: "दुबई फाउंटेन, बुर्ज झील और अरब की खाड़ी की ओर की प्रमुख दिशा मास्टरप्लान द्वारा स्थायी रूप से सुरक्षित है। 76वें स्तर से ऊपर के तल सभी आसपास के डाउनटाउन टावरों से ऊंचे हैं और 360 डिग्री का खुला दृश्य प्रदान करते हैं।",
        protectedOrientations: [
          "दक्षिण-पश्चिम (दुबई फाउंटेन और बुर्ज झील - 100% अबाधित)",
          "उत्तर-पश्चिम (डीआईएफसी स्काईलाइन के ऊपर समुद्र और सूर्यास्त)",
          "दक्षिण-पूर्व (दुबई ओपेरा डिस्ट्रिक्ट प्लाजा)"
        ],
        threatOrientations: [
          "पूर्व / उत्तर-पूर्व (50वें तल से नीचे डाउनटाउन का सघन क्लस्टर)"
        ]
      },
      solarExposure: {
        optimalAspect: "उत्तर-पूर्व (सुबह की कोमल धूप, ठंडा वातावरण)",
        harshAspect: "दक्षिण-पश्चिम (14:00–18:30 की भीषण दोपहर की धूप)",
        coolingEnergyImpact: "मध्यम (दक्षिण-पश्चिम पर +15%, उत्तर-पूर्व पर कम)",
        solarHeatGainRating: "उत्कृष्ट (डबल-ग्लेज़्ड रिफ्लेक्टिव लो-ई, SHGC 0.20)",
        residentTip: "प्राकृतिक प्रकाश के लिए उत्तर दिशा वाले आवास चुनें; दक्षिण-पश्चिम इकाइयों में दोपहर 2 बजे के बाद स्वचालित थर्मल ब्लाइंड्स की आवश्यकता होती है।"
      },
      walkability: {
        score: 96,
        category: "पैदल चलने वालों का स्वर्ग (सभी सुविधाएं पैदल दूरी पर)",
        metroStation: "बुर्ज खलीफा / दुबई मॉल मेट्रो स्टेशन (रेड लाइन)",
        metroDistanceMinutes: 4,
        metroAccessType: "सीधा वातानुकूलित स्वचालित वॉकवे टनल",
        dailyEssentialsOnFoot: "वेटरोज़ सुपरमार्केट, 1,200+ खुदरा स्टोर, दुबई ओपेरा और 200+ रेस्तरां वातानुकूलित इनडोर सुरंगों के माध्यम से सीधे सुलभ हैं।"
      }
    },
    ur: {
      viewRadar: {
        riskLevel: "protected",
        status: "مستقل محفوظ نظارہ (جھیل، فوارہ اور خلیج)",
        assessment: "دبئی فاؤنٹین، برج جھیل اور خلیج عرب کا سامنے والا رخ ماسٹر پلان کے تحت مستقل محفوظ ہے۔ 76ویں منزل سے اوپر کے فلورز ارد گرد کے تمام ٹاورز سے بلند ہیں اور 360 ڈگری کا بلارکاوٹ نظارہ فراہم کرتے ہیں۔",
        protectedOrientations: [
          "جنوب مغرب (دبئی فاؤنٹین اور برج جھیل - 100% محفوظ)",
          "شمال مغرب (مرکز مالیات کے اوپر سمندر اور غروب آفتاب)",
          "جنوب مشرق (دبئی اوپیرا پلازہ)"
        ],
        threatOrientations: [
          "مشرق / شمال مشرق (منزل 50 سے نیچے ڈاون ٹاون کی قریبی عمارتیں)"
        ]
      },
      solarExposure: {
        optimalAspect: "شمال مشرق (صبح کی ہلکی روشنی، خوشگوار ماحول)",
        harshAspect: "جنوب مغرب (دوپہر 2 سے شام 6:30 تک شدید تپش)",
        coolingEnergyImpact: "معتدل (جنوب مغرب پر 15 فیصد زیادہ، شمال مشرق پر کم)",
        solarHeatGainRating: "اعلیٰ ترین (تھرمل انسولیشن کے ساتھ ڈبل گلیزڈ لو ای گلاس، SHGC 0.20)",
        residentTip: "نرم قدرتی روشنی کے لیے شمال کا رخ منتخب کریں؛ جنوب مغربی اپارٹمنٹس میں دوپہر 2 بجے کے بعد تھرمل پردے استعمال کریں۔"
      },
      walkability: {
        score: 96,
        category: "پیدل چلنے والوں کی جنت (تمام سہولیات واکنگ ڈسٹنس پر)",
        metroStation: "برج خلیفہ / دبئی مال میٹرو اسٹیشن (ریڈ لائن)",
        metroDistanceMinutes: 4,
        metroAccessType: "براہ راست ایئر کنڈیشنڈ متحرک واک وے ٹنل",
        dailyEssentialsOnFoot: "ویٹروز سپر مارکیٹ، 1,200 سے زائد دکانیں، دبئی اوپیرا اور 200 سے زائد ریسٹورنٹس مکمل ایئر کنڈیشنڈ انڈور واک ویز سے جڑے ہیں۔"
      }
    }
  },
  "cayan-tower": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Protected 90° Helix Marina Entrance View",
        assessment: "Positioned directly at the mouth of Dubai Marina, the unique 90-degree twist allows the majority of units to catch open water views of the Arabian Gulf and Ain Dubai. Coastline zoning prevents any future offshore high-rise development.",
        protectedOrientations: [
          "North-West (Marina entrance and open sea)",
          "West (Bluewaters Island & Ain Dubai)"
        ],
        threatOrientations: [
          "South-East (Lower floors under level 20 face Marina Heights)"
        ]
      },
      solarExposure: {
        optimalAspect: "East / North-East (Twisted balconies shade living rooms naturally)",
        harshAspect: "South-West (Upper helix rotation absorbs peak sunset rays)",
        coolingEnergyImpact: "Low (-18% due to helical self-shading facade ribs)",
        solarHeatGainRating: "Superior (Integrated titanium screen fins & solar-control glazing)",
        residentTip: "The 1.2-degree floorplate rotation acts as an architectural sunshade; living rooms stay cooler by 3–4°C compared to conventional flat glass boxes."
      },
      walkability: {
        score: 82,
        category: "Very Walkable",
        metroStation: "Marina Towers Tram Station",
        metroDistanceMinutes: 3,
        metroAccessType: "Shaded Boulevard Walk",
        dailyEssentialsOnFoot: "Direct steps to Dubai Marina Walk, yacht charter berths, Spinneys, and outdoor cafes along the water."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Защищенный вид 90° винтовой башни на вход в Марину",
        assessment: "Расположение у самого входа в гавань Дубай Марина и спиральный поворот на 90 градусов обеспечивают большинству квартир открытые виды на Персидский залив и колесо Ain Dubai. Прибрежное зонирование исключает строительство высоток в море перед башней.",
        protectedOrientations: [
          "Северо-Запад (Вход в Марину и открытое море)",
          "Запад (Остров Bluewaters и колесо Ain Dubai)"
        ],
        threatOrientations: [
          "Юго-Восток (Ниже 20 этажа вид на соседний комплекс Marina Heights)"
        ]
      },
      solarExposure: {
        optimalAspect: "Восток / Северо-Восток (Спиральные балконы естественно притеняют гостиные)",
        harshAspect: "Юго-Запад (Верхние уровни улавливают прямой закатный зной)",
        coolingEnergyImpact: "Низкое (-18% за счет самозатенения спирального фасада)",
        solarHeatGainRating: "Превосходный (Титановые солнцезащитные ламели и энергоэффективное остекление)",
        residentTip: "Поворот каждого этажа на 1.2 градуса работает как архитектурный навес: температура в гостиных на 3–4°C ниже обычных стеклянных башен."
      },
      walkability: {
        score: 82,
        category: "Высокая пешеходная доступность",
        metroStation: "Трамвайная станция Marina Towers",
        metroDistanceMinutes: 3,
        metroAccessType: "Затененный променад вдоль бульвара",
        dailyEssentialsOnFoot: "Выход прямо на променад Marina Walk, причалы для яхт, супермаркет Spinneys и рестораны у воды в пределах 2 минут."
      }
    },
    ar: {
      viewRadar: {
        riskLevel: "protected",
        status: "إطلالة محمية لبرج لولبي 90 درجة على مدخل المارينا",
        assessment: "يقع البرج عند مدخل دبي مارينا مباشرة، ويتيح الالتفاف الحلزوني بمقدار 90 درجة لأغلب الشقق الاستمتاع بإطلالات مائية مفتوحة على الخليج العربي وعين دبي. المخطط الساحلي يمنع أي تطوير بحري مستقبلي.",
        protectedOrientations: [
          "الشمال الغربي (مدخل قناة المارينا والبحر المفتوح)",
          "الغرب (جزيرة بلوواترز وعين دبي)"
        ],
        threatOrientations: [
          "الجنوب الشرقي (الطوابق دون 20 تواجه مارينا هايتس)"
        ]
      },
      solarExposure: {
        optimalAspect: "الشرق / الشمال الشرقي (الشرفات الملتوية تظلل غرف المعيشة طبيعياً)",
        harshAspect: "الجنوب الغربي (الالتفاف العلوي يمتص شمس الغروب المباشرة)",
        coolingEnergyImpact: "منخفض (-18% بفضل التظليل الذاتي للأضلاع الحلزونية)",
        solarHeatGainRating: "فائق (شفرات تيتانيوم مدمجة وزجاج عازل للحرارة)",
        residentTip: "دوران كل طابق بمقدار 1.2 درجة يعمل كمظلة معمارية؛ تظل غرف المعيشة أبرد بـ 3 إلى 4 درجات مئوية مقارنة بالأبراج التقليدية."
      },
      walkability: {
        score: 82,
        category: "مناسب جداً للمشي اليومي",
        metroStation: "محطة ترام مارينا تاورز",
        metroDistanceMinutes: 3,
        metroAccessType: "ممشى بوليفارد مظلل",
        dailyEssentialsOnFoot: "خطوات معدودة تفصلك عن ممشى دبي مارينا، مراسي اليخوت، سوبرماركت سبينيس والمقاهي المائية."
      }
    },
    zh: {
      viewRadar: {
        riskLevel: "protected",
        status: "受保护90度扭转游艇港入海口一线景观",
        assessment: "傲立于迪拜游艇港（Dubai Marina）入海口黄金节点，独特的90度螺旋扭转设计使绝大多数户型均能尽收阿拉伯湾与蓝水岛迪拜眼（Ain Dubai）浩瀚水景。海岸线红线规划严禁任何离岸高楼遮挡。",
        protectedOrientations: [
          "西北朝向（游艇港主出海口与一望无际开阔外海）",
          "西侧朝向（蓝水岛 Bluewaters 与迪拜眼巨轮全景）"
        ],
        threatOrientations: [
          "东南向（20层以下低区部分户型与后排Marina Heights对望）"
        ]
      },
      solarExposure: {
        optimalAspect: "东向/东北向（旋转悬挑阳台形成天然自遮阳体系）",
        harshAspect: "西南向（顶层旋转顶角受黄昏西晒光照影响）",
        coolingEnergyImpact: "极低（自遮阳流线型外骨骼降低空调制冷负荷18%）",
        solarHeatGainRating: "极佳（集成式钛合金遮阳鳍片与高系数隔热防晒玻璃）",
        residentTip: "单层1.2度的精准旋转设计兼备建筑遮阳伞功能，室内实测体感温度比同等全平玻璃幕墙低3–4°C。"
      },
      walkability: {
        score: 82,
        category: "高度适宜步行",
        metroStation: "Marina Towers有轨电车站",
        metroDistanceMinutes: 3,
        metroAccessType: "绿荫覆盖林荫大道步行道",
        dailyEssentialsOnFoot: "举步即达Marina Walk滨水大道、私家游艇码头、Spinneys高阶超市与水岸米其林露天餐吧。"
      }
    },
    de: {
      viewRadar: {
        riskLevel: "protected",
        status: "Geschützter 90°-Helix-Blick auf den Marina-Eingang",
        assessment: "Direkt an der Mündung der Dubai Marina gelegen, ermöglicht die 90-Grad-Drehung des Turms den meisten Residenzen freie Sicht auf das Meer und Ain Dubai. Das Küstenbaurecht schließt künftige Hochbauten vor dem Turm aus.",
        protectedOrientations: [
          "Nordwest (Marina-Kanalmündung und offenes Meer)",
          "West (Bluewaters Island & Ain Dubai)"
        ],
        threatOrientations: [
          "Südost (Untere Stockwerke unter Ebene 20 blicken auf Marina Heights)"
        ]
      },
      solarExposure: {
        optimalAspect: "Ost / Nordost (Verdrehte Balkone beschatten Wohnräume natürlich)",
        harshAspect: "Südwest (Obere Drehung nimmt intensive Abendsonne auf)",
        coolingEnergyImpact: "Niedrig (-18% durch helixförmige Selbstbeschattung)",
        solarHeatGainRating: "Hervorragend (Titan-Sonnenschutzlamellen und Low-E)",
        residentTip: "Die 1,2-Grad-Drehung pro Etage wirkt als Sonnenschutz; Wohnbereiche bleiben im Schnitt 3–4°C kühler als klassische Glasfassaden."
      },
      walkability: {
        score: 82,
        category: "Sehr fußgängerfreundlich",
        metroStation: "Marina Towers Tram Station",
        metroDistanceMinutes: 3,
        metroAccessType: "Schattiger Boulevard-Spaziergang",
        dailyEssentialsOnFoot: "Direkter Zugang zum Dubai Marina Walk, Yachthafenliegeplätzen, Spinneys und Ufercafés."
      }
    },
    fr: {
      viewRadar: {
        riskLevel: "protected",
        status: "Vue Protégée Tour Hélicoïdale 90° Entrée de la Marina",
        assessment: "Située à l'embouchure de la marina, la torsion à 90 degrés permet à la plupart des appartements d'offrir une vue dégagée sur le golfe Persique et Ain Dubai. Aucun projet maritime ne peut bloquer l'horizon.",
        protectedOrientations: [
          "Nord-Ouest (Entrée du canal de la marina et pleine mer)",
          "Ouest (Île Bluewaters & grande roue Ain Dubai)"
        ],
        threatOrientations: [
          "Sud-Est (Étages inférieurs sous le niveau 20 orientés vers Marina Heights)"
        ]
      },
      solarExposure: {
        optimalAspect: "Est / Nord-Est (Les balcons en spirale créent une ombre naturelle)",
        harshAspect: "Sud-Ouest (Le sommet en rotation absorbe le soleil couchant)",
        coolingEnergyImpact: "Faible (-18% grâce à l'auto-ombrage de la façade hélicoïdale)",
        solarHeatGainRating: "Supérieur (Lamelles brise-soleil en titane et verre solaire)",
        residentTip: "La rotation de 1,2 degré par dalle agit comme un pare-soleil; les pièces à vivre restent 3 à 4°C plus fraîches que dans les tours vitrées classiques."
      },
      walkability: {
        score: 82,
        category: "Très facile à pied",
        metroStation: "Station de Tramway Marina Towers",
        metroDistanceMinutes: 3,
        metroAccessType: "Promenade ombragée sur boulevard",
        dailyEssentialsOnFoot: "Accès immédiat à la promenade Marina Walk, aux pontons de yachts, à Spinneys et aux terrasses au bord de l'eau."
      }
    },
    it: {
      viewRadar: {
        riskLevel: "protected",
        status: "Vista Protetta Elica 90° Ingresso Marina",
        assessment: "Posizionata all'ingresso di Dubai Marina, la torsione di 90 gradi garantisce visuali aperte sul Golfo Arabico e Ain Dubai. Il piano costiero vieta qualsiasi costruzione alta offshore.",
        protectedOrientations: [
          "Nord-Ovest (Ingresso del canale della Marina e mare aperto)",
          "Ovest (Isola Bluewaters e Ain Dubai)"
        ],
        threatOrientations: [
          "Sud-Est (Piani inferiori sotto il livello 20 verso Marina Heights)"
        ]
      },
      solarExposure: {
        optimalAspect: "Est / Nord-Est (Balconi elicoidali che creano ombra naturale)",
        harshAspect: "Sud-Ovest (Rotazione superiore esposta al calore del tramonto)",
        coolingEnergyImpact: "Basso (-18% grazie all'auto-ombreggiamento di facciata)",
        solarHeatGainRating: "Superiore (Alette frangisole in titanio e vetrate termoriflettenti)",
        residentTip: "La rotazione di 1,2 gradi per piano funge da schermatura solare; i soggiorni risultano più freschi di 3–4°C rispetto ai normali cubi di vetro."
      },
      walkability: {
        score: 82,
        category: "Molto accessibile a piedi",
        metroStation: "Stazione Tram Marina Towers",
        metroDistanceMinutes: 3,
        metroAccessType: "Passeggiata ombreggiata sul viale",
        dailyEssentialsOnFoot: "Accesso diretto a Marina Walk, ormeggi per yacht, supermercato Spinneys e ristoranti sul canale."
      }
    },
    tr: {
      viewRadar: {
        riskLevel: "protected",
        status: "Korumalı 90° Helis Marina Girişi Manzarası",
        assessment: "Dubai Marina'nın ağzında konumlanan 90 derecelik burgu mimari, dairelerin çoğuna Basra Körfezi ve Ain Dubai manzarası sunar. Kıyı şeridi imar koruması gelecekteki yapılaşmayı engeller.",
        protectedOrientations: [
          "Kuzeybatı (Marina girişi ve açık deniz)",
          "Batı (Bluewaters Adası ve Ain Dubai)"
        ],
        threatOrientations: [
          "Güneydoğu (20. kat altı Marina Heights'a bakar)"
        ]
      },
      solarExposure: {
        optimalAspect: "Doğu / Kuzeydoğu (Burgu balkonlar salonları doğal olarak gölgeler)",
        harshAspect: "Güneybatı (Üst dönüş gün batımı sıcaklığını emer)",
        coolingEnergyImpact: "Düşük (Kendi kendini gölgeleyen cephe ile -%18 soğutma yükü)",
        solarHeatGainRating: "Üstün (Titanyum kanatçıklar ve güneş kontrollü camlar)",
        residentTip: "Kat başına 1,2 derecelik dönüş güneş kırıcı görevi görür; yaşam alanları düz cam kulelere kıyasla 3–4°C daha serindir."
      },
      walkability: {
        score: 82,
        category: "Yüksek Yürüme Kolaylığı",
        metroStation: "Marina Towers Tramvay İstasyonu",
        metroDistanceMinutes: 3,
        metroAccessType: "Gölgeli Bulvar Yolu",
        dailyEssentialsOnFoot: "Dubai Marina Walk kordonuna, yat bağlama iskelelerine, Spinneys süpermarkete doğrudan erişim."
      }
    },
    hi: {
      viewRadar: {
        riskLevel: "protected",
        status: "संरक्षित 90° हेलिक्स मरीना प्रवेश द्वार दृश्य",
        assessment: "दुबई मरीना के प्रवेश द्वार पर स्थित, इसका 90 डिग्री का घुमाव अधिकांश इकाइयों को अरब की खाड़ी और ऐन दुबई के खुले पानी के दृश्य प्रदान करता है। तटीय ज़ोनिंग भविष्य में किसी भी निर्माण को रोकती है।",
        protectedOrientations: [
          "उत्तर-पश्चिम (मरीना प्रवेश द्वार और खुला समुद्र)",
          "पश्चिम (ब्लूवॉटर्स द्वीप और ऐन दुबई)"
        ],
        threatOrientations: [
          "दक्षिण-पूर्व (स्तर 20 से नीचे मरीना हाइट्स की ओर मुख)"
        ]
      },
      solarExposure: {
        optimalAspect: "पूर्व / उत्तर-पूर्व (घुमावदार बालकनियां लिविंग रूम को प्राकृतिक छाया देती हैं)",
        harshAspect: "दक्षिण-पश्चिम (ऊपरी घुमाव पर सूर्यास्त की धूप का प्रभाव)",
        coolingEnergyImpact: "कम (स्व-छायांकित मुखौटे के कारण -18%)",
        solarHeatGainRating: "उत्कृष्ट (टाइटेनियम स्क्रीन फिन और सौर-नियंत्रण ग्लेज़िंग)",
        residentTip: "प्रति मंजिल 1.2 डिग्री का घुमाव आर्किटेक्चरल सनशेड की तरह काम करता है; फ्लैट ग्लास बॉक्स की तुलना में कमरे 3–4°C ठंडे रहते हैं।"
      },
      walkability: {
        score: 82,
        category: "अत्यधिक सुगम पैदल क्षेत्र",
        metroStation: "मरीना टावर्स ट्राम स्टेशन",
        metroDistanceMinutes: 3,
        metroAccessType: "छायादार बुलेवार्ड वॉक",
        dailyEssentialsOnFoot: "दुबई मरीना वॉक, यॉट बर्थ, स्पिनिज़ और कैफे तक सीधी पहुंच।"
      }
    },
    ur: {
      viewRadar: {
        riskLevel: "protected",
        status: "محفوظ 90 ڈگری ہیلکس مرینا اینٹرنس ویو",
        assessment: "دبئی مرینا کے دہانے پر واقع، 90 ڈگری کا منفرد موڑ زیادہ تر رہائش گاہوں کو خلیج عرب اور عین دبئی کا کھلا سمندری نظارہ فراہم کرتا ہے۔ ساحلی قوانین آگے نئی تعمیر کی اجازت نہیں دیتے۔",
        protectedOrientations: [
          "شمال مغرب (مرینا داخلی راستہ اور کھلا سمندر)",
          "مغرب (بلو واٹرز آئی لینڈ اور عین دبئی)"
        ],
        threatOrientations: [
          "جنوب مشرق (منزل 20 سے نیچے مرینا ہائٹس کا رخ)"
        ]
      },
      solarExposure: {
        optimalAspect: "مشرق / شمال مشرق (بل کھاتی بالکونیاں قدرتی سایہ فراہم کرتی ہیں)",
        harshAspect: "جنوب مغرب (اوپری منزلوں پر شام کی تپش)",
        coolingEnergyImpact: "کم (سیلف شیڈنگ فساڈ کی بدولت 18 فیصد کم توانائی)",
        solarHeatGainRating: "اعلیٰ (ٹائٹینیم اسکرین اور سولر کنٹرول گلیزنگ)",
        residentTip: "ہر منزل کا 1.2 ڈگری موڑ سن شیڈ کا کام کرتا ہے؛ کمرے عام شیشے کی عمارتوں سے 3 تا 4 ڈگری زیادہ ٹھنڈے رہتے ہیں۔"
      },
      walkability: {
        score: 82,
        category: "انتہائی پیدل رسائی کا حامل",
        metroStation: "مرینا ٹاورز ٹرام اسٹیشن",
        metroDistanceMinutes: 3,
        metroAccessType: "سایہ دار پام بلیوارڈ واک",
        dailyEssentialsOnFoot: "دبئی مرینا واک، یاٹ برتھ، اسپنیس اور ریسٹورنٹس تک 2 سے 3 منٹ میں پیدل رسائی۔"
      }
    }
  },
  "princess-tower": {
    en: {
      viewRadar: {
        riskLevel: "low",
        status: "Protected Frontline Sea & Palm Aspect",
        assessment: "West and North-West facing apartments above level 35 look straight over the Dubai Marina channel towards Palm Jumeirah with permanent water sightlines. Rear-facing units looking East face the congested Marina supertall cluster with closer neighbor proximity.",
        protectedOrientations: [
          "North-West (Palm Jumeirah & Arabian Gulf waters)",
          "West (Dubai Marina Channel Entrance)"
        ],
        threatOrientations: [
          "East (Faces Marina Crown & 23 Marina at 80m distance)",
          "South (Localized view overlap with Marina 101)"
        ]
      },
      solarExposure: {
        optimalAspect: "North / North-East (Panoramic Marina views without sun glare)",
        harshAspect: "South-West (Direct afternoon Gulf heat soak)",
        coolingEnergyImpact: "Standard (Empower capacity fee applies)",
        solarHeatGainRating: "High (Double Acoustic Tinted Glazing)",
        residentTip: "North-facing residences enjoy the best balance: vivid views of Palm Jumeirah without the scorching afternoon sun heating the structural balcony slab."
      },
      walkability: {
        score: 84,
        category: "Very Walkable",
        metroStation: "Mina Seyahi Tram Station (links to Sobha Realty Metro)",
        metroDistanceMinutes: 2,
        metroAccessType: "Shaded Boulevard Walk",
        dailyEssentialsOnFoot: "Carrefour Market, Marina Walk waterfront promenade, Barasti beach club, and pharmacies reachable within a 3-minute stroll."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "low",
        status: "Защищенный вид на первую линию моря и Пальму",
        assessment: "Квартиры с окнами на запад и северо-запад выше 35 этажа выходят прямо на канал Дубай Марина и остров Пальма Джумейра с постоянным морским горизонтом. Восточные квартиры смотрят на плотный высотный кластер Марины.",
        protectedOrientations: [
          "Северо-Запад (Пальма Джумейра и воды Персидского залива)",
          "Запад (Вход в судоходный канал Дубай Марина)"
        ],
        threatOrientations: [
          "Восток (Башни Marina Crown и 23 Marina на дистанции 80 м)",
          "Юг (Локальное перекрытие ракурса башней Marina 101)"
        ]
      },
      solarExposure: {
        optimalAspect: "Север / Северо-Восток (Панорама гавани без слепящего солнца)",
        harshAspect: "Юго-Запад (Прямой нагрев полуденным солнцем со стороны Залива)",
        coolingEnergyImpact: "Стандартное (Применяется тариф мощности Empower)",
        solarHeatGainRating: "Высокий (Двойное тонированное шумозащитное остекление)",
        residentTip: "Северные квартиры имеют идеальный баланс: яркие виды на Пальму Джумейра без перегрева балконной плиты полуденным солнцем."
      },
      walkability: {
        score: 84,
        category: "Высокая пешеходная доступность",
        metroStation: "Трамвайная станция Mina Seyahi (пересадка на метро Sobha Realty)",
        metroDistanceMinutes: 2,
        metroAccessType: "Затененный променад вдоль бульвара",
        dailyEssentialsOnFoot: "Супермаркет Carrefour, набережная Marina Walk, пляжный клуб Barasti и аптеки в пределах 3 минут пешком."
      }
    },
    ar: {
      viewRadar: {
        riskLevel: "low",
        status: "إطلالة محمية على الواجهة البحرية ونخلة جميرا",
        assessment: "الشقق ذات الواجهة الغربية والشمالية الغربية فوق الطابق 35 تطل مباشرة على قناة دبي مارينا نحو نخلة جميرا مع خطوط رؤية مائية دائمة. الوحدات الخلفية المطلة شرقاً تواجه كتلة الأبراج الشاهقة القريبة.",
        protectedOrientations: [
          "الشمال الغربي (نخلة جميرا ومياه الخليج العربي)",
          "الغرب (مدخل قناة دبي مارينا)"
        ],
        threatOrientations: [
          "الشرق (مواجهة أبراج مارينا كراون و23 مارينا على مسافة 80 متراً)",
          "الجنوب (تداخل جزئي للرؤية مع مارينا 101)"
        ]
      },
      solarExposure: {
        optimalAspect: "الشمال / الشمال الشرقي (إطلالات بانورامية على المارينا دون وهج شمسي)",
        harshAspect: "الجنوب الغربي (امتصاص مباشر لحرارة الخليج بعد الظهر)",
        coolingEnergyImpact: "قياسي (تطبق رسوم سعة إمباور)",
        solarHeatGainRating: "مرتفع (زجاج مزدوج مظلل وعازل للصوت)",
        residentTip: "تتمتع المساكن ذات الواجهة الشمالية بأفضل توازن: إطلالات نقية على نخلة جميرا دون سخونة شمس ما بعد الظهر."
      },
      walkability: {
        score: 84,
        category: "مناسب جداً للمشي اليومي",
        metroStation: "محطة ترام الميناء السياحي (تتصل بمترو شوبا العقارية)",
        metroDistanceMinutes: 2,
        metroAccessType: "ممشى بوليفارد مظلل",
        dailyEssentialsOnFoot: "كارفور ماركت، ممشى مارينا ووك المائي، وصيدليات متوفرة خلال دقيقتين إلى 3 دقائق سيراً."
      }
    },
    zh: {
      viewRadar: {
        riskLevel: "low",
        status: "受保护的一线海景与棕榈岛景观",
        assessment: "35层以上西向及西北向公寓直面迪拜游艇港航道与朱美拉棕榈岛，享受不可遮挡的海天景致。东侧后向户型面向玛丽娜超高层密集建筑群，楼间距较为紧凑。",
        protectedOrientations: [
          "西北朝向（朱美拉棕榈岛与阿拉伯湾湛蓝水系）",
          "西侧朝向（迪拜游艇港主出海口）"
        ],
        threatOrientations: [
          "东向（距Marina Crown与23 Marina约80米视线对望）",
          "南向（与Marina 101存在部分局部视线交叠）"
        ]
      },
      solarExposure: {
        optimalAspect: "北向/东北向（尽揽游艇港全景且避免刺眼西晒）",
        harshAspect: "西南向（午后阳光直接暴晒阳台与客厅玻璃）",
        coolingEnergyImpact: "标准（按Empower固定容量费与用电计收）",
        solarHeatGainRating: "高（双层隔音防紫外线遮阳有色镀膜）",
        residentTip: "北向公寓兼备绝佳居住品质：尽收棕榈岛绝美景致，同时避免强烈西晒炙烤阳台结构板。"
      },
      walkability: {
        score: 84,
        category: "高度适宜步行",
        metroStation: "Mina Seyahi有轨电车站（直通Sobha Realty地铁站）",
        metroDistanceMinutes: 2,
        metroAccessType: "绿荫覆盖林荫大道步行道",
        dailyEssentialsOnFoot: "家乐福超市、Marina Walk滨海步道、Barasti沙滩俱乐部及药房步行3分钟内均可达。"
      }
    },
    de: {
      viewRadar: {
        riskLevel: "low",
        status: "Geschützter Blick auf Meer & Palm Jumeirah",
        assessment: "West- und nordwestlich ausgerichtete Wohnungen ab Ebene 35 blicken über den Marina-Kanal direkt auf die Palm Jumeirah. Die rückwärtigen Ost-Einheiten blicken auf den dicht bebauten Marina-Super-Tall-Cluster.",
        protectedOrientations: [
          "Nordwest (Palm Jumeirah & Arabischer Golf)",
          "West (Eingang des Marina-Kanals)"
        ],
        threatOrientations: [
          "Ost (Blickt in 80 m Abstand auf Marina Crown & 23 Marina)",
          "Süd (Teilweise Sichtüberschneidung mit Marina 101)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nord / Nordost (Panoramablick auf die Marina ohne Blendung)",
        harshAspect: "Südwest (Direkte Nachmittagshitze vom Golf)",
        coolingEnergyImpact: "Standard (Empower-Kapazitätsgebühr fällt an)",
        solarHeatGainRating: "Hoch (Doppelt verglaste Akustik-Tönung)",
        residentTip: "Nordresidenzen bieten die beste Balance: klarer Blick auf Palm Jumeirah ohne sengende Nachmittagshitze auf dem Balkon."
      },
      walkability: {
        score: 84,
        category: "Sehr fußgängerfreundlich",
        metroStation: "Mina Seyahi Tram Station (Anbindung an Sobha Realty Metro)",
        metroDistanceMinutes: 2,
        metroAccessType: "Schattiger Boulevard-Spaziergang",
        dailyEssentialsOnFoot: "Carrefour Market, Uferpromenade Marina Walk, Barasti Beach Club und Apotheken in 3 Minuten zu Fuß."
      }
    },
    fr: {
      viewRadar: {
        riskLevel: "low",
        status: "Vue Mer & Palm Jumeirah en Première Ligne Protégée",
        assessment: "Les appartements orientés Ouest et Nord-Ouest au-dessus du 35e étage surplombent le canal de la marina vers Palm Jumeirah. Les unités arrières orientées Est font face au cluster dense des tours de la Marina.",
        protectedOrientations: [
          "Nord-Ouest (Palm Jumeirah & eaux du Golfe)",
          "Ouest (Entrée du chenal de la marina)"
        ],
        threatOrientations: [
          "Est (Face à Marina Crown et 23 Marina à 80 m de distance)",
          "Sud (Chevauchement visuel partiel avec Marina 101)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nord / Nord-Est (Vue panoramique sur la marina sans éblouissement)",
        harshAspect: "Sud-Ouest (Exposition solaire directe de l'après-midi)",
        coolingEnergyImpact: "Standard (Tarification de puissance Empower en vigueur)",
        solarHeatGainRating: "Élevé (Double vitrage acoustique teinté)",
        residentTip: "Les logements exposés Nord offrent l'équilibre parfait: vue magnifique sur Palm Jumeirah sans surchauffe de la dalle de balcon."
      },
      walkability: {
        score: 84,
        category: "Très facile à pied",
        metroStation: "Station de tram Mina Seyahi (liaison métro Sobha Realty)",
        metroDistanceMinutes: 2,
        metroAccessType: "Promenade ombragée sur boulevard",
        dailyEssentialsOnFoot: "Supermarché Carrefour, promenade Marina Walk, club de plage Barasti et pharmacies accessibles en 3 minutes à pied."
      }
    },
    it: {
      viewRadar: {
        riskLevel: "low",
        status: "Vista Protetta sul Mare e Palm Jumeirah",
        assessment: "Gli appartamenti a ovest e nord-ovest oltre il 35° piano guardano direttamente il canale della marina verso Palm Jumeirah. Le unità posteriori a est guardano verso il fitto cluster di grattacieli della Marina.",
        protectedOrientations: [
          "Nord-Ovest (Palm Jumeirah e acque del Golfo)",
          "Ovest (Ingresso del canale della Marina)"
        ],
        threatOrientations: [
          "Est (Affaccia su Marina Crown e 23 Marina a 80m)",
          "Sud (Parziale sovrapposizione visiva con Marina 101)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nord / Nord-Est (Vista panoramica senza riflessi solari)",
        harshAspect: "Sud-Ovest (Calore diretto pomeridiano dal Golfo)",
        coolingEnergyImpact: "Standard (Si applica la tariffa di potenza Empower)",
        solarHeatGainRating: "Alto (Doppio vetro acustico oscurato)",
        residentTip: "Le residenze a nord offrono il miglior equilibrio: vedute suggestive su Palm Jumeirah senza il calore pomeridiano che surriscalda i terrazzi."
      },
      walkability: {
        score: 84,
        category: "Molto accessibile a piedi",
        metroStation: "Stazione Tram Mina Seyahi (collegamento con Metro Sobha)",
        metroDistanceMinutes: 2,
        metroAccessType: "Passeggiata ombreggiata sul viale",
        dailyEssentialsOnFoot: "Supermercato Carrefour, passeggiata Marina Walk, Barasti beach club e farmacie a 3 minuti di cammino."
      }
    },
    tr: {
      viewRadar: {
        riskLevel: "low",
        status: "Korumalı Ön Cephe Deniz ve Palm Manzarası",
        assessment: "35. kat üzerindeki Batı ve Kuzeybatı cepheli daireler doğrudan Dubai Marina kanalı üzerinden Palm Jumeirah'a bakar. Doğuya bakan arka üniteler Marina'nın yoğun gökdelen kümesine bakar.",
        protectedOrientations: [
          "Kuzeybatı (Palm Jumeirah ve Basra Körfezi suları)",
          "Batı (Dubai Marina Kanal Girişi)"
        ],
        threatOrientations: [
          "Doğu (80m mesafede Marina Crown ve 23 Marina)",
          "Güney (Marina 101 ile kısmi açı çakışması)"
        ]
      },
      solarExposure: {
        optimalAspect: "Kuzey / Kuzeydoğu (Göz kamaşması olmadan panoramik Marina manzarası)",
        harshAspect: "Güneybatı (Öğleden sonra doğrudan Körfez sıcaklığı)",
        coolingEnergyImpact: "Standart (Empower kapasite ücreti uygulanır)",
        solarHeatGainRating: "Yüksek (Çift Akustik Renkli Cam)",
        residentTip: "Kuzey cepheli konutlar en iyi dengeye sahiptir: balkonu aşırı ısıtmadan Palm Jumeirah'ın canlı manzarası."
      },
      walkability: {
        score: 84,
        category: "Yüksek Yürüme Kolaylığı",
        metroStation: "Mina Seyahi Tramvay İstasyonu (Sobha Realty Metrosuna bağlı)",
        metroDistanceMinutes: 2,
        metroAccessType: "Gölgeli Bulvar Yolu",
        dailyEssentialsOnFoot: "Carrefour Market, Marina Walk kordonu, Barasti beach club ve eczaneler 3 dakikalık yürüyüş mesafesinde."
      }
    },
    hi: {
      viewRadar: {
        riskLevel: "low",
        status: "सुरक्षित फ्रंटलाइन समुद्र और पाम दृश्य",
        assessment: "स्तर 35 से ऊपर के पश्चिम और उत्तर-पश्चिम मुखी अपार्टमेंट सीधे दुबई मरीना चैनल के पार पाम जुमेराह की ओर देखते हैं। पूर्व की ओर मुख वाले पिछले हिस्से मरीना के घने टावरों का सामना करते हैं।",
        protectedOrientations: [
          "उत्तर-पश्चिम (पाम जुमेराह और अरब की खाड़ी का पानी)",
          "पश्चिम (दुबई मरीना चैनल प्रवेश द्वार)"
        ],
        threatOrientations: [
          "पूर्व (80 मीटर दूरी पर मरीना क्राउन और 23 मरीना)",
          "दक्षिण (मरीना 101 के साथ आंशिक दृश्य ओवरलैप)"
        ]
      },
      solarExposure: {
        optimalAspect: "उत्तर / उत्तर-पूर्व (बिना चकाचौंध के मनोरम मरीना दृश्य)",
        harshAspect: "दक्षिण-पश्चिम (दोपहर की सीधी धूप और गर्मी)",
        coolingEnergyImpact: "मानक (एम्पावर क्षमता शुल्क लागू)",
        solarHeatGainRating: "उच्च (डबल ध्वनिक टिंटेड ग्लेज़िंग)",
        residentTip: "उत्तर मुखी आवास सर्वोत्तम संतुलन का आनंद लेते हैं: बालकनी को गर्म किए बिना पाम जुमेराह का खुला दृश्य।"
      },
      walkability: {
        score: 84,
        category: "अत्यधिक सुगम पैदल क्षेत्र",
        metroStation: "मीना सेयाही ट्राम स्टेशन (शोभा रियल्टी मेट्रो से जुड़ा)",
        metroDistanceMinutes: 2,
        metroAccessType: "छायादार बुलेवार्ड वॉक",
        dailyEssentialsOnFoot: "कैरेफोर मार्केट, मरीना वॉक प्रोमेनेड, बारास्ती बीच क्लब और फार्मेसी 3 मिनट की पैदल दूरी पर।"
      }
    },
    ur: {
      viewRadar: {
        riskLevel: "low",
        status: "محفوظ سامنے کا سمندر اور پام کا نظارہ",
        assessment: "35ویں منزل سے اوپر مغرب اور شمال مغرب کے اپارٹمنٹس دبئی مرینا چینل سے پام جمیرہ کی طرف بلارکاوٹ نظارہ دیتے ہیں۔ مشرقی رخ کے اپارٹمنٹس مرینا کے قریبی بلند ٹاورز کا سامنا کرتے ہیں۔",
        protectedOrientations: [
          "شمال مغرب (پام جمیرہ اور خلیج عرب کے شفاف پانی)",
          "مغرب (دبئی مرینا چینل کا داخلی راستہ)"
        ],
        threatOrientations: [
          "مشرق (80 میٹر کے فاصلے پر مرینا کراؤن اور 23 مرینا)",
          "جنوب (مرینا 101 کے ساتھ جزوی زاویہ)"
        ]
      },
      solarExposure: {
        optimalAspect: "شمال / شمال مشرق (تیز چمک کے بغیر مرینا کا دلکش نظارہ)",
        harshAspect: "جنوب مغرب (دوپہر کی خلیجی دھوپ کی تپش)",
        coolingEnergyImpact: "معیاری (ایم پاور کا طے شدہ چارج لاگو ہوتا ہے)",
        solarHeatGainRating: "اعلیٰ (ڈبل ایکوسٹک ٹنٹڈ شیشہ)",
        residentTip: "شمالی رخ والی رہائش گاہیں سب سے متوازن ہیں: بالکونی سلیب پر تپش کے بغیر پام جمیرہ کا شاندار منظر۔"
      },
      walkability: {
        score: 84,
        category: "انتہائی پیدل رسائی کا حامل",
        metroStation: "مینا سیاحی ٹرام اسٹیشن (شوبھا ریالٹی میٹرو سے منسلک)",
        metroDistanceMinutes: 2,
        metroAccessType: "سایہ دار پام بلیوارڈ واک",
        dailyEssentialsOnFoot: "کیریفور مارکیٹ، مرینا واک واٹر فرنٹ پرومینیڈ، باراستی بیچ کلب اور ادویات کی دکانیں 3 منٹ کی واک پر۔"
      }
    }
  },
  "address-downtown": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% Permanently Guaranteed Frontline Fountain View",
        assessment: "Front-row position directly on Burj Lake opposite Burj Khalifa. Because the lake and dancing fountains cannot be built upon, front-facing suites have zero risk of view obstruction for perpetuity.",
        protectedOrientations: [
          "North-West (Direct Burj Khalifa full-height spire and dancing fountain show - 100% Protected)",
          "West (Downtown Boulevard greenery)"
        ],
        threatOrientations: [
          "East (Back facing Financial Centre Road highway)"
        ]
      },
      solarExposure: {
        optimalAspect: "North-West (Enjoys evening fountain illuminations with sunset backdrop)",
        harshAspect: "South (Rear facade absorbs midday solar heat)",
        coolingEnergyImpact: "Standard Hotel Chiller Reserve",
        solarHeatGainRating: "Superior (Commercial-grade Low-E insulated glass units)",
        residentTip: "Even though North-West catches late afternoon light, the evening fountain reflections and Burj Khalifa light shows offer Dubai's highest rental premium."
      },
      walkability: {
        score: 95,
        category: "Walker's Paradise",
        metroStation: "Burj Khalifa / Dubai Mall Metro Station",
        metroDistanceMinutes: 5,
        metroAccessType: "Direct Air-Conditioned Travellator Tunnel",
        dailyEssentialsOnFoot: "Connected by air-conditioned bridge to Dubai Mall; gourmet dining, supermarkets, and wellness facilities at your doorstep."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% гарантированный фронтальный вид на Фонтаны",
        assessment: "Первая линия озера Бурдж прямо напротив Бурдж-Халифа. Поскольку акватория озера и танцующих фонтанов не подлежит застройке, фронтальные резиденции обладают бессрочной гарантией сохранения панорамы.",
        protectedOrientations: [
          "Северо-Запад (Прямой вид во всю высоту Бурдж-Халифа и шоу фонтанов — 100% защита)",
          "Запад (Озелененный бульвар Даунтауна)"
        ],
        threatOrientations: [
          "Восток (Тыльная сторона выходит на магистраль Financial Centre Road)"
        ]
      },
      solarExposure: {
        optimalAspect: "Северо-Запад (Вечерняя иллюминация фонтанов на фоне заката)",
        harshAspect: "Юг (Тыльный фасад аккумулирует полуденное тепло)",
        coolingEnergyImpact: "Стандартное (Гостиничный резерв охлаждения)",
        solarHeatGainRating: "Превосходный (Премиальный Low-E стеклопакет коммерческого класса)",
        residentTip: "Несмотря на закатное солнце на северо-западе, вечерние световые шоу на Бурдж-Халифа обеспечивают этой ориентации максимальную арендную премию в Дубае."
      },
      walkability: {
        score: 95,
        category: "Рай для пешехода (Вся инфраструктура рядом)",
        metroStation: "Станция метро Burj Khalifa / Dubai Mall",
        metroDistanceMinutes: 5,
        metroAccessType: "Прямой кондиционированный траволаторный тоннель",
        dailyEssentialsOnFoot: "Соединение кондиционированным мостом с Dubai Mall; рестораны высокой кухни, супермаркеты и спа прямо у порога."
      }
    },
    ar: {
      viewRadar: {
        riskLevel: "protected",
        status: "إطلالة مضمونة 100% بشكل دائم على نافورة دبي",
        assessment: "موقع مباشر في الصف الأول على بحيرة البرج قبالة برج خليفة. ونظراً لاستحالة البناء على البحيرة والنافورة الراقصة، فإن الأجنحة الأمامية مضمونة ضد أي حجب إلى الأبد.",
        protectedOrientations: [
          "الشمال الغربي (برج خليفة بالكامل وعروض النافورة الراقصة - حماية 100%)",
          "الغرب (مساحات بوليفارد داون تاون الخضراء)"
        ],
        threatOrientations: [
          "الشرق (الواجهة الخلفية المطلة على شارع المركز المالي)"
        ]
      },
      solarExposure: {
        optimalAspect: "الشمال الغربي (إضاءات النافورة المسائية مع خلفية الغروب)",
        harshAspect: "الجنوب (الواجهة الخلفية تمتص حرارة منتصف النهار)",
        coolingEnergyImpact: "احتياطي تبريد فندقي قياسي",
        solarHeatGainRating: "فائق (زجاج مزدوج تجاري عازل Low-E)",
        residentTip: "على الرغم من استقبال الشمال الغربي لشمس العصر، إلا أن انعكاسات النافورة وإضاءات البرج تحقق أعلى عائد إيجاري في دبي."
      },
      walkability: {
        score: 95,
        category: "جنة للمشاة (كافة الخدمات سيراً على الأقدام)",
        metroStation: "محطة مترو برج خليفة / دبي مول",
        metroDistanceMinutes: 5,
        metroAccessType: "نفق مكيف مباشر مع ممشى متحرك",
        dailyEssentialsOnFoot: "جسر مكيف يربطك مباشرة بـ دبي مول؛ مطاعم فاخرة، مراكز تسوق وخدمات ترفيهية على بعد خطوات."
      }
    },
    zh: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% 永久不可遮挡音乐喷泉头排绝景",
        assessment: "傲居哈利法塔湖第一排绝佳正席，直面世界最高建筑哈利法塔与标志性音乐喷泉。由于湖面与喷泉水体永久严禁填埋与施工，前向套房享有不可剥夺的永久头排观景权。",
        protectedOrientations: [
          "西北朝向（哈利法塔全塔尖端雄姿与音乐喷泉水幕秀 - 100%永久保护）",
          "西侧朝向（市中心环形林荫大道核心绿意）"
        ],
        threatOrientations: [
          "东向（后立面朝向金融中心路快速干道）"
        ]
      },
      solarExposure: {
        optimalAspect: "西北朝向（享受伴随落日余晖的晚间喷泉水幕光影）",
        harshAspect: "南侧朝向（后立面承受正午较强的热量蓄积）",
        coolingEnergyImpact: "五星级酒店级标准化中央冷源储备",
        solarHeatGainRating: "极佳（商业旗舰级双银Low-E高透低辐射节能中空玻璃）",
        residentTip: "尽管西北朝向在傍晚时分有短暂日照，但每晚哈利法塔的激光秀与音乐喷泉盛景，赋予其全迪拜无可匹敌的超高租金溢价与入住率。"
      },
      walkability: {
        score: 95,
        category: "步行者天堂（生活全配套步行即达）",
        metroStation: "哈利法塔/迪拜商场地铁站",
        metroDistanceMinutes: 5,
        metroAccessType: "全天候恒温空调自动人行步道连桥",
        dailyEssentialsOnFoot: "全封闭恒温天桥无缝直连迪拜商场（Dubai Mall），顶奢餐饮、米其林星厨、精品超市和水疗养生举步即达。"
      }
    },
    de: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% dauerhaft garantierter Blick auf die Fontänen",
        assessment: "Erste Reihe direkt am Burj Lake gegenüber dem Burj Khalifa. Da der See und die Dubai Fountains nicht bebaut werden können, besteht für die Suiten auf Lebenszeit keinerlei Risiko einer Sichtbeeinträchtigung.",
        protectedOrientations: [
          "Nordwest (Direktansicht Burj Khalifa & Tanzende Fontänen – 100% geschützt)",
          "West (Downtown Boulevard Grünflächen)"
        ],
        threatOrientations: [
          "Ost (Rückseite blickt auf die Financial Centre Road)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nordwest (Abendliche Fontänenbeleuchtung mit Sonnenuntergangskulisse)",
        harshAspect: "Süd (Rückfassade nimmt Mittagshitze auf)",
        coolingEnergyImpact: "Standard-Hotel-Kühler-Reserve",
        solarHeatGainRating: "Hervorragend (Low-E-Isolierglaseinheiten in Hotelqualität)",
        residentTip: "Trotz später Nachmittagssonne erzielen die Wasserspiele und Lichtshows des Burj Khalifa auf dieser Seite die höchsten Mietprämien Dubais."
      },
      walkability: {
        score: 95,
        category: "Fußgänger-Paradies (Alles zu Fuß erreichbar)",
        metroStation: "Burj Khalifa / Dubai Mall Metro Station",
        metroDistanceMinutes: 5,
        metroAccessType: "Direkter klimatisierter Fahrsteig-Tunnel",
        dailyEssentialsOnFoot: "Klimatisierte Fußgängerbrücke zur Dubai Mall; Gourmet-Restaurants, Supermärkte und Spas liegen direkt vor der Haustür."
      }
    },
    fr: {
      viewRadar: {
        riskLevel: "protected",
        status: "Vue Définitivement Garantie à 100% sur les Fontaines",
        assessment: "Position de premier rang au bord du lac Burj, en face du Burj Khalifa. Le lac et les fontaines étant inconstructibles, les résidences frontales bénéficient d'une vue dégagée à perpétuité.",
        protectedOrientations: [
          "Nord-Ouest (Flèche du Burj Khalifa et spectacle des fontaines — 100% protégé)",
          "Ouest (Verdure du Downtown Boulevard)"
        ],
        threatOrientations: [
          "Est (Façade arrière face à la voie rapide Financial Centre Road)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nord-Ouest (Spectacle nocturne des fontaines sur fond de coucher de soleil)",
        harshAspect: "Sud (La façade arrière absorbe la chaleur de midi)",
        coolingEnergyImpact: "Réserve de refroidissement hôtelière standard",
        solarHeatGainRating: "Supérieur (Double vitrage isolant Low-E de qualité commerciale)",
        residentTip: "Bien que l'orientation Nord-Ouest capte le soleil couchant, les reflets des fontaines et les illuminations du Burj Khalifa offrent la plus forte rentabilité locative de Dubaï."
      },
      walkability: {
        score: 95,
        category: "Paradis pour piétons (Tout à pied)",
        metroStation: "Station de métro Burj Khalifa / Dubai Mall",
        metroDistanceMinutes: 5,
        metroAccessType: "Tunnel climatisé direct avec tapis roulant",
        dailyEssentialsOnFoot: "Passerelle climatisée menant au Dubai Mall; gastronomie, supermarchés et bien-être au pied de la résidence."
      }
    },
    it: {
      viewRadar: {
        riskLevel: "protected",
        status: "Vista Garantita al 100% sulle Fontane in Prima Fila",
        assessment: "Posizione di prima fila direttamente sul Burj Lake, di fronte al Burj Khalifa. L'inviolabilità del bacino d'acqua garantisce per sempre l'assoluta integrità della vista panoramica frontale.",
        protectedOrientations: [
          "Nord-Ovest (Vista integrale su Burj Khalifa e spettacolo delle fontane - 100% protetto)",
          "Ovest (Verde del viale di Downtown)"
        ],
        threatOrientations: [
          "Est (Posteriore su Financial Centre Road)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nord-Ovest (Illuminazione serale delle fontane al tramonto)",
        harshAspect: "Sud (Facciata posteriore esposta al calore meridiano)",
        coolingEnergyImpact: "Standard alberghiero centralizzato",
        solarHeatGainRating: "Superiore (Vetri isolanti Low-E ad alte prestazioni)",
        residentTip: "Nonostante il sole del tardo pomeriggio, le fontane e i giochi di luce del Burj Khalifa offrono i canoni di affitto più alti di tutta Dubai."
      },
      walkability: {
        score: 95,
        category: "Paradiso dei pedoni (Tutto a piedi)",
        metroStation: "Stazione Metro Burj Khalifa / Dubai Mall",
        metroDistanceMinutes: 5,
        metroAccessType: "Tunnel diretto climatizzato con tapis roulant",
        dailyEssentialsOnFoot: "Collegato da ponte climatizzato al Dubai Mall; ristoranti stellati, alimentari e centri benessere adiacenti."
      }
    },
    tr: {
      viewRadar: {
        riskLevel: "protected",
        status: "%100 Kalıcı Olarak Garantili Ön Sıra Fıskiye Manzarası",
        assessment: "Burj Khalifa'nın karşısındaki Burj Gölü'nün hemen kıyısında ön sıra konumu. Göl ve dans eden fıskiyeler inşaata kapalı olduğundan, ön cephedeki süitler sonsuza kadar kapanmaz manzaraya sahiptir.",
        protectedOrientations: [
          "Kuzeybatı (Burj Khalifa kulesi ve fıskiye şovunun tamamı - %100 korumalı)",
          "Batı (Downtown Bulvarı yeşillikleri)"
        ],
        threatOrientations: [
          "Doğu (Financial Centre Road otoyoluna bakan arka cephe)"
        ]
      },
      solarExposure: {
        optimalAspect: "Kuzeybatı (Gün batımı eşliğinde akşam fıskiye ışıklandırmaları)",
        harshAspect: "Güney (Arka cephe öğle sıcağını emer)",
        coolingEnergyImpact: "Standart Otel Soğutma Rezervi",
        solarHeatGainRating: "Üstün (Ticari sınıf Low-E yalıtımlı çift cam)",
        residentTip: "Kuzeybatı cephe öğleden sonra ışık alsa da, fıskiye ve Burj Khalifa ışık gösterileri Dubai'nin en yüksek kira getirisini sağlar."
      },
      walkability: {
        score: 95,
        category: "Yaya Cenneti (Tüm ihtiyaçlar yürüme mesafesinde)",
        metroStation: "Burj Khalifa / Dubai Mall Metro İstasyonu",
        metroDistanceMinutes: 5,
        metroAccessType: "Doğrudan Klimalı Yürüyen Bant Tüneli",
        dailyEssentialsOnFoot: "Klimalı köprü ile Dubai Mall'a doğrudan bağlantı; gurme restoranlar, süpermarketler ve spor kulüpleri kapınızın önündedir."
      }
    },
    hi: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% स्थायी रूप से गारंटीकृत फाउंटेन फ्रंटलाइन दृश्य",
        assessment: "बुर्ज खलीफा के सामने बुर्ज झील पर पहली पंक्ति में स्थित। झील और डांसिंग फाउंटेन पर निर्माण नहीं किया जा सकता, इसलिए सामने की ओर मुख वाली सुइट्स को हमेशा के लिए सुरक्षित दृश्य मिलता है।",
        protectedOrientations: [
          "उत्तर-पश्चिम (बुर्ज खलीफा का पूरा दृश्य और फाउंटेन शो - 100% सुरक्षित)",
          "पश्चिम (डाउनटाउन बुलेवार्ड हरियाली)"
        ],
        threatOrientations: [
          "पूर्व (फाइनेंशियल सेंटर रोड की ओर पिछला भाग)"
        ]
      },
      solarExposure: {
        optimalAspect: "उत्तर-पश्चिम (सूर्यास्त के साथ शाम का फाउंटेन शो)",
        harshAspect: "दक्षिण (पिछला हिस्सा दोपहर की गर्मी को सोखता है)",
        coolingEnergyImpact: "मानक होटल चिलर रिजर्व",
        solarHeatGainRating: "उत्कृष्ट (वाणिज्यिक ग्रेड लो-ई इंसुलेटेड ग्लास)",
        residentTip: "यद्यपि उत्तर-पश्चिम में दोपहर की धूप आती है, शाम के फाउंटेन शो और बुर्ज खलीफा लाइट शो दुबई का उच्चतम किराया प्रीमियम दिलाते हैं।"
      },
      walkability: {
        score: 95,
        category: "पैदल चलने वालों का स्वर्ग (सभी सुविधाएं पैदल दूरी पर)",
        metroStation: "बुर्ज खलीफा / दुबई मॉल मेट्रो स्टेशन",
        metroDistanceMinutes: 5,
        metroAccessType: "सीधा वातानुकूलित स्वचालित वॉकवे टनल",
        dailyEssentialsOnFoot: "वातानुकूलित पुल द्वारा दुबई मॉल से जुड़ा; लक्जरी डाइनिंग, सुपरमार्केट और वेलनेस सुविधाएं दरवाजे पर।"
      }
    },
    ur: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% مستقل محفوظ سامنے کا فوارہ ویو",
        assessment: "برج جھیل پر برج خلیفہ کے بالکل سامنے پہلی صف کا مقام۔ چونکہ جھیل اور ناچتے فواروں پر تعمیر ناممکن ہے، اس لیے سامنے والے سوئٹس کا نظارہ ہمیشہ کے لیے محفوظ ہے۔",
        protectedOrientations: [
          "شمال مغرب (برج خلیفہ اور دبئی فوارہ شو کا مکمل نظارہ - 100% محفوظ)",
          "مغرب (ڈاون ٹاون بلیوارڈ کی سرسبزی)"
        ],
        threatOrientations: [
          "مشرق (فنانشل سینٹر روڈ کی طرف پچھلا رخ)"
        ]
      },
      solarExposure: {
        optimalAspect: "شمال مغرب (غروب آفتاب کے ساتھ شام کے فواروں کی روشنیاں)",
        harshAspect: "جنوب (پچھلا فساڈ دوپہر کی تپش جذب کرتا ہے)",
        coolingEnergyImpact: "معیاری ہوٹل چلر سسٹم",
        solarHeatGainRating: "اعلیٰ ترین (کمرشل گریڈ لو ای انسولیٹڈ گلاس یونٹس)",
        residentTip: "شمال مغرب میں شام کی تپش کے باوجود، فواروں کے عکس اور برج خلیفہ لائٹ شوز دبئی کا سب سے زیادہ کرایہ پریمیم فراہم کرتے ہیں۔"
      },
      walkability: {
        score: 95,
        category: "پیدل چلنے والوں کی جنت (تمام سہولیات واکنگ ڈسٹنس پر)",
        metroStation: "برج خلیفہ / دبئی مال میٹرو اسٹیشن",
        metroDistanceMinutes: 5,
        metroAccessType: "براہ راست ایئر کنڈیشنڈ متحرک واک وے ٹنل",
        dailyEssentialsOnFoot: "ایئر کنڈیشنڈ پل کے ذریعے دبئی مال سے براہ راست منسلک؛ گروسری، کھانے پینے کے مراکز اور شاپنگ کے تمام مواقع بالکل سامنے۔"
      }
    }
  },
  "one-zaabeel": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Protected Zabeel Park & Royal Palace Vista",
        assessment: "Overlooking Zabeel Park, the royal palace grounds and the DIFC skyline. Strict royal sanctuary building height restrictions ensure that southern and eastern views will never be blocked by high-rises.",
        protectedOrientations: [
          "South / South-East (Zabeel Park greenery & Dubai Frame - 100% Unblockable)",
          "West (DIFC and Downtown skyline silhouette)"
        ],
        threatOrientations: [
          "North (Trade Centre roundabout commercial redevelopment)"
        ]
      },
      solarExposure: {
        optimalAspect: "South-East (Morning sunlight over Zabeel Park)",
        harshAspect: "West (Intense skyline sunset through The Link cantilever)",
        coolingEnergyImpact: "Low (-22% with automated dynamic facade louvers)",
        solarHeatGainRating: "Superior (Triple-glazed high acoustic and solar barrier)",
        residentTip: "The 230-meter suspended sky concourse 'The Link' creates a massive thermal barrier; cantilever suites maintain exceptionally low ambient noise and cool indoor temperatures."
      },
      walkability: {
        score: 89,
        category: "Very Walkable",
        metroStation: "Max Metro Station (Red Line)",
        metroDistanceMinutes: 4,
        metroAccessType: "Direct Covered Walkway",
        dailyEssentialsOnFoot: "Direct access to Zabeel Park jogging tracks, Michelin-starred culinary pavilion inside The Link, and minutes from World Trade Centre."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Защищенный вид на парк Забиль и королевские резиденции",
        assessment: "Панорама на парк Забиль, дворцовые территории и скайлайн DIFC. Действующий охранный статус королевских территорий гарантирует, что южные и восточные ракурсы никогда не будут застроены небоскребами.",
        protectedOrientations: [
          "Юг / Юго-Восток (Парк Забиль и Dubai Frame — 100% пожизненная защита)",
          "Запад (Скайлайн DIFC и башни Даунтауна)"
        ],
        threatOrientations: [
          "Север (Коммерческая реновация транспортного узла Trade Centre)"
        ]
      },
      solarExposure: {
        optimalAspect: "Юго-Восток (Мягкое утреннее солнце над парком Забиль)",
        harshAspect: "Запад (Интенсивный закат через консоль моста The Link)",
        coolingEnergyImpact: "Низкое (-22% благодаря динамическим фасадным ламелям)",
        solarHeatGainRating: "Превосходный (Тройной энергосберегающий акустический стеклопакет)",
        residentTip: "230-метровая подвесная консоль 'The Link' служит гигантским термобарьером: в жилых резиденциях сохраняется прохлада и абсолютная тишина."
      },
      walkability: {
        score: 89,
        category: "Высокая пешеходная доступность",
        metroStation: "Станция метро Max (Красная ветка)",
        metroDistanceMinutes: 4,
        metroAccessType: "Прямой крытый пешеходный переход",
        dailyEssentialsOnFoot: "Прямой выход к беговым дорожкам парка Забиль, мишленовским ресторанам внутри The Link и Всемирному торговому центру."
      }
    },
    ar: {
      viewRadar: {
        riskLevel: "protected",
        status: "إطلالة محمية على حديقة زعبيل والقصور الملكية",
        assessment: "إطلالة على حديقة زعبيل ومحيط القصور الملكية وأفق مركز دبي المالي العالمي. القيود الصارمة المفروضة على الارتفاعات تضمن بقاء الإطلالات الجنوبية والشرقية مفتوحة إلى الأبد.",
        protectedOrientations: [
          "الجنوب / الجنوب الشرقي (حديقة زعبيل وبرواز دبي - غير قابلة للحجب 100%)",
          "الغرب (أفق مركز دبي المالي وداون تاون)"
        ],
        threatOrientations: [
          "الشمال (إعادة تطوير المنطقة التجارية قرب المركز التجاري)"
        ]
      },
      solarExposure: {
        optimalAspect: "الجنوب الشرقي (شمس صباحية مشرقة فوق حديقة زعبيل)",
        harshAspect: "الغرب (غروب الشمس القوي عبر جسر ذا لينك المعلق)",
        coolingEnergyImpact: "منخفض (-22% مع كاسرات الشمس الديناميكية الذكية)",
        solarHeatGainRating: "فائق (زجاج ثلاثي عازل للصوت والحرارة)",
        residentTip: "يعمل بهو ذا لينك المعلق بطول 230 متراً كحاجز حراري ضخم، مما يحافظ على هدوء استثنائي وبرودة داخلية ممتازة للأجنحة."
      },
      walkability: {
        score: 89,
        category: "مناسب جداً للمشي اليومي",
        metroStation: "محطة مترو ماكس (الخط الأحمر)",
        metroDistanceMinutes: 4,
        metroAccessType: "ممر مشاة مغطى ومباشر",
        dailyEssentialsOnFoot: "وصول مباشر لمضامير الجري في حديقة زعبيل، ومطاعم ميشلان داخل ذا لينك، وعلى بعد دقائق من مركز التجارة العالمي."
      }
    },
    zh: {
      viewRadar: {
        riskLevel: "protected",
        status: "受保护的扎比尔皇家绿地与迪拜相框天际全景",
        assessment: "俯瞰扎比尔公园大片绿洲森林、皇家宫邸与DIFC金融区天际线。严格的皇家保护区限高法令，彻底杜绝了南部与东部视野遭遇任何高层阻隔的可能性。",
        protectedOrientations: [
          "南向/东南向（扎比尔公园广袤林海与迪拜相框 - 100%永久不可遮挡）",
          "西侧朝向（DIFC与市中心摩天剪影）"
        ],
        threatOrientations: [
          "北向（世界贸易中心环岛片区商务再开发项目）"
        ]
      },
      solarExposure: {
        optimalAspect: "东南向（晨曦拂过扎比尔公园，温和清润）",
        harshAspect: "西侧向（透过悬挑空中走廊The Link的夕照热浪）",
        coolingEnergyImpact: "极低（智能动态遮阳百叶降低空调负荷22%）",
        solarHeatGainRating: "极佳（三层中空高性能声学与沙漠强紫外线阻隔屏障）",
        residentTip: "长达230米的重磅悬挑天桥“The Link”构筑了巨大的结构隔热体，使得悬臂套房享有极致的室内静谧度与恒温凉爽体感。"
      },
      walkability: {
        score: 89,
        category: "高度适宜步行",
        metroStation: "Max地铁站（红线）",
        metroDistanceMinutes: 4,
        metroAccessType: "直通式全天候有顶遮阳廊桥",
        dailyEssentialsOnFoot: "直通扎比尔公园慢跑林荫道、The Link内米其林奢华饕餮美食长廊，数分钟即抵世贸中心展览馆。"
      }
    },
    de: {
      viewRadar: {
        riskLevel: "protected",
        status: "Geschützter Zabeel Park & Palastblick",
        assessment: "Blick auf den Zabeel Park, königliche Ländereien und die DIFC-Skyline. Strenge Bauhöhenbeschränkungen für das Schutzgebiet garantieren, dass südliche und östliche Blickachsen unverbaubar bleiben.",
        protectedOrientations: [
          "Süd / Südost (Zabeel Park & Dubai Frame – 100% unverbaubar)",
          "West (DIFC- und Downtown-Skyline)"
        ],
        threatOrientations: [
          "Nord (Gewerbliche Neuentwicklung am Trade Centre)"
        ]
      },
      solarExposure: {
        optimalAspect: "Südost (Morgensonne über dem Zabeel Park)",
        harshAspect: "West (Intensiver Sonnenuntergang durch The Link)",
        coolingEnergyImpact: "Niedrig (-22% dank dynamischer Fassadenlamellen)",
        solarHeatGainRating: "Hervorragend (Dreifach verglaster Akustik- und Sonnenschutz)",
        residentTip: "Die 230 Meter lange schwebende Himmelsbrücke 'The Link' dient als thermische Barriere; Suiten bieten minimale Geräuschentwicklung und Kühle."
      },
      walkability: {
        score: 89,
        category: "Sehr fußgängerfreundlich",
        metroStation: "Max Metro Station (Rote Linie)",
        metroDistanceMinutes: 4,
        metroAccessType: "Direkter überdachter Fußweg",
        dailyEssentialsOnFoot: "Direkter Zugang zu Laufstrecken im Zabeel Park, Michelin-Restaurants in The Link und Nähe zum World Trade Centre."
      }
    },
    fr: {
      viewRadar: {
        riskLevel: "protected",
        status: "Vue Protégée sur le Parc Zabeel & les Palais",
        assessment: "Vue imprenable sur le parc Zabeel, les domaines royaux et la skyline du DIFC. La zone protégée garantit qu'aucune tour ne viendra obstruer les perspectives Sud et Est.",
        protectedOrientations: [
          "Sud / Sud-Est (Parc Zabeel & Dubai Frame — 100% inconstructible)",
          "Ouest (Silhouette du DIFC et de Downtown)"
        ],
        threatOrientations: [
          "Nord (Réaménagement commercial du rond-point du Trade Centre)"
        ]
      },
      solarExposure: {
        optimalAspect: "Sud-Est (Douce lumière matinale sur le parc Zabeel)",
        harshAspect: "Ouest (Coucher de soleil intense à travers The Link)",
        coolingEnergyImpact: "Faible (-22% grâce aux brise-soleil automatisés)",
        solarHeatGainRating: "Supérieur (Triple vitrage acoustique et isolant thermique)",
        residentTip: "La passerelle suspendue 'The Link' de 230 m fait office de bouclier thermique; les résidences restent calmes et fraîches."
      },
      walkability: {
        score: 89,
        category: "Très facile à pied",
        metroStation: "Station de métro Max (Ligne Rouge)",
        metroDistanceMinutes: 4,
        metroAccessType: "Passerelle piétonne couverte directe",
        dailyEssentialsOnFoot: "Accès direct aux pistes du parc Zabeel, restaurants étoilés à l'intérieur de The Link et World Trade Centre."
      }
    },
    it: {
      viewRadar: {
        riskLevel: "protected",
        status: "Vista Protetta Parco Zabeel e Palazzi Reali",
        assessment: "Affaccio panoramico sul Parco Zabeel, residenze reali e skyline del DIFC. Le rigide tutele urbanistiche impediscono costruzioni alte verso sud ed est.",
        protectedOrientations: [
          "Sud / Sud-Est (Verde del Parco Zabeel e Dubai Frame - 100% protetto)",
          "Ovest (Profilo di Downtown e DIFC)"
        ],
        threatOrientations: [
          "Nord (Riqualificazione commerciale nei pressi del Trade Centre)"
        ]
      },
      solarExposure: {
        optimalAspect: "Sud-Est (Luce del mattino su Parco Zabeel)",
        harshAspect: "Ovest (Forte tramonto attraverso la struttura di The Link)",
        coolingEnergyImpact: "Basso (-22% con lamelle frangisole dinamiche)",
        solarHeatGainRating: "Superiore (Triplo vetro acustico e solare)",
        residentTip: "Il ponte sospeso 'The Link' da 230 metri crea un'efficace barriera termica e acustica per le residenze."
      },
      walkability: {
        score: 89,
        category: "Molto accessibile a piedi",
        metroStation: "Stazione Metro Max (Linea Rossa)",
        metroDistanceMinutes: 4,
        metroAccessType: "Percorso pedonale coperto diretto",
        dailyEssentialsOnFoot: "Accesso ai percorsi running di Zabeel Park, ristoranti stellati nel The Link e vicino al Trade Centre."
      }
    },
    tr: {
      viewRadar: {
        riskLevel: "protected",
        status: "Korumalı Zabeel Parkı ve Kraliyet Sarayı Manzarası",
        assessment: "Zabeel Parkı, kraliyet arazileri ve DIFC siluetine bakan geniş manzara. Bölgedeki kat kısıtlamaları güney ve doğu manzaralarının asla kapanmamasını sağlar.",
        protectedOrientations: [
          "Güney / Güneydoğu (Zabeel Parkı ve Dubai Frame - %100 kapanmaz)",
          "Batı (DIFC ve Downtown silueti)"
        ],
        threatOrientations: [
          "Kuzey (Trade Centre kavşağı ticari yenileme alanı)"
        ]
      },
      solarExposure: {
        optimalAspect: "Güneydoğu (Zabeel Parkı üzerinde sabah güneşi)",
        harshAspect: "Batı (The Link konsolu üzerinden güçlü gün batımı)",
        coolingEnergyImpact: "Düşük (Otomatik panjur sistemi ile -%22 soğutma)",
        solarHeatGainRating: "Üstün (Üç camlı yüksek akustik ve güneş bariyeri)",
        residentTip: "230 metrelik 'The Link' köprüsü devasa bir termal kalkan oluşturur; süitlerde serin ve sessiz bir ortam sağlar."
      },
      walkability: {
        score: 89,
        category: "Yüksek Yürüme Kolaylığı",
        metroStation: "Max Metro İstasyonu (Kırmızı Hat)",
        metroDistanceMinutes: 4,
        metroAccessType: "Doğrudan Kapalı Yaya Yolu",
        dailyEssentialsOnFoot: "Zabeel Parkı koşu parkurlarına doğrudan çıkış, The Link içindeki Michelin restoranları ve World Trade Centre yakınlığı."
      }
    },
    hi: {
      viewRadar: {
        riskLevel: "protected",
        status: "संरक्षित ज़ाबील पार्क और रॉयल पैलेस दृश्य",
        assessment: "ज़ाबील पार्क, शाही महल के मैदान और डीआईएफसी स्काईलाइन का विहंगम दृश्य। कड़े निर्माण प्रतिबंध सुनिश्चित करते हैं कि दक्षिणी और पूर्वी दृश्य कभी अवरुद्ध नहीं होंगे।",
        protectedOrientations: [
          "दक्षिण / दक्षिण-पूर्व (ज़ाबील पार्क और दुबई फ्रेम - 100% सुरक्षित)",
          "पश्चिम (डीआईएफसी और डाउनटाउन क्षितिज)"
        ],
        threatOrientations: [
          "उत्तर (ट्रेड सेंटर राउंडअबाउट वाणिज्यिक पुनर्विकास)"
        ]
      },
      solarExposure: {
        optimalAspect: "दक्षिण-पूर्व (ज़ाबील पार्क पर सुबह की धूप)",
        harshAspect: "पश्चिम (द लिंक कैंटिलीवर के माध्यम से सूर्यास्त की गर्मी)",
        coolingEnergyImpact: "कम (स्वचालित डायनामिक लाउवर के साथ -22%)",
        solarHeatGainRating: "उत्कृष्ट (ट्रिपल-ग्लेज़्ड उच्च ध्वनिक और सौर बाधा)",
        residentTip: "230 मीटर लंबा हवा में झूलता 'द लिंक' एक बड़ा थर्मल अवरोध बनाता है; आवास अत्यधिक शांत और ठंडे रहते हैं।"
      },
      walkability: {
        score: 89,
        category: "अत्यधिक सुगम पैदल क्षेत्र",
        metroStation: "मैक्स मेट्रो स्टेशन (रेड लाइन)",
        metroDistanceMinutes: 4,
        metroAccessType: "सीधा कवर्ड पैदल मार्ग",
        dailyEssentialsOnFoot: "ज़ाबील पार्क जॉगिंग ट्रैक, द लिंक के भीतर मिशेलिन रेस्तरां और वर्ल्ड ट्रेड सेंटर तक सीधी पहुंच।"
      }
    },
    ur: {
      viewRadar: {
        riskLevel: "protected",
        status: "محفوظ زعبیل پارک اور رائل پیلس نظارہ",
        assessment: "زعبیل پارک، شاہی محلات اور ڈی آئی ایف سی کے دلکش مناظر۔ شاہی تحفظاتی قوانین کی بدولت جنوبی اور مشرقی مناظر کے آگے کسی نئی بلند عمارت کی تعمیر ناممکن ہے۔",
        protectedOrientations: [
          "جنوب / جنوب مشرق (زعبیل پارک اور دبئی فریم - 100% محفوظ)",
          "مغرب (مرکز مالیات اور ڈاون ٹاون کا اسکائی لائن)"
        ],
        threatOrientations: [
          "شمال (ٹریڈ سینٹر چوک پر ممکنہ کمرشل پروجیکٹ)"
        ]
      },
      solarExposure: {
        optimalAspect: "جنوب مشرق (زعبیل پارک پر صبح کی خوشگوار دھوپ)",
        harshAspect: "مغرب (دی لنک کینٹی لیور سے چھنتی ہوئی تپش)",
        coolingEnergyImpact: "کم (خودکار ڈائنامک فساڈ کے ساتھ 22 فیصد کم لوڈ)",
        solarHeatGainRating: "اعلیٰ ترین (ٹرپل گلیزڈ ایکوسٹک و سولر بیرئیر)",
        residentTip: "230 میٹر طویل معلق برج 'دی لنک' ایک زبردست تھرمل شیلڈ فراہم کرتا ہے جس سے اندر کا درجہ حرارت اور سکون برقرار رہتا ہے۔"
      },
      walkability: {
        score: 89,
        category: "انتہائی پیدل رسائی کا حامل",
        metroStation: "میکس میٹرو اسٹیشن (ریڈ لائن)",
        metroDistanceMinutes: 4,
        metroAccessType: "براہ راست کورڈ پیدل پاتھ وے",
        dailyEssentialsOnFoot: "زعبیل پارک کے واکنگ ٹریکس، دی لنک میں مشیلن اسٹار ریسٹورنٹس اور ورلڈ ٹریڈ سینٹر تک چند منٹوں میں رسائی۔"
      }
    }
  },
  "atlantis-the-royal": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% Unobstructable Open Sea & Palm Horizon",
        assessment: "Located on the outer Crescent of Palm Jumeirah with zero offshore land in front. The northern horizon faces the limitless Arabian Gulf; the southern aspect overlooks the entire Palm archipelago. Obstruction is geographically impossible.",
        protectedOrientations: [
          "North (Limitless open Arabian Gulf - 100% Permanently Guaranteed)",
          "South (Full Palm Jumeirah frond panorama & Dubai Marina skyline)"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "North (Continuous ocean breezes and soft, glare-free light)",
        harshAspect: "South (Strong midday sun on Palm-facing sky pool terraces)",
        coolingEnergyImpact: "Standard Luxury Resort District System",
        solarHeatGainRating: "Superior (Marine-grade acoustic triple glazing with UV filtering)",
        residentTip: "North-facing ocean suites experience perpetual calm and cool maritime conditions; South-facing penthouses feature private infinity sky pools warmed naturally by day-long sun."
      },
      walkability: {
        score: 52,
        category: "Somewhat Walkable",
        metroStation: "Atlantis Aquaventure Monorail Station (connects to Tram/Metro)",
        metroDistanceMinutes: 3,
        metroAccessType: "Direct Covered Walkway",
        dailyEssentialsOnFoot: "World-class private beach, 17 celebrity-chef restaurants, private spa and luxury boutiques inside the resort complex; car/valet recommended for mainland commutes."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% неперекрываемый открытый морской горизонт",
        assessment: "Расположение на внешнем полумесяце (Crescent) острова Пальма Джумейра без суши впереди. Северный горизонт выходит в бескрайний Персидский залив, южный — на ветви Пальмы и Марину. Перекрытие физически невозможно.",
        protectedOrientations: [
          "Север (Бескрайний открытый Персидский залив — 100% пожизненная гарантия)",
          "Юг (Панорама ветвей Пальмы Джумейра и скайлайна Дубай Марина)"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "Север (Постоянный морской бриз, мягкий свет без бликов)",
        harshAspect: "Юг (Интенсивное солнце на террасах скай-бассейнов)",
        coolingEnergyImpact: "Стандартное курортное централизованное охлаждение",
        solarHeatGainRating: "Превосходный (Тройной морской акустический стеклопакет с UV-фильтрами)",
        residentTip: "Северные океанские сьюты дарят вечную прохладу и умиротворение; на южных террасах пентхаусов бассейны инфинити естественно прогреваются солнцем целый день."
      },
      walkability: {
        score: 52,
        category: "Частичная пешеходность (рекомендуется авто)",
        metroStation: "Станция монорельса Atlantis Aquaventure (пересадка на трамвай/метро)",
        metroDistanceMinutes: 3,
        metroAccessType: "Прямой крытый пешеходный переход",
        dailyEssentialsOnFoot: "Приватный пляж, 17 ресторанов от мировых шеф-поваров, премиум спа и бутики прямо на территории курорта; для поездок в город рекомендуется авто."
      }
    },
    ar: {
      viewRadar: {
        riskLevel: "protected",
        status: "أفق بحري مفتوح 100% غير قابل للحجب نهائياً",
        assessment: "يقع الفندق على الهلال الخارجي لنخلة جميرا دون وجود أي يابسة أمامه في البحر. الأفق الشمالي يواجه مياه الخليج العربي المفتوحة، بينما تطل الواجهة الجنوبية على النخلة بالكامل ومارينا دبي.",
        protectedOrientations: [
          "الشمال (مياه الخليج العربي المفتوحة - مضمونة 100% إلى الأبد)",
          "الجنوب (بانوراما سعفات نخلة جميرا وأفق دبي مارينا)"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "الشمال (نسيم بحري عليل وضوء هادئ دون وهج)",
        harshAspect: "الجنوب (حرارة شمس الظهيرة على مسابح الشرفات)",
        coolingEnergyImpact: "نظام تبريد منتجعات فاخرة",
        solarHeatGainRating: "فائق (زجاج ثلاثي بحري عازل للصوت مع ترشيح للأشعة فوق البنفسجية)",
        residentTip: "الأجنحة الشمالية المطلة على المحيط توفر أجواء هادئة وباردة باستمرار؛ بينما تستفيد أحواض السباحة الخاصة في البنتهاوس الجنوبي من دفء الشمس الطبيعي طوال اليوم."
      },
      walkability: {
        score: 52,
        category: "محدود المشي (يُفضل استخدام سيارة)",
        metroStation: "محطة مونوريل أتلانتس أكوافنتشر (تتصل بالترام والمترو)",
        metroDistanceMinutes: 3,
        metroAccessType: "ممر مشاة مغطى ومباشر",
        dailyEssentialsOnFoot: "شاطئ خاص فائق الفخامة، 17 مطعماً يديرها مشاهير الطهاة، ومتاجر راقية داخل المنتجع؛ يُنصح بسيارة خاصة للتنقل نحو مركز المدينة."
      }
    },
    zh: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% 绝对不可遮挡的一线开阔外海与棕榈岛地平线",
        assessment: "雄踞朱美拉棕榈岛最外圈新月湾外沿，正前方面向万顷碧波，绝无任何陆地或人工岛阻挡。北面直通无垠阿拉伯湾，南面尽揽整个棕榈岛树冠群与玛丽娜天际线，遮挡在地理上完全不可能。",
        protectedOrientations: [
          "北向（浩瀚开阔的阿拉伯湾外海 - 100%永久法定保障）",
          "南向（俯瞰棕榈岛全景枝叶群与迪拜游艇港摩天群轮廓）"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "北向（全天候舒适海风拂面，采光柔和纯粹无光污染眩光）",
        harshAspect: "南向（朝向棕榈岛的悬空私人泳池露台正午受日照较充沛）",
        coolingEnergyImpact: "超奢度假区最高规格集中冷力储备系统",
        solarHeatGainRating: "极佳（海事级三层中空超静音防盐雾UV过滤特种玻璃）",
        residentTip: "北向面海套房拥有极致静谧恒凉的海洋微气候；南向顶层复式配设的私属无边际天际泳池则借助全天日光实现天然恒温水体加热。"
      },
      walkability: {
        score: 52,
        category: "部分适宜步行（建议私家车或打车）",
        metroStation: "Atlantis Aquaventure单轨电车站（直连电车与红线地铁）",
        metroDistanceMinutes: 3,
        metroAccessType: "直通式全天候有顶遮阳廊桥",
        dailyEssentialsOnFoot: "奢华私人沙滩、17间由全球米其林名厨主理的殿堂餐厅、水疗奢宠中心与高端奢侈品买手店均位于度假城内；往来内陆建议专车接送。"
      }
    },
    de: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% unverbaubarer Blick auf offenes Meer & Palm Jumeirah",
        assessment: "Auf der äußeren Mondsichel der Palm Jumeirah ohne jegliches Land vor der Küste gelegen. Der Nordhorizont blickt auf den endlosen Arabischen Golf, die Südseite überblickt das gesamte Archipel.",
        protectedOrientations: [
          "Nord (Endloser offener Arabischer Golf – 100% geschützt)",
          "Süd (Panorama der Palmenwedel & Marina-Skyline)"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "Nord (Stetige Meeresbrise, weiches blendfreies Licht)",
        harshAspect: "Süd (Starke Mittagssonne auf den Poolterrassen)",
        coolingEnergyImpact: "Standard-Luxusresort-Distriktsystem",
        solarHeatGainRating: "Hervorragend (Dreifach verglastes Marine-Akustikglas mit UV-Filter)",
        residentTip: "Nordseensuiten bieten ruhige maritime Kühle; Südpenthouses verfügen über private Infinity-Sky-Pools, die durch die Sonne angenehm temperiert werden."
      },
      walkability: {
        score: 52,
        category: "Eingeschränkt fußgängerfreundlich (PKW empfohlen)",
        metroStation: "Atlantis Aquaventure Monorail Station (Anbindung an Tram/Metro)",
        metroDistanceMinutes: 3,
        metroAccessType: "Direkter überdachter Fußweg",
        dailyEssentialsOnFoot: "Erstklassiger Privatstrand, 17 Spitzenrestaurants, Spa und Boutiquen im Resortkomplex; Limousinenservice für das Festland empfohlen."
      }
    },
    fr: {
      viewRadar: {
        riskLevel: "protected",
        status: "Horizon 100% Ouvert et Inconstructible sur la Mer et la Palme",
        assessment: "Situé sur le croissant extérieur de Palm Jumeirah sans aucune terre au large. L'horizon Nord fait face au golfe Persique, le côté Sud embrasse l'ensemble de l'archipel. Toute obstruction est impossible.",
        protectedOrientations: [
          "Nord (Pleine mer du golfe Persique — 100% garanti à perpétuité)",
          "Sud (Panorama complet des frondes de Palm Jumeirah et skyline)"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "Nord (Brise marine constante et lumière douce sans éblouissement)",
        harshAspect: "Sud (Soleil zénithal sur les terrasses et piscines privées)",
        coolingEnergyImpact: "Système de refroidissement de grand complexe de luxe",
        solarHeatGainRating: "Supérieur (Triple vitrage acoustique marin avec filtres UV)",
        residentTip: "Les suites océan côté Nord profitent d'une fraîcheur marine permanente; les penthouses Sud bénéficient de piscines à débordement naturellement chauffées par le soleil."
      },
      walkability: {
        score: 52,
        category: "Partiellement marchable (véhicule conseillé)",
        metroStation: "Station de monorail Atlantis Aquaventure (liaison Tram/Métro)",
        metroDistanceMinutes: 3,
        metroAccessType: "Passerelle piétonne couverte directe",
        dailyEssentialsOnFoot: "Plage privée d'exception, 17 restaurants de chefs étoilés, spa et boutiques au sein du complexe; chauffeur ou véhicule conseillé pour rejoindre le continent."
      }
    },
    it: {
      viewRadar: {
        riskLevel: "protected",
        status: "Orizzonte Aperto 100% Inostruibile su Mare e Palma",
        assessment: "Sulla mezzaluna esterna di Palm Jumeirah senza terraferma antistante. A nord il Golfo Arabico sconfinato, a sud l'intero arcipelago della Palma e la Marina. Ostruzione fisicamente impossibile.",
        protectedOrientations: [
          "Nord (Golfo Arabico aperto - 100% permanentemente garantito)",
          "Sud (Panorama sulle fronde di Palm Jumeirah e skyline di Marina)"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "Nord (Brezza marina continua e luce soffusa)",
        harshAspect: "Sud (Sole a picco sulle terrazze e sky pool rivolte alla Palma)",
        coolingEnergyImpact: "Rete di raffreddamento centralizzata da resort di lusso",
        solarHeatGainRating: "Superiore (Triplo vetro acustico marino con protezione UV)",
        residentTip: "Le suite a nord offrono fresco e quiete costante; gli attici a sud hanno piscine a sfioro riscaldate naturalmente dal sole tutto il giorno."
      },
      walkability: {
        score: 52,
        category: "Parzialmente pedonabile (auto consigliata)",
        metroStation: "Stazione Monorotaia Atlantis Aquaventure (collega a Tram/Metro)",
        metroDistanceMinutes: 3,
        metroAccessType: "Percorso pedonale coperto diretto",
        dailyEssentialsOnFoot: "Spiaggia privata esclusiva, 17 ristoranti gourmet, spa e negozi di lusso all'interno del resort; auto con autista consigliata per la terraferma."
      }
    },
    tr: {
      viewRadar: {
        riskLevel: "protected",
        status: "%100 Kapanmaz Açık Deniz ve Palm Ufku",
        assessment: "Palm Jumeirah'ın dış hilalinde, önünde açık denizden başka hiçbir kara parçası bulunmayan konum. Kuzey sonsuz Basra Körfezi'ne, güney ise tüm Palm adasına ve Marina siluetine bakar.",
        protectedOrientations: [
          "Kuzey (Sonsuz açık Basra Körfezi - %100 kalıcı garantili)",
          "Güney (Palm Jumeirah yaprakları ve Dubai Marina silueti)"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "Kuzey (Sürekli deniz meltemi ve parlamayan yumuşak ışık)",
        harshAspect: "Güney (Palm'a bakan havuzlu teraslarda dik öğle güneşi)",
        coolingEnergyImpact: "Standart Lüks Resort Bölgesel Sistemi",
        solarHeatGainRating: "Üstün (UV filtreli denizcilik sınıfı akustik üçlü cam)",
        residentTip: "Kuzey okyanus süitleri serin ve sakin bir ortam sunar; Güney çatı katlarındaki sonsuzluk havuzları gün boyu güneşle doğal olarak ısınır."
      },
      walkability: {
        score: 52,
        category: "Kısmen Yürünebilir (Araç önerilir)",
        metroStation: "Atlantis Aquaventure Monoray İstasyonu (Tramvay/Metro bağlantılı)",
        metroDistanceMinutes: 3,
        metroAccessType: "Doğrudan Kapalı Yaya Yolu",
        dailyEssentialsOnFoot: "Özel plaj, 17 ünlü şef restoranı, lüks spa ve butikler tesis içindedir; şehir merkezi için araç önerilir."
      }
    },
    hi: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% अबाधित खुला समुद्र और पाम क्षितिज",
        assessment: "पाम जुमेराह के बाहरी क्रिसेंट पर स्थित जहां सामने कोई भूमि नहीं है। उत्तरी क्षितिज अंतहीन अरब खाड़ी का सामना करता है; दक्षिणी पहलू पूरे पाम द्वीपसमूह को देखता है।",
        protectedOrientations: [
          "उत्तर (असीम खुला अरब की खाड़ी - 100% स्थायी रूप से गारंटीकृत)",
          "दक्षिण (पूर्ण पाम जुमेराह पैनोरमा और दुबई मरीना स्काईलाइन)"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "उत्तर (निरंतर समुद्री हवा और कोमल, चकाचौंध रहित प्रकाश)",
        harshAspect: "दक्षिण (पाम-मुखी स्काई पूल छतों पर दोपहर की तेज धूप)",
        coolingEnergyImpact: "मानक लक्जरी रिज़ॉर्ट जिला प्रणाली",
        solarHeatGainRating: "उत्कृष्ट (यूवी फ़िल्टरिंग के साथ समुद्री ग्रेड ध्वनिक ट्रिपल ग्लेज़िंग)",
        residentTip: "उत्तर मुखी सुइट्स निरंतर शांति और शांत समुद्री परिस्थितियों का अनुभव करते हैं; दक्षिण मुखी पेंटहाउस में निजी स्काई पूल दिन भर की धूप से प्राकृतिक रूप से गर्म होते हैं।"
      },
      walkability: {
        score: 52,
        category: "आंशिक रूप से पैदल सुगम (कार अनुशंसित)",
        metroStation: "अटलांटिस एक्वावेंचर मोनोरेल स्टेशन (ट्राम/मेट्रो से जोड़ता है)",
        metroDistanceMinutes: 3,
        metroAccessType: "सीधा कवर्ड पैदल मार्ग",
        dailyEssentialsOnFoot: "विश्व स्तरीय निजी समुद्र तट, 17 सेलिब्रिटी-शेफ रेस्तरां, स्पा और बुटीक रिज़ॉर्ट के अंदर उपलब्ध हैं।"
      }
    },
    ur: {
      viewRadar: {
        riskLevel: "protected",
        status: "100% بلارکاوٹ کھلا سمندر اور پام افق",
        assessment: "پام جمیرہ کے بیرونی کریسنٹ پر واقع، جس کے سامنے سمندر میں کوئی رکاوٹ نہیں۔ شمالی رخ پر لامتناہی خلیج عرب اور جنوبی رخ پر پام جمیرہ اور مرینا کی پوری اسکائی لائن کا سحر انگیز نظارہ ہے۔",
        protectedOrientations: [
          "شمال (کھلا لامحدود سمندر - 100% مستقل محفوظ)",
          "جنوب (پام جمیرہ کے پتے اور دبئی مرینا کا دلکش منظر)"
        ],
        threatOrientations: []
      },
      solarExposure: {
        optimalAspect: "شمال (مستقل سمندری ہوائیں اور بغیر چمک کے نرم روشنی)",
        harshAspect: "جنوب (پام کی طرف کھلے پول ٹیرسز پر دوپہر کی تیز دھوپ)",
        coolingEnergyImpact: "لگژری ریزورٹ کا خصوصی سینٹرل کولنگ سسٹم",
        solarHeatGainRating: "اعلیٰ ترین (یووی فلٹرز کے ساتھ میرین گریڈ ٹرپل گلیزنگ)",
        residentTip: "شمالی رخ والے اپارٹمنٹس میں خوشگوار سمندری ٹھنڈک رہتی ہے، جبکہ جنوبی پینٹ ہاؤسز کے انفینٹی پولز دھوپ سے قدرتی طور پر گرم رہتے ہیں۔"
      },
      walkability: {
        score: 52,
        category: "کچھ حد تک پیدل رسائی (گاڑی تجویز کی جاتی ہے)",
        metroStation: "اٹلانٹس ایکوا وینچر مونو ریل اسٹیشن (ٹرام اور میٹرو سے منسلک)",
        metroDistanceMinutes: 3,
        metroAccessType: "براہ راست کورڈ پیدل پاتھ وے",
        dailyEssentialsOnFoot: "پرائیویٹ بیچ، 17 عالمی شہرت یافتہ شیف ریسٹورنٹس، سپا اور بوتیک اندر ہی موجود ہیں؛ شہر جانے کے لیے کار تجویز کی جاتی ہے۔"
      }
    }
  },
  "burj-azizi": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Permanent Protected 360° Horizon Dominance",
        assessment: "Standing at an extraordinary 725 meters directly on Sheikh Zayed Road, Burj Azizi completely clears all surrounding high-rises. Lower tiers overlook the World Trade Centre and DIFC skyline, while levels 50+ command permanent, unblockable 360-degree panoramic vistas extending across Downtown Dubai, Burj Khalifa, the Arabian Gulf, and the wider desert horizon.",
        protectedOrientations: [
          "North-West (Arabian Gulf coastline & sunset horizon - 100% Unobstructable)",
          "South / South-East (Burj Khalifa & Downtown skyline panorama)",
          "North-East (Historic Dubai Creek, Deira, & Port Rashid harbor)"
        ],
        threatOrientations: [
          "South-West (Lower floors below level 25 face adjacent Sheikh Zayed Road commercial corridor towers)"
        ]
      },
      solarExposure: {
        optimalAspect: "North-West (Sea breezes, soft diffused light, spectacular sunset)",
        harshAspect: "South-West (Intense high-altitude afternoon heat gain 14:00–18:30)",
        coolingEnergyImpact: "Moderate (+12% on SW tiers, optimized via Empower District Cooling)",
        solarHeatGainRating: "Superior (Acoustic triple-glazed Low-E with solar control, SHGC 0.20)",
        residentTip: "Residences facing North-West enjoy continuous maritime natural daylight without glare; South-facing suites benefit from motorized automated thermal blinds during midday."
      },
      walkability: {
        score: 94,
        category: "Walker's Paradise",
        metroStation: "World Trade Centre Metro Station (Red Line)",
        metroDistanceMinutes: 2,
        metroAccessType: "Direct Covered Walkway",
        dailyEssentialsOnFoot: "Direct footbridge connectivity to World Trade Centre, DIFC Gate Avenue fine dining, luxury supermarkets, pharmacies, and 24/7 financial district amenities."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Пожизненно защищенный панорамный обзор 360°",
        assessment: "При колоссальной высоте 725 метров на первой линии Sheikh Zayed Road Бурдж Азизи возвышается над всеми окружающими зданиями района. Нижние этажи ориентированы на Всемирный торговый центр и скайлайн DIFC, а с 50 этажа открывается абсолютная 360-градусная панорама на Персидский залив, Бурдж-Халифу, Даунтаун и бескрайний горизонт.",
        protectedOrientations: [
          "Северо-Запад (Побережье Персидского залива и морской закат — 100% защита)",
          "Юг / Юго-Восток (Панорама Даунтауна и Бурдж-Халифы)",
          "Северо-Восток (Исторический Дубайский залив Крик и гавань Порт-Рашид)"
        ],
        threatOrientations: [
          "Юго-Запад (Ниже 25 этажа — соседние офисные башни коридора шоссе Шейха Заеда)"
        ]
      },
      solarExposure: {
        optimalAspect: "Северо-Запад (Морской бриз, мягкий рассеянный свет и закаты)",
        harshAspect: "Юго-Запад (Интенсивное солнце пустыни с 14:00 до 18:30)",
        coolingEnergyImpact: "Умеренное (+12% на ЮЗ фасадах, оптимизировано системой Empower)",
        solarHeatGainRating: "Превосходный (Тройной энергосберегающий Low-E с солнцезащитным слоем, SHGC 0.20)",
        residentTip: "Северо-западные резиденции освещены мягким естественным светом без перегрева; для юго-западных окон рекомендуются автоматические термошторы в полдень."
      },
      walkability: {
        score: 94,
        category: "Рай для пешехода (Вся инфраструктура рядом)",
        metroStation: "Станция метро World Trade Centre (Красная линия)",
        metroDistanceMinutes: 2,
        metroAccessType: "Прямой крытый кондиционированный переход",
        dailyEssentialsOnFoot: "Прямой переход к выставочному центру DWTC, ресторанам DIFC Gate Avenue, премиальным супермаркетам, аптекам и сервисам финансового центра."
      }
    },
    ar: {
      viewRadar: {
        riskLevel: "protected",
        status: "إطلالة بانورامية سيادية محمية 360 درجة",
        assessment: "بارتفاعه الاستثنائي البالغ 725 متراً على شارع الشيخ زايد، يعلو برج عزيزي فوق جميع ناطحات السحاب المجاورة. تطل المستويات المنخفضة على مركز التجارة العالمي وأبراج مركز دبي المالي، بينما تحظى الطوابق فوق 50 بإطلالات بانورامية مفتوحة بنطاق 360 درجة تشمل أفق الخليج العربي وبرج خليفة وداون تاون دبي.",
        protectedOrientations: [
          "الشمال الغربي (ساحل الخليج العربي وغروب الشمس - غير قابل للحجب 100%)",
          "الجنوب / الجنوب الشرقي (بانوراما برج خليفة وأفق داون تاون)",
          "الشمال الشرقي (خور دبي التاريخي وميناء راشد)"
        ],
        threatOrientations: [
          "الجنوب الغربي (الطوابق أدنى من 25 تواجه أبراج المكاتب المحاذية لشارع الشيخ زايد)"
        ]
      },
      solarExposure: {
        optimalAspect: "الشمال الغربي (نسيم بحري عليل، إضاءة نهارية ناعمة وغروب رائع)",
        harshAspect: "الجنوب الغربي (حرارة شمس بعد الظهر من 14:00 إلى 18:30)",
        coolingEnergyImpact: "معتدل (+12% على الواجهات الجنوبية الغربية، مدعوم بنظام إمباور)",
        solarHeatGainRating: "فائق الامتياز (زجاج ثلاثي عازل Low-E مع معامل اكتساب حراري SHGC 0.20)",
        residentTip: "تتميز الوحدات المطلة على الشمال الغربي بضوء طبيعي هادئ دون وهج؛ وتستفيد أجنحة الجنوب من الستائر الحرارية التلقائية بعد الظهر."
      },
      walkability: {
        score: 94,
        category: "جنة للمشاة (كافة الخدمات سيراً على الأقدام)",
        metroStation: "محطة مترو المركز التجاري العالمي (الخط الأحمر)",
        metroDistanceMinutes: 2,
        metroAccessType: "ممر مشاة مغطى ومكيف مباشرة",
        dailyEssentialsOnFoot: "جسر مشاة مباشر يربط بمركز التجارة العالمي ومطاعم جيت أفينيو في مركز دبي المالي وسوبرماركت ومرافق متكاملة على مدار الساعة."
      }
    },
    zh: {
      viewRadar: {
        riskLevel: "protected",
        status: "360度永久无遮挡全球至尊视野",
        assessment: "阿齐兹塔（Burj Azizi）以725米的绝世高度傲然矗立于谢赫扎耶德路，彻底超越周边所有建筑。中低层俯瞰世贸中心与DIFC天际线，50层以上更享有全方位360度终极全景，将阿拉伯湾海平线、哈利法塔及市中心繁华景致尽收眼底，视野受法定规划绝对保护。",
        protectedOrientations: [
          "西北向（阿拉伯湾一线海岸与夕阳海平线 - 100%永久法定保护）",
          "南向/东南向（哈利法塔与市中心巅峰天际线全景）",
          "东北向（历史悠久的迪拜云溪与拉希德港游艇码头）"
        ],
        threatOrientations: [
          "西南向（25层以下低楼层朝向谢赫扎耶德路紧邻的商务写字楼组团）"
        ]
      },
      solarExposure: {
        optimalAspect: "西北向（持续享受清凉海风、柔和漫射光与壮丽落日晚霞）",
        harshAspect: "西南向（14:00–18:30 高空强烈西晒辐射与积热）",
        coolingEnergyImpact: "中等适度（西南朝向能耗上浮约12%，由Empower集中供冷高效平衡）",
        solarHeatGainRating: "卓越级（三玻两腔声学夹胶Low-E反射幕墙，SHGC 0.20）",
        residentTip: "西北向户型全天漫射采光极佳且无刺目光煞；西南朝向奢华套房建议在午后启动智能遮阳保温卷帘。"
      },
      walkability: {
        score: 94,
        category: "步行者天堂（生活全配套步行即达）",
        metroStation: "世界贸易中心地铁站（红线）",
        metroDistanceMinutes: 2,
        metroAccessType: "全封闭室内恒温空调连廊",
        dailyEssentialsOnFoot: "专属天桥直通迪拜世贸中心（DWTC）、DIFC Gate Avenue高品质国际餐饮街区、精品超市及24小时全业态生活配套。"
      }
    },
    de: {
      viewRadar: {
        riskLevel: "protected",
        status: "Dauerhaft unverbaubare 360°-Horizontdominanz",
        assessment: "Mit 725 Metern an der Sheikh Zayed Road überragt der Burj Azizi alle umgebenden Hochhäuser spielend. Untere Etagen blicken auf das World Trade Centre und DIFC, während ab Etage 50 ein unverbaubarer 360-Grad-Panoramablick auf den Arabischen Golf, den Burj Khalifa und Downtown Dubai gesichert ist.",
        protectedOrientations: [
          "Nordwest (Küste des Arabischen Golfs & Sonnenuntergang - 100% unverbaubar)",
          "Süd / Südost (Skyline-Panorama mit Burj Khalifa und Downtown)",
          "Nordost (Historischer Dubai Creek und Hafen Port Rashid)"
        ],
        threatOrientations: [
          "Südwest (Etagen unter Ebene 25 blicken auf angrenzende Bürogebäude der SZR)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nordwest (Angenehme Meeresbrisen, weiches Streulicht und Abendsonne)",
        harshAspect: "Südwest (Intensive Nachmittagshitze von 14:00 bis 18:30 Uhr)",
        coolingEnergyImpact: "Moderat (+12% auf SW-Seiten, effizient gepuffert über Empower)",
        solarHeatGainRating: "Hervorragend (Dreifach verglastes Akustik-Low-E, SHGC 0.20)",
        residentTip: "Nach Nordwesten ausgerichtete Einheiten genießen maritimes Tageslicht ohne Blendung; Südwest-Residenzen nutzen automatisierte Thermorollos."
      },
      walkability: {
        score: 94,
        category: "Fußgänger-Paradies (Alles zu Fuß erreichbar)",
        metroStation: "World Trade Centre Metro Station (Rote Linie)",
        metroDistanceMinutes: 2,
        metroAccessType: "Direkter überdachter klimatisierter Fußgängerweg",
        dailyEssentialsOnFoot: "Direkte Brückenverbindung zum World Trade Centre, Gourmet-Restaurants der DIFC Gate Avenue, Supermärkten und Apotheken."
      }
    },
    fr: {
      viewRadar: {
        riskLevel: "protected",
        status: "Dominance visuelle 360° protégée à perpétuité",
        assessment: "S'élevant à 725 mètres sur Sheikh Zayed Road, Burj Azizi dépasse largement toutes les tours avoisinantes. Les étages inférieurs profitent de l'animation du World Trade Centre et du DIFC, tandis que les niveaux 50+ jouissent d'une vue circulaire à 360° totalement imprenable sur le Golfe, Burj Khalifa et Downtown.",
        protectedOrientations: [
          "Nord-Ouest (Littoral du golfe Persique & coucher de soleil - 100% garanti)",
          "Sud / Sud-Est (Panorama imprenable sur Burj Khalifa et Downtown)",
          "Nord-Est (Dubai Creek historique et port de Port Rashid)"
        ],
        threatOrientations: [
          "Sud-Ouest (Niveaux inférieurs sous l'étage 25 face aux immeubles tertiaires voisins)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nord-Ouest (Brises marines, lumière douce sans éblouissement et crépuscule)",
        harshAspect: "Sud-Ouest (Chaleur solaire directe de 14h00 à 18h30)",
        coolingEnergyImpact: "Modéré (+12% côté SO, optimisé par le réseau Empower)",
        solarHeatGainRating: "Supérieur (Triple vitrage acoustique Low-E à contrôle solaire, SHGC 0.20)",
        residentTip: "Les résidences exposées Nord-Ouest bénéficient d'une clarté douce et constante ; les façades Sud-Ouest disposent de stores thermiques programmables."
      },
      walkability: {
        score: 94,
        category: "Paradis pour piétons (Tout à pied)",
        metroStation: "Station de métro World Trade Centre (Ligne Rouge)",
        metroDistanceMinutes: 2,
        metroAccessType: "Passerelle couverte et climatisée",
        dailyEssentialsOnFoot: "Accès direct par passerelle au World Trade Centre, aux tables étoilées de DIFC Gate Avenue, supermarchés et services financiers 24/7."
      }
    },
    it: {
      viewRadar: {
        riskLevel: "protected",
        status: "Dominanza panoramica a 360° per sempre protetta",
        assessment: "Con un'altezza straordinaria di 725 metri su Sheikh Zayed Road, Burj Azizi supera ampiamente qualsiasi grattacielo circostante. Oltre il 50° piano regala un panorama a 360 gradi del tutto incontaminato che abbraccia il Golfo Arabico, il Burj Khalifa e Downtown Dubai.",
        protectedOrientations: [
          "Nord-Ovest (Costa del Golfo Arabico e tramonto sul mare - 100% protetto)",
          "Sud / Sud-Est (Skyline con Burj Khalifa e Downtown Dubai)",
          "Nord-Est (Dubai Creek storico e bacino di Port Rashid)"
        ],
        threatOrientations: [
          "Sud-Ovest (Piani bassi sotto il 25° livello orientati verso torri commerciali adiacenti)"
        ]
      },
      solarExposure: {
        optimalAspect: "Nord-Ovest (Brezze marine, luce naturale diffusa e tramonti spettacolari)",
        harshAspect: "Sud-Ovest (Radiazione solare pomeridiana intensa 14:00–18:30)",
        coolingEnergyImpact: "Moderato (+12% sui fronti SO, gestito con efficienza da Empower)",
        solarHeatGainRating: "Superiore (Triplo vetro acustico Low-E a controllo solare, SHGC 0.20)",
        residentTip: "Gli appartamenti a Nord-Ovest offrono luce costante senza surriscaldamento; i versanti Sud beneficiano di schermature termiche automatizzate."
      },
      walkability: {
        score: 94,
        category: "Paradiso dei pedoni (Tutto a piedi)",
        metroStation: "Stazione Metro World Trade Centre (Linea Rossa)",
        metroDistanceMinutes: 2,
        metroAccessType: "Passerella coperta e climatizzata",
        dailyEssentialsOnFoot: "Collegamento pedonale diretto con World Trade Centre, ristoranti esclusivi di DIFC Gate Avenue, negozi di alimentari e farmacie."
      }
    },
    tr: {
      viewRadar: {
        riskLevel: "protected",
        status: "360° Kalıcı Olarak Korumalı Ufuk Hakimiyeti",
        assessment: "Şeyh Zayed Yolu üzerindeki 725 metrelik benzersiz yüksekliğiyle Burj Azizi, etrafındaki tüm yapıların üzerine çıkar. 50. katın üzerindeki tüm konutlar Basra Körfezi, Burj Khalifa ve Downtown silüetini kapsayan 360 derecelik kesintisiz panoramaya sahiptir.",
        protectedOrientations: [
          "Kuzeybatı (Basra Körfezi kıyısı ve gün batımı - %100 kapanmaz)",
          "Güney / Güneydoğu (Burj Khalifa ve Downtown kuleleri panoraması)",
          "Kuzeydoğu (Tarihi Dubai Creek ve Port Rashid limanı)"
        ],
        threatOrientations: [
          "Güneybatı (25. katın altındaki düşük seviyeler komşu ofis binalarına bakar)"
        ]
      },
      solarExposure: {
        optimalAspect: "Kuzeybatı (Deniz esintileri, parlamasız yumuşak gün ışığı ve gün batımı)",
        harshAspect: "Güneybatı (14:00–18:30 saatleri arasında yoğun çöl öğleden sonra sıcağı)",
        coolingEnergyImpact: "Orta düzey (GB cephelerinde +%12, Empower bölge soğutması ile optimize)",
        solarHeatGainRating: "Üstün (Güneş kontrollü üç katmanlı akustik Low-E cam, SHGC 0.20)",
        residentTip: "Kuzeybatı cepheli daireler gün boyu parlamasız ışık sunar; güney cepheler ise öğle saatlerinde otomatik termal perdelerden yararlanır."
      },
      walkability: {
        score: 94,
        category: "Yürüyüşçü Cenneti (Her Şey Yürüme Mesafesinde)",
        metroStation: "World Trade Centre Metro İstasyonu (Kırmızı Hat)",
        metroDistanceMinutes: 2,
        metroAccessType: "Doğrudan Klimalı Kapalı Yaya Köprüsü",
        dailyEssentialsOnFoot: "World Trade Centre, DIFC Gate Avenue gurme restoranları, süpermarketler ve 24 saat açık finans merkezi olanaklarına doğrudan köprü bağlantısı."
      }
    },
    hi: {
      viewRadar: {
        riskLevel: "protected",
        status: "स्थायी सुरक्षित 360° क्षितिज प्रभुत्व",
        assessment: "शेख जायद रोड पर 725 मीटर की असाधारण ऊंचाई पर, बुर्ज अज़ीज़ी आसपास के सभी गगनचुंबी भवनों को पीछे छोड़ देता है। 50वें स्तर से ऊपर अरब की खाड़ी, बुर्ज खलीफा और डाउनटाउन दुबई में स्थायी, निर्बाध 360-डिग्री पैनोरमा दृश्य प्राप्त होता है।",
        protectedOrientations: [
          "उत्तर-पश्चिम (अरब की खाड़ी का समुद्र तट और सूर्यास्त - 100% स्थायी सुरक्षित)",
          "दक्षिण / दक्षिण-पूर्व (बुर्ज खलीफा और डाउनटाउन क्षितिज पैनोरमा)",
          "उत्तर-पूर्व (ऐतिहासिक दुबई क्रीक और पोर्ट राशिद बंदरगाह)"
        ],
        threatOrientations: [
          "दक्षिण-पश्चिम (स्तर 25 से नीचे की मंजिलें निकटवर्ती वाणिज्यिक टावरों का सामना करती हैं)"
        ]
      },
      solarExposure: {
        optimalAspect: "उत्तर-पश्चिम (समुद्री हवाएं, कोमल विसरित प्रकाश और शानदार सूर्यास्त)",
        harshAspect: "दक्षिण-पश्चिम (14:00–18:30 तीव्र दोपहर की धूप)",
        coolingEnergyImpact: "मध्यम (+12% दक्षिण-पश्चिम स्तरों पर, एम्पावर कूलिंग द्वारा अनुकूलित)",
        solarHeatGainRating: "बेहतरीन (सौर नियंत्रण के साथ ध्वनिक ट्रिपल-ग्लेज़्ड लो-ई, SHGC 0.20)",
        residentTip: "उत्तर-पश्चिम की ओर वाले आवास चकाचौंध के बिना प्राकृतिक दिन के उजाले का आनंद लेते हैं; दक्षिण की ओर वाले सुइट्स में स्वचालित थर्मल ब्लाइंड्स उपयोगी हैं।"
      },
      walkability: {
        score: 94,
        category: "पैदल चलने वालों का स्वर्ग (सब कुछ पैदल दूरी पर)",
        metroStation: "वर्ल्ड ट्रेड सेंटर मेट्रो स्टेशन (रेड लाइन)",
        metroDistanceMinutes: 2,
        metroAccessType: "प्रत्यक्ष वातानुकूलित कवर्ड वॉकवे",
        dailyEssentialsOnFoot: "वर्ल्ड ट्रेड सेंटर, डीआईएफसी गेट एवेन्यू रेस्तरां, लक्जरी सुपरमार्केट और 24/7 वित्तीय जिला सुविधाओं से सीधे फुटब्रिज कनेक्टिविटी।"
      }
    },
    ur: {
      viewRadar: {
        riskLevel: "protected",
        status: "مستقل محفوظ 360 ڈگری افق کی حکمرانی",
        assessment: "شیخ زاید روڈ پر 725 میٹر کی بے مثال بلندی کے باعث برج عزیزی اردگرد کی تمام عمارتوں سے کہیں بلند ہو جاتا ہے۔ منزل 50 سے اوپر خلیج عرب، برج خلیفہ اور ڈاؤن ٹاؤن دبئی کا 360 ڈگری دلکش نظارہ مکمل طور پر مستقل محفوظ ہے۔",
        protectedOrientations: [
          "شمال مغرب (خلیج عرب کا ساحل اور غروب آفتاب - 100% مکمل محفوظ)",
          "جنوب / جنوب مشرق (برج خلیفہ اور ڈاؤن ٹاؤن اسکائی لائن پینوراما)",
          "شمال مشرق (تاریخی دبئی کریک اور پورٹ راشد ہاربر)"
        ],
        threatOrientations: [
          "جنوب مغرب (25 ویں منزل سے نیچے کے رخ قریبی دفاتر والے ٹاورز کی طرف ہیں)"
        ]
      },
      solarExposure: {
        optimalAspect: "شمال مغرب (سمندری ہوائیں، پرسکون روشنی اور شاندار غروب آفتاب)",
        harshAspect: "جنوب مغرب (دوپہر 2 سے شام 6:30 بجے تک تیز صحرائی دھوپ)",
        coolingEnergyImpact: "معتدل (جنوب مغربی رخ پر +12%، ایم پاور سے کنٹرول شدہ)",
        solarHeatGainRating: "اعلیٰ ترین (ٹرپل گلیزڈ لو ای گلاس، SHGC 0.20)",
        residentTip: "شمال مغربی اپارٹمنٹس میں خوشگوار دن کی روشنی رہتی ہے؛ جبکہ جنوبی سائیڈ کے لیے دوپہر میں آٹومیٹک تھرمل پردے کارآمد ہیں۔"
      },
      walkability: {
        score: 94,
        category: "پیدل چلنے والوں کی جنت (تمام سہولیات قدموں پر)",
        metroStation: "ورلڈ ٹریڈ سینٹر میٹرو اسٹیشن (ریڈ لائن)",
        metroDistanceMinutes: 2,
        metroAccessType: "براہ راست کورڈ ایئر کنڈیشنڈ راستہ",
        dailyEssentialsOnFoot: "ورلڈ ٹریڈ سینٹر، ڈی آئی ایف سی گیٹ ایونیو کے ریسٹورنٹس، سپر مارکیٹس اور فنانشل ڈسٹرکٹ کی تمام سہولیات تک فوری رسائی۔"
      }
    }
  },
  "tiger-sky-tower": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Permanent Protected Canal & Downtown Skyline Views",
        assessment: "At 532 meters, Tiger Sky Tower permanently towers over the entire Business Bay and Canal corridor. North-facing residences enjoy unblockable vistas of Burj Khalifa and Downtown Dubai, while South and West orientations look directly over the flowing Dubai Canal, Meydan horizons, and the Jumeirah coastline.",
        protectedOrientations: [
          "North / North-East (Burj Khalifa & Downtown Dubai skyline panorama)",
          "South / South-West (Direct Dubai Canal waterfront & Arabian Gulf horizon)",
          "East (Dubai Creek Harbour & Ras Al Khor sanctuary vistas)"
        ],
        threatOrientations: [
          "Low podium floors (Levels 2-10) face adjacent street level commercial buildings in Business Bay"
        ]
      },
      solarExposure: {
        optimalAspect: "North-West (Sea breezes, soft diffused light, spectacular sunset)",
        harshAspect: "South-West (Intense high-altitude afternoon heat gain 14:00–18:30)",
        coolingEnergyImpact: "Moderate (+12% on SW tiers, optimized via Empower District Cooling)",
        solarHeatGainRating: "Superior (Acoustic triple-glazed Low-E with solar control, SHGC 0.21)",
        residentTip: "Residences facing North-West enjoy continuous maritime natural daylight without glare; South-facing suites benefit from motorized automated thermal blinds during midday."
      },
      walkability: {
        score: 91,
        category: "Walker's Paradise",
        metroStation: "Business Bay Metro Station (Red Line)",
        metroDistanceMinutes: 5,
        metroAccessType: "Canal Promenade Footbridge",
        dailyEssentialsOnFoot: "Direct footbridge connectivity to Dubai Canal boardwalk, fine dining restaurants, Spinneys supermarket, pharmacies, and 24/7 financial district amenities."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Защищенный панорамный обзор на Дубайский канал и Бурдж-Халифа",
        assessment: "Благодаря высоте 532 метра Tiger Sky Tower доминирует над всей застройкой Business Bay. Северные лоты получают защищенный вечный вид на Бурдж-Халифа и Даунтаун, а южные и западные выходят на русло Дубайского канала и горизонт Персидского залива.",
        protectedOrientations: [
          "Север / Северо-Восток (Панорама Бурдж-Халифа и небоскребов Downtown)",
          "Юг / Юго-Запад (Первая линия Дубайского канала и закатный горизонт)",
          "Восток (Панорама Dubai Creek Harbour и заповедника Рас-Аль-Хор)"
        ],
        threatOrientations: [
          "Нижние этажи стилобата (2-10 этажи) обращены к локальным офисным зданиям Business Bay"
        ]
      },
      solarExposure: {
        optimalAspect: "Северо-Запад (Морской бриз, мягкий рассеянный свет и закаты)",
        harshAspect: "Юго-Запад (Интенсивное солнце пустыни с 14:00 до 18:30)",
        coolingEnergyImpact: "Умеренное (+12% на ЮЗ фасадах, оптимизировано системой Empower)",
        solarHeatGainRating: "Превосходный (Тройной энергосберегающий Low-E с солнцезащитным слоем, SHGC 0.21)",
        residentTip: "Северо-западные резиденции залиты приятным естественным светом без перегрева; для южных окон рекомендованы моторизованные шторы в полуденные часы."
      },
      walkability: {
        score: 91,
        category: "Пешеходный рай (все необходимое рядом)",
        metroStation: "Станция метро Business Bay (красная ветка)",
        metroDistanceMinutes: 5,
        metroAccessType: "Пешеходный мост через Дубайский канал",
        dailyEssentialsOnFoot: "Прямой выход на променад канала, рестораны авторской кухни, супермаркеты Spinneys и Carrefour, аптеки и инфраструктура делового района."
      }
    }
  },
  "baccarat-residences": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Permanent Protected Burj Khalifa & Fountain Views",
        assessment: "Strategically located at the nexus of Downtown Dubai adjacent to Dubai Mall, Baccarat Residences commands clear, protected view corridors towards Burj Khalifa, the Dubai Fountain lake, and Mohammed Bin Rashid Boulevard. Upper residential floors (Levels 20+) enjoy unobstructed panoramic vistas across the entire Downtown skyline and the Arabian Gulf sunset horizon.",
        protectedOrientations: [
          "North / North-West (Burj Khalifa, Dubai Fountain Lake & Downtown Skyline - 100% Protected Corridor)",
          "West / South-West (Arabian Gulf sunset & Jumeirah coastal horizon)",
          "South (Dubai Water Canal & Business Bay skyline panorama)"
        ],
        threatOrientations: [
          "East / South-East (Lower podium levels face adjacent Downtown boulevard developments and commercial corridors)"
        ]
      },
      solarExposure: {
        optimalAspect: "North-West (Soft indirect daylight, spectacular fountain spectacles & sunset vistas without severe thermal gain)",
        harshAspect: "South / South-East (Direct morning desert sun exposure from 08:00 to 13:00)",
        coolingEnergyImpact: "Low to Moderate (+8% on South-East tiers; mitigated by high-efficiency Empower District Cooling)",
        solarHeatGainRating: "Superior (Acoustic Low-E triple glazing with reflective solar coating, SHGC 0.20)",
        residentTip: "Suites facing North-West provide the ultimate Dubai living experience with continuous diffused natural light, iconic Burj Khalifa fountain panoramas, and zero midday heat glare."
      },
      walkability: {
        score: 98,
        category: "Walker's Paradise",
        metroStation: "Burj Khalifa / Dubai Mall Metro Station (Red Line)",
        metroDistanceMinutes: 6,
        metroAccessType: "Direct Covered Walkway",
        dailyEssentialsOnFoot: "Direct pedestrian connection to Dubai Mall (over 1,200 luxury boutiques, Galeries Lafayette, gourmet dining), Dubai Opera, Burj Park, Waitrose supermarket, and Mohammed Bin Rashid Boulevard cafes."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Защищенный вечный вид на Бурдж-Халифа и фонтаны",
        assessment: "Благодаря расположению в самом сердце Downtown Dubai рядом с Dubai Mall, Baccarat Residences обладает защищенными видовыми коридорами на Бурдж-Халифа, озеро фонтанов и бульвар. Верхние жилые уровни (с 20 этажа) открывают беспрепятственную 360-градусную панораму на весь Даунтаун и морской закатный горизонт.",
        protectedOrientations: [
          "Север / Северо-Запад (Панорама Бурдж-Халифа, озера фонтанов и Даунтауна — 100% защита)",
          "Запад / Юго-Запад (Закат над Персидским заливом и побережьем Джумейры)",
          "Юг (Дубайский канал и скайлайн Business Bay)"
        ],
        threatOrientations: [
          "Восток / Юго-Восток (Нижние этажи стилобата обращены к соседней застройке бульвара)"
        ]
      },
      solarExposure: {
        optimalAspect: "Северо-Запад (Мягкий рассеянный дневной свет, шоу фонтанов и закаты без перегрева)",
        harshAspect: "Юг / Юго-Восток (Прямое утреннее солнце с 08:00 до 13:00)",
        coolingEnergyImpact: "Низкое (+8% на юго-восточных фасадах, компенсировано системой Empower)",
        solarHeatGainRating: "Превосходный (Тройное энергоэффективное остекление Low-E с защитой от ультрафиолета, SHGC 0.20)",
        residentTip: "Северо-западные резиденции предлагают лучший вид на Дубай с постоянным мягким светом и панорамой фонтанов без ослепляющих солнечных бликов."
      },
      walkability: {
        score: 98,
        category: "Рай для пешехода (Вся инфраструктура рядом)",
        metroStation: "Станция метро Burj Khalifa / Dubai Mall (красная ветка)",
        metroDistanceMinutes: 6,
        metroAccessType: "Прямой крытый переход с кондиционированием",
        dailyEssentialsOnFoot: "Прямой пешеходный доступ к Dubai Mall (более 1200 бутиков, Galeries Lafayette, премиальные рестораны), Дубайской опере, парку Burj Park, супермаркету Waitrose и кафе бульвара."
      }
    }
  },
  "six-senses-residences-dubai-marina": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Permanent Protected Palm Jumeirah & Marina Skyline Views",
        assessment: "Rising an extraordinary 517 meters above Dubai Marina, Six Senses Residences permanently clears all surrounding residential towers, including Marina 101, Princess Tower, and 23 Marina. Levels 40+ command unobstructed 360-degree panoramic vistas encompassing Palm Jumeirah, the open Arabian Gulf horizon, Ain Dubai, and the entirety of Dubai Marina's winding yacht canal.",
        protectedOrientations: [
          "North / North-West (Palm Jumeirah archipelago & open Arabian Gulf - 100% Permanently Protected)",
          "South / South-West (Dubai Marina canal, Ain Dubai & Bluewaters Island)",
          "East (Emirates Golf Club green fairways & Dubai skyline horizon)"
        ],
        threatOrientations: [
          "Lower podium levels (Floors 2-15) face adjacent Marina high-rise developments along Al Emreef Street"
        ]
      },
      solarExposure: {
        optimalAspect: "North-West (Gentle marine breezes, soft diffused daylight, and spectacular sunset over Palm Jumeirah)",
        harshAspect: "South-East (Intense high-altitude morning desert sun exposure from 08:00 to 13:30)",
        coolingEnergyImpact: "Moderate (+10% on South-East tiers; fully mitigated by Empower District Cooling and high-spec Low-E triple glazing)",
        solarHeatGainRating: "Superior (Acoustic Low-E triple glazing with ceramic solar control frits, SHGC 0.20)",
        residentTip: "Residences facing North-West provide peerless sunset vistas across Palm Jumeirah without heat glare; South-facing suites benefit from automated motorized solar blinds during peak midday hours."
      },
      walkability: {
        score: 95,
        category: "Walker's Paradise",
        metroStation: "Sobha Realty Metro Station & Dubai Marina Tram",
        metroDistanceMinutes: 4,
        metroAccessType: "Direct Covered Walkway",
        dailyEssentialsOnFoot: "Direct pedestrian access to Marina Walk (over 200 cafes and gourmet restaurants), Carrefour Market, Spinneys, pharmacies, water taxi stations, and JBR beach."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Защищенный вечный вид на Palm Jumeirah и гавань Marina",
        assessment: "При высоте 517 метров Six Senses Residences возвышается над всеми соседними небоскребами района, включая Marina 101 и Princess Tower. Начиная с 40 этажа открывается непревзойденный 360-градусный обзор на весь архипелаг Palm Jumeirah, открытый Персидский залив, колесо обозрения Ain Dubai и яхтенную марину.",
        protectedOrientations: [
          "Север / Северо-Запад (Пальма Джумейра и открытый Персидский залив — 100% вечная защита)",
          "Юг / Юго-Запад (Канал Дубай Марина, Ain Dubai и остров Bluewaters)",
          "Восток (Зеленые поля гольф-клуба Emirates Golf Club и городской горизонт)"
        ],
        threatOrientations: [
          "Нижние этажи (2-15 этажи) обращены к соседней застройке улицы Al Emreef"
        ]
      },
      solarExposure: {
        optimalAspect: "Северо-Запад (Морской бриз, мягкий рассеянный свет и закаты над Пальмой Джумейра)",
        harshAspect: "Юго-Восток (Интенсивное утреннее солнце пустыни с 08:00 до 13:30)",
        coolingEnergyImpact: "Умеренное (+10% на ЮВ фасадах, оптимизировано системой Empower)",
        solarHeatGainRating: "Превосходный (Тройной энергоэффективный стеклопакет Low-E с керамическим напылением, SHGC 0.20)",
        residentTip: "Северо-западные резиденции дарят лучшие закаты над островом Пальма Джумейра без перегрева; для южных окон рекомендуются автоматические термошторы в полдень."
      },
      walkability: {
        score: 95,
        category: "Рай для пешехода (Вся инфраструктура рядом)",
        metroStation: "Станция метро Sobha Realty и трамвайная остановка Dubai Marina",
        metroDistanceMinutes: 4,
        metroAccessType: "Прямой крытый переход",
        dailyEssentialsOnFoot: "Прямой выход на променад Marina Walk (более 200 ресторанов и кафе), супермаркеты Spinneys и Carrefour, причалы водного такси и пляж JBR."
      }
    }
  },
  "bulgari-lighthouse": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Permanently Protected 360° Island & Skyline Views",
        assessment: "Situated directly on the water's edge of the private Jumeira Bay Island, Bulgari Lighthouse commands permanently unblockable 360-degree panoramas. Looking west and north gives infinite, unbuildable open Arabian Gulf horizons and spectacular sunsets. Looking east reveals the iconic Dubai skyline, including Burj Khalifa and Downtown Dubai, framed across open sea waters with zero possibility of future offshore obstruction.",
        protectedOrientations: [
          "North / North-West (Open Arabian Gulf horizon & private island marina - 100% Permanently Protected)",
          "West (Unobstructed open sea sunset vistas - 100% Permanently Protected)",
          "East (Downtown Dubai skyline & Burj Khalifa framed across open coastal waters - Permanently Protected)"
        ],
        threatOrientations: [
          "None (Private island zoning prevents any obstruction to the tower's 360-degree vantage)"
        ]
      },
      solarExposure: {
        optimalAspect: "North-West & West (Spectacular ocean sunsets, cooling sea breezes, and soft evening glow)",
        harshAspect: "South-East (Direct morning sun exposure; fully shielded by ACPV deep architectural horizontal louvers)",
        coolingEnergyImpact: "Low (-22% due to continuous horizontal louver deep overhangs and specialized marine Low-E glass)",
        solarHeatGainRating: "Superior (Curved double-laminated acoustic Low-E glass with coral-patterned louver shading, SHGC 0.18)",
        residentTip: "Horizontal louver overhangs act as architectural brise-soleil, keeping interior marble floors naturally cool while preserving wall-to-wall ocean views."
      },
      walkability: {
        score: 70,
        category: "Somewhat Walkable (Private Island Enclave)",
        metroStation: "Business Bay Metro Station (Mainland Connector)",
        metroDistanceMinutes: 8,
        metroAccessType: "Private Chauffeur / Limousine Bridge Crossing",
        dailyEssentialsOnFoot: "Doorstep access to Bulgari Marina & Yacht Club, fine dining (Il Ristorante - Niko Romito, Hoseki), Bulgari Spa, private sandy coves, and waterfront promenade."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Вечно защищенная 360° панорама острова и горизонта Дубая",
        assessment: "Расположенная на береговой линии частного острова Jumeira Bay, башня Bulgari Lighthouse обладает вечно защищенным 360-градусным обзором. На западе и севере — бесконечный открытый Персидский залив и закаты без возможности застройки. На востоке через водную гладь открывается открытка горизонта Дубая с Бурдж-Халифой и башнями Даунтауна.",
        protectedOrientations: [
          "Север / Северо-Запад (Открытый Персидский залив и яхтенная марина — 100% вечная защита)",
          "Запад (Бескрайний морской горизонт и закаты — 100% вечная защита)",
          "Восток (Скайлайн Downtown Dubai и Бурдж-Халифа через морской залив — вечная защита)"
        ],
        threatOrientations: [
          "Отсутствуют (Регламент застройки частного острова исключает любые помехи обзору)"
        ]
      },
      solarExposure: {
        optimalAspect: "Северо-Запад и Запад (Закаты над заливом, морской бриз и мягкий вечерний свет)",
        harshAspect: "Юго-Восток (Прямое утреннее солнце, полностью нивелированное глубокими карнизами-ламелями)",
        coolingEnergyImpact: "Низкое (-22% благодаря глубоким горизонтальным террасам и энергоэффективному стеклу)",
        solarHeatGainRating: "Превосходный (Двойной ламинированный морской стеклопакет Low-E с защитными ламелями, SHGC 0.18)",
        residentTip: "Итальянские горизонтальные ламели работают как природный солнцезащитный щит, сохраняя прохладу мраморных полов без ущерба панорамным видам."
      },
      walkability: {
        score: 70,
        category: "Приватный островной анклав",
        metroStation: "Станция метро Business Bay (материковый коннектор)",
        metroDistanceMinutes: 8,
        metroAccessType: "Приватный трансфер через мост острова",
        dailyEssentialsOnFoot: "В шаговой доступности: яхт-клуб Bulgari Marina, мишленовские рестораны (Il Ristorante - Niko Romito, Hoseki), спа-комплекс Bulgari Spa, частные песчаные пляжи и набережная."
      }
    }
  },
  "como-residences": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Permanent Unobstructed 360° Palm Jumeirah & Gulf Views",
        assessment: "Standing 300 meters tall directly on the Palm Jumeirah trunk, Como Residences dramatically overshoots all neighboring mid-rise resort developments. Residences from Level 10 and above enjoy permanently protected panoramic vistas across the Palm fronds, the outer Crescent, the Burj Al Arab sail, Ain Dubai, and the Dubai Marina skyline.",
        protectedOrientations: [
          "North / North-West (Palm Jumeirah fronds, Atlantis The Royal, & open Arabian Gulf - 100% Permanently Protected)",
          "East (Burj Al Arab & Dubai coastline skyline horizon - Permanently Protected)",
          "South / South-West (Dubai Marina canal, Ain Dubai & Bluewaters Island)"
        ],
        threatOrientations: [
          "None (Tower's 300-meter height permanently clears all low-and-mid-rise trunk developments)"
        ]
      },
      solarExposure: {
        optimalAspect: "North & North-West (Pleasant sea breezes, soft natural daylight, and sunset views over the Palm archipelago)",
        harshAspect: "South-East (Direct morning desert sun; fully counteracted by deep fluid wrap-around cantilevered terraces and Low-E glass)",
        coolingEnergyImpact: "Low (-16% due to undulating aerodynamic self-shading terrace overhangs and Empower District Cooling)",
        solarHeatGainRating: "Superior (Curved double-laminated acoustic Low-E glass with high-efficiency solar reflectance, SHGC 0.19)",
        residentTip: "North-West facing suites offer the ultimate sunset panoramas over the Palm fronds without intense solar heat; East suites capture glorious sunrises behind Burj Al Arab."
      },
      walkability: {
        score: 78,
        category: "Very Walkable",
        metroStation: "Al Ittihad Park Monorail Station & Nakheel Mall",
        metroDistanceMinutes: 3,
        metroAccessType: "Direct Covered Walkway",
        dailyEssentialsOnFoot: "Direct pedestrian connectivity to Nakheel Mall (over 300 luxury shops, Michelin-starred dining, cinema), Al Ittihad Park jogging track, and West Beach promenade."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Вечно защищенная 360° панорама Пальмы Джумейра и залива",
        assessment: "Возвышаясь на 300 метров на стволе острова Palm Jumeirah, Como Residences многократно превосходит по высоте всю окружающую курортную застройку. Начиная с 10 этажа резиденциям гарантирован вечный 360-градусный обзор на все ветви Пальмы, отели Atlantis The Royal, силуэт Бурдж-Аль-Араб, колесо Ain Dubai и скайлайн Дубай Марина.",
        protectedOrientations: [
          "Север / Северо-Запад (Ветви Пальмы Джумейра, отели Atlantis и открытый Персидский залив — 100% вечная защита)",
          "Восток (Панорама побережья и Бурдж-Аль-Араб через залив — вечная защита)",
          "Юг / Юго-Запад (Скайлайн Dubai Marina, Ain Dubai и остров Bluewaters)"
        ],
        threatOrientations: [
          "Отсутствуют (300-метровая высота гарантирует полное доминирование над малоэтажным окружением)"
        ]
      },
      solarExposure: {
        optimalAspect: "Север и Северо-Запад (Освежающий морской бриз, мягкий дневной свет и закаты над архипелагом Пальмы)",
        harshAspect: "Юго-Восток (Прямое утреннее солнце, полностью нейтрализованное глубокими волнообразными консолями)",
        coolingEnergyImpact: "Низкое (-16% благодаря самозатенению криволинейных террас и центральному охлаждению Empower)",
        solarHeatGainRating: "Превосходный (Моллированный двухкамерный Low-E стеклопакет с солнцезащитным напылением, SHGC 0.19)",
        residentTip: "Северо-западные резиденции обеспечивают лучший вид на закат над ветвями Пальмы без перегрева; восточные террасы дарят вид на восход солнца над Бурдж-Аль-Араб."
      },
      walkability: {
        score: 78,
        category: "Высокая пешеходная доступность",
        metroStation: "Станция монорельса Al Ittihad Park и молл Nakheel Mall",
        metroDistanceMinutes: 3,
        metroAccessType: "Прямой крытый переход",
        dailyEssentialsOnFoot: "Прямой пешеходный доступ к торговому центру Nakheel Mall (более 300 бутиков и ресторанов), парку Al Ittihad Park с беговыми дорожками и пляжному променаду Palm West Beach."
      }
    }
  },
  "armani-beach-residences": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Unobstructed East Crescent Gulf & Coastline Vistas",
        assessment: "Set directly on the outer East Crescent beachfront of Palm Jumeirah, Armani Beach Residences faces open Arabian Gulf waters on one side and the tranquil inner Palm Lagoon toward the Dubai Marina and Burj Al Arab coastline on the other. Zero plots exist seaward of the beachfront boundary, locking in perpetual panoramic views from the ground terrace up to Level 9.",
        protectedOrientations: [
          "East / North-East (Open Arabian Gulf Sunrise Horizon - 100% Permanently Protected)",
          "South / South-East (Burj Al Arab & Jumeirah Coastline Panoramic Sweep - Protected)",
          "West (Calm Inner Palm Lagoon & Fronds Vista)"
        ],
        threatOrientations: [
          "None seaward (Strict Palm Crescent beachfront setback prohibits forward construction)"
        ]
      },
      solarExposure: {
        optimalAspect: "West & North-West (Gentle afternoon light across the Palm lagoon, cooler sea breeze, and sunset glow)",
        harshAspect: "East / South-East (Morning Gulf glare mitigated by Tadao Ando's deep cantilevered concrete overhangs and recessed Low-E glass)",
        coolingEnergyImpact: "Low (-14% passive heat reduction thanks to thick thermal mass exposed concrete canopies and deep loggias)",
        solarHeatGainRating: "Superior (Marine-grade recessed double-laminated acoustic Low-E glazing, SHGC 0.21)",
        residentTip: "Corner dual-aspect residences capture both sunrise over the open Gulf and sunset views reflecting across the calm Palm Jumeirah lagoon."
      },
      walkability: {
        score: 52,
        category: "Resort Sanctuary (Car / Chauffeur Oriented)",
        metroStation: "Atlantis Aquaventure Monorail Station (East Crescent access)",
        metroDistanceMinutes: 6,
        metroAccessType: "Private Coastal Drive / Chauffeur Buggy",
        dailyEssentialsOnFoot: "Private beachfront promenade, Armani/Casa resident lounge, fine dining, private spa, cigar lounge, and private beach club on-site; 6 minutes by car to Atlantis The Royal Michelin restaurants."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Пожизненная панорама открытого залива на Восточном полумесяце Пальмы",
        assessment: "Расположенный прямо на первой береговой линии Восточного полумесяца Palm Jumeirah, комплекс Armani Beach Residences выходит на открытые воды Персидского залива с одной стороны и на спокойную внутреннюю лагуну Пальмы и силуэт Бурдж-Аль-Араб с другой. Со стороны пляжа застройка физически невозможна, поэтому виды гарантированы навсегда даже с нижних уровней.",
        protectedOrientations: [
          "Восток / Северо-Восток (Открытый Персидский залив и рассвет — 100% вечная защита)",
          "Юг / Юго-Восток (Панорама Бурдж-Аль-Араб и побережья Джумейры — защищено)",
          "Запад (Внутренняя лагуна Пальмы Джумейра и ветви острова)"
        ],
        threatOrientations: [
          "Со стороны моря отсутствуют (береговая зона строго защищена от застройки)"
        ]
      },
      solarExposure: {
        optimalAspect: "Запад и Северо-Запад (Мягкий свет над лагуной Пальмы, морской бриз и вид на закат)",
        harshAspect: "Восток / Юго-Восток (Утренние блики от воды, эффективно перекрытые глубокими бетонными консолями Тадао Андо)",
        coolingEnergyImpact: "Низкое (-14% теплопритока за счёт массивной теплоёмкой бетонной конструкции и глубоких террас)",
        solarHeatGainRating: "Превосходный (Углублённое морское двойное ламинированное остекление Low-E, SHGC 0.21)",
        residentTip: "Угловые сквозные резиденции позволяют встречать рассвет над открытым заливом и любоваться закатом над лагуной Пальмы без перегрева помещений."
      },
      walkability: {
        score: 52,
        category: "Приватный пляжный курорт (ориентирован на авто/шофёра)",
        metroStation: "Станция монорельса Atlantis Aquaventure (Восточный полумесяц)",
        metroDistanceMinutes: 6,
        metroAccessType: "Частный прибрежный проезд / клубный шаттл",
        dailyEssentialsOnFoot: "Собственный частный пляж, сигарный лаунж, спа-центр, приватный кинотеатр и консьерж-сервис Armani/Casa на территории; 6 минут на авто до мишленовских ресторанов Atlantis The Royal."
      }
    }
  },
  "the-alba-by-omniyat": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Dual-Horizon Gulf & Palm Lagoon Beachfront Panoramas",
        assessment: "Positioned directly along the Palm Jumeirah East Crescent waterfront, The Alba by Omniyat captures dual vistas: unobstructed sunrise panoramas across the open Arabian Gulf to the East, and sweeping views across the inner Palm Lagoon toward Burj Al Arab, Atlantis The Royal, and Dubai Marina to the South-West. Strict coastal setback bylaws permanently block any construction seaward of the private beach.",
        protectedOrientations: [
          "East / North-East (Open Arabian Gulf Sunrise Horizon - 100% Permanently Protected)",
          "South / South-West (Burj Al Arab, Dubai Marina & Palm Lagoon Views - Protected)",
          "West (Inner Palm Jumeirah Fronds & Waterfront Panorama)"
        ],
        threatOrientations: [
          "Adjacent East Crescent resort plots (low-to-mid-rise lateral neighbors only; zero seaward view blockers)"
        ]
      },
      solarExposure: {
        optimalAspect: "West & North-West (Gentle sunset illumination across Palm Lagoon, buffered from intense midday desert glare)",
        harshAspect: "East / South-East (Early morning Gulf sun elevation; mitigated by deep Zaha Hadid sweeping cantilevered overhangs and biophilic terrace greenery)",
        coolingEnergyImpact: "Moderate (-11% due to curved self-shading shell overhangs and dense botanical terrace micro-cooling)",
        solarHeatGainRating: "Superior (Curved low-iron double-glazed acoustic Low-E curtain wall, SHGC 0.20)",
        residentTip: "Suites facing South-West enjoy dramatic evening reflections of the Dubai Marina skyline and Burj Al Arab illuminated across the lagoon while avoiding peak morning sun glare."
      },
      walkability: {
        score: 54,
        category: "Luxury Resort Sanctuary (Chauffeur & Boardwalk Oriented)",
        metroStation: "Atlantis Aquaventure Monorail Station (East Crescent)",
        metroDistanceMinutes: 5,
        metroAccessType: "Private Chauffeur / Crescent Boardwalk",
        dailyEssentialsOnFoot: "On-site Dorchester Collection fine dining, longevity spa clinic, beach cabanas, pools, and landscaped coastal trails; 5 minutes by car to Atlantis Aquaventure & Atlantis The Royal culinary promenade."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Двойная панорама Персидского залива и лагуны Пальмы Джумейра",
        assessment: "Расположенный на первой береговой линии Восточного полумесяца Palm Jumeirah, комплекс The Alba by Omniyat раскрывает панорамы сразу в двух направлениях: открытый горизонт Персидского залива на востоке и водная гладь внутренней лагуны в сторону Бурдж-Аль-Араб и Dubai Marina на юго-западе. Застройка со стороны пляжа исключена регламентом береговой линии.",
        protectedOrientations: [
          "Восток / Северо-Восток (Открытый Персидский залив и рассвет — 100% вечная защита)",
          "Юг / Юго-Запад (Бурдж-Аль-Араб, скайлайн Dubai Marina и лагуна Пальмы — защищено)",
          "Запад (Вид на ветви Palm Jumeirah и внутреннюю акваторию)"
        ],
        threatOrientations: [
          "Соседние малоэтажные курортные участки вдоль полумесяца (боковое соседство; со стороны моря преград нет)"
        ]
      },
      solarExposure: {
        optimalAspect: "Запад и Северо-Запад (Мягкий закатный свет над лагуной Пальмы и комфортный морской бриз)",
        harshAspect: "Восток / Юго-Восток (Яркое утреннее солнце над заливом, эффективно рассеиваемое глубокими изогнутыми консолями Zaha Hadid Architects и зеленью террас)",
        coolingEnergyImpact: "Умеренное (-11% за счёт самозатенения волнообразных балконов и микроклимата каскадных садов)",
        solarHeatGainRating: "Превосходный (Моллированный осветлённый стеклопакет Low-E с солнцезащитой, SHGC 0.20)",
        residentTip: "Юго-западные апартаменты дарят лучшие вечерние виды на подсвеченный Бурдж-Аль-Араб и башни Дубай Марины без прямого утреннего перегрева."
      },
      walkability: {
        score: 54,
        category: "Приватный курортный оазис (ориентирован на шофёра и променад)",
        metroStation: "Станция монорельса Atlantis Aquaventure (Восточный полумесяц)",
        metroDistanceMinutes: 5,
        metroAccessType: "Частный шаттл / прибрежный променад",
        dailyEssentialsOnFoot: "На территории: рестораны Dorchester Collection, клиника долголетия и спа, приватные пляжные кабаны и прогулочные сады; в 5 минутах езды — рестораны Atlantis The Royal и аквапарк Aquaventure."
      }
    }
  },
  "palm-flower": {
    en: {
      viewRadar: {
        riskLevel: "protected",
        status: "Unobstructed 360° West Beach, Ain Dubai & Marina Skyline Vistas",
        assessment: "Positioned directly on the western beachfront edge of the Palm Jumeirah trunk (West Beach), Palm Flower enjoys zero seaward obstruction toward Dubai Marina, Bluewaters Island, and Ain Dubai. With only 11 full-floor mega-penthouses spanning 12 storeys, each residence commands dual-to-quadruple directional vistas across both the open Gulf and the Palm Jumeirah fronds.",
        protectedOrientations: [
          "West / South-West (Ain Dubai, Bluewaters Island & Dubai Marina Skyline - 100% Permanently Protected)",
          "South (Open Arabian Gulf Beachfront Horizon - Permanently Protected)",
          "North (Palm Jumeirah Fronds & Atlantis Crescent Panorama)"
        ],
        threatOrientations: [
          "East (Adjacent mid-rise Palm West Beach plots behind the tower's rear core)"
        ]
      },
      solarExposure: {
        optimalAspect: "North & North-West (Cooler natural light over the Palm fronds and sunset glow toward the open Gulf)",
        harshAspect: "West / South-West (Direct afternoon coastal sun over Bluewaters; tempered by 4-meter deep petal terrace overhangs and triple-laminated Low-E glazing)",
        coolingEnergyImpact: "Low (-15% solar heat rejection via overhanging cantilevered floorplate canopies and SHGC 0.20 glazing)",
        solarHeatGainRating: "Superior (Triple-laminated ultra-clear marine Low-E curtain wall, SHGC 0.20)",
        residentTip: "Because each penthouse spans an entire floorplate, residents can retreat to shaded North-facing salons during late afternoon peak sun while enjoying sunset cocktails on the West infinity pool terrace."
      },
      walkability: {
        score: 82,
        category: "Very Walkable",
        metroStation: "Al Ittihad Park / Nakheel Mall Monorail Station",
        metroDistanceMinutes: 6,
        metroAccessType: "Shaded Boulevard Walk",
        dailyEssentialsOnFoot: "Immediate step-out access to Palm West Beach's 1.6 km beachfront boardwalk, Michelin-grade beach clubs, specialty dining, Al Ittihad Park running track, and Nakheel Mall within a 6-minute walk."
      }
    },
    ru: {
      viewRadar: {
        riskLevel: "protected",
        status: "Панорама 360° на West Beach, Ain Dubai и Дубай Марину",
        assessment: "Расположенный на западной береговой кромке ствола Palm Jumeirah (West Beach), комплекс Palm Flower имеет абсолютно открытый морской горизонт в сторону Дубай Марины, острова Bluewaters и колеса Ain Dubai. Благодаря формату «один пентхаус на этаж», все 11 резиденций обладают круговым обзором на залив и ветви Пальмы.",
        protectedOrientations: [
          "Запад / Юго-Запад (Ain Dubai, остров Bluewaters и скайлайн Dubai Marina — 100% вечная защита)",
          "Юг (Открытый Персидский залив и пляжная линия — вечная защита)",
          "Север (Ветви Пальмы Джумейра и отели полумесяца)"
        ],
        threatOrientations: [
          "Восток (Соседние среднеэтажные комплексы за тыльным ядром башни со стороны ствола Пальмы)"
        ]
      },
      solarExposure: {
        optimalAspect: "Север и Северо-Запад (Мягкий дневной свет над ветвями Пальмы и закаты над заливом)",
        harshAspect: "Запад / Юго-Запад (Прямое послеобеденное солнце со стороны Bluewaters, эффективно отсекаемое 4-метровыми «лепестковыми» козырьками террас)",
        coolingEnergyImpact: "Низкое (-15% теплопритока благодаря глубоким консольным козырькам и стеклу SHGC 0.20)",
        solarHeatGainRating: "Превосходный (Трёхслойный осветлённый морской стеклопакет Low-E, SHGC 0.20)",
        residentTip: "Поскольку каждый пентхаус занимает весь этаж целиком, днём комфортно находиться в северных гостиных в тени, а вечером встречать закат у собственного западного инфинити-бассейна."
      },
      walkability: {
        score: 82,
        category: "Высокая пешеходная доступность",
        metroStation: "Станция монорельса Al Ittihad Park / Nakheel Mall",
        metroDistanceMinutes: 6,
        metroAccessType: "Тротуар вдоль зелёного бульвара",
        dailyEssentialsOnFoot: "Прямой выход на 1,6-километровый променад Palm West Beach с элитными пляжными клубами и ресторанами, 6 минут пешком до бегового парка Al Ittihad Park и торгового центра Nakheel Mall."
      }
    }
  },
  "orla-by-omniyat": {
    "en": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Permanently Protected 270° Peninsula Gulf & Skyline Vistas",
        "assessment": "Occupying a 29,000 sq.m peninsula at the western tip of Palm Jumeirah's Crescent, Orla faces open sea on three sides. Maritime zoning forbids seaward construction, guaranteeing 270-degree Gulf, sunset, and Dubai Marina skyline views from Level 1 upwards.",
        "protectedOrientations": [
          "West / North-West (Open Arabian Gulf Sunset Horizon - 100% Permanently Protected)",
          "South / South-West (Dubai Marina, Ain Dubai & Bluewaters Skyline - Permanently Protected)",
          "East (Calm Palm Lagoon & Fronds)"
        ],
        "threatOrientations": [
          "None seaward (Three-sided waterfront peninsula plot)"
        ]
      },
      "solarExposure": {
        "optimalAspect": "North-West & East (Soft morning light over the Palm Lagoon and breezy Gulf sunset terraces)",
        "harshAspect": "South-West (Direct afternoon coastal sun; tempered by Foster + Partners deep overhanging terraces and SHGC 0.19 glass)",
        "coolingEnergyImpact": "Low (-15% solar heat load via deep stepped cantilevered canopies and Empower District Cooling)",
        "solarHeatGainRating": "Superior (Triple-laminated low-iron acoustic Low-E glazing, SHGC 0.19)",
        "residentTip": "Staggered chevron massing creates sheltered terrace microclimates where residents enjoy late-afternoon breezes without harsh direct glare."
      },
      "walkability": {
        "score": 48,
        "category": "Car-Dependent",
        "metroStation": "Atlantis Aquaventure Monorail Station (West Crescent tip access)",
        "metroDistanceMinutes": 7,
        "metroAccessType": "Private Chauffeur / Dorchester Limousine",
        "dailyEssentialsOnFoot": "Private residents beach club, fine dining, spa, cinema, bowling alley, and yacht pier on-site; 7 minutes by car to Atlantis Aquaventure & Atlantis The Royal restaurants."
      }
    },
    "ru": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Вечная защита панорамы 270° на залив и Дубай Марину с полуострова",
        "assessment": "Занимая полуостров площадью 29 000 кв. м на самой вершине Западного полумесяца Пальмы Джумейра, Orla открыта морю с трёх сторон. Морская застройка вокруг физически невозможна, что гарантирует панораму 270° на залив, закат и Dubai Marina уже с 1 этажа.",
        "protectedOrientations": [
          "Запад / Северо-Запад (Открытый Персидский залив и закат — 100% вечная защита)",
          "Юг / Юго-Запад (Скайлайн Dubai Marina, Ain Dubai и Bluewaters — вечная защита)",
          "Восток (Спокойная внутренняя лагуна Пальмы и ветви острова)"
        ],
        "threatOrientations": [
          "Со стороны моря отсутствуют (полуостровной участок с выходом к воде с трёх сторон)"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Северо-Запад и Восток (Мягкий утренний свет над лагуной и свежие закатные бризы)",
        "harshAspect": "Юго-Запад (Прямое послеобеденное солнце, нейтрализованное глубокими козырьками Foster + Partners и стеклом SHGC 0.19)",
        "coolingEnergyImpact": "Низкое (-15% теплопритока благодаря ступенчатым консолям и центральному охлаждению Empower)",
        "solarHeatGainRating": "Превосходный (Трёхслойный осветлённый стеклопакет Low-E, SHGC 0.19)",
        "residentTip": "Ступенчатая шевронная геометрия башен защищает террасы от прямых бликов, позволяя комфортно отдыхать у личного бассейна даже днём."
      },
      "walkability": {
        "score": 48,
        "category": "Автомобильная зависимость",
        "metroStation": "Станция монорельса Atlantis Aquaventure (Западный полумесяц)",
        "metroDistanceMinutes": 7,
        "metroAccessType": "Частный шаттл / лимузин Dorchester",
        "dailyEssentialsOnFoot": "Закрытый пляжный клуб, рестораны, спа, кинотеатр, боулинг и яхтенный пирс на территории; 7 минут на авто до ресторанов Atlantis The Royal."
      }
    },
    "ar": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "إطلالة بحرية محمية 270 درجة من شبه جزيرة الهلال الغربي",
        "assessment": "تقع أورلا على شبه جزيرة بمساحة 29,000 متر مربع في أقصى غرب نخلة جميرا محاطة بالمياه من ثلاث جهات، مما يضمن عدم وجود أي مبانٍ تحجب الرؤية مستقبلاً.",
        "protectedOrientations": [
          "الغرب / الشمال الغربي (أفق الخليج العربي والغروب — حماية دائمة 100%)",
          "الجنوب / الجنوب الغربي (دبي مارينا وعين دبي — حماية دائمة)",
          "الشرق (بحيرة النخلة الهادئة)"
        ],
        "threatOrientations": [
          "لا توجد عوائق بحرية (شبه جزيرة محاطة بالمياه من ثلاث جهات)"
        ]
      },
      "solarExposure": {
        "optimalAspect": "الشمال الغربي والشرق (إضاءة صباحية لطيفة ونسيم بحري منعش)",
        "harshAspect": "الجنوب الغربي (شمس العصر المباشرة، مخففة بالبروزات العميقة وزجاج SHGC 0.19)",
        "coolingEnergyImpact": "منخفض (-15% بفضل التظليل المعماري وتبريد إمباور)",
        "solarHeatGainRating": "ممتاز (زجاج ثلاثي عازل للحرارة والصوت SHGC 0.19)",
        "residentTip": "التصميم المتدرج يوفر مناطق مظللة مريحة بجانب المسابح الخاصة على التراسات."
      },
      "walkability": {
        "score": 48,
        "category": "يعتمد على السيارة",
        "metroStation": "محطة مونوريل أتلانتس أكوافنتشر",
        "metroDistanceMinutes": 7,
        "metroAccessType": "سائق خاص / ليموزين دورتشستر",
        "dailyEssentialsOnFoot": "نادٍ شاطئي خاص، مطاعم، سبا، سينما، بولينغ ومرسى لليخوت داخل المشروع؛ 7 دقائق بالسيارة إلى أتلانتس ذا رويال."
      }
    },
    "zh": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "半岛三面环海，永久保障270°海湾与天际线视野",
        "assessment": "Orla 独占棕榈岛西新月顶端29,000平方米半岛，三面直面阿拉伯湾，海事规划严禁向海侧开发，确保从首层起即享有270度无遮挡海湾日落与码头全景。",
        "protectedOrientations": [
          "西向 / 西北向（阿拉伯湾开阔海平线与日落 — 100% 永久保护）",
          "南向 / 西南向（迪拜码头、迪拜眼及蓝水岛天际线 — 永久保护）",
          "东向（内湾平静水域与棕榈叶景观）"
        ],
        "threatOrientations": [
          "向海侧无遮挡（三面环海独立半岛地块）"
        ]
      },
      "solarExposure": {
        "optimalAspect": "西北向与东向（清晨柔和采光与傍晚清爽海风）",
        "harshAspect": "西南向（午后海面日照，由福斯特大尺度悬挑遮阳与 SHGC 0.19 玻璃有效隔热）",
        "coolingEnergyImpact": "低（阶梯遮阳挑檐与 Empower 集中供冷降低约15%制冷负荷）",
        "solarHeatGainRating": "卓越（三层超白夹胶低辐射隔音幕墙，SHGC 0.19）",
        "residentTip": "错落退台设计在露台形成微气候遮阴区，午后也能舒适享受私人戏水池。"
      },
      "walkability": {
        "score": 48,
        "category": "依赖私家车出行",
        "metroStation": "Atlantis Aquaventure 单轨车站",
        "metroDistanceMinutes": 7,
        "metroAccessType": "私家专车 / 多切斯特礼宾车队",
        "dailyEssentialsOnFoot": "园区内配私人沙滩俱乐部、餐饮、水疗、影院、保龄球馆及游艇码头；驱车7分钟即达皇家亚特兰蒂斯餐厅群。"
      }
    },
    "de": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Dauerhaft geschützter 270°-Halbinselblick auf Golf und Skyline",
        "assessment": "Auf einer 29.000 m² Halbinsel an der Spitze des West-Halbmonds blickt Orla auf drei Seiten aufs offene Meer — seeseitige Verbauung ist ausgeschlossen.",
        "protectedOrientations": [
          "West / Nordwest (Offener Arabischer Golf & Sonnenuntergang — 100% geschützt)",
          "Süd / Südwest (Dubai Marina, Ain Dubai & Bluewaters — geschützt)",
          "Ost (Ruhige Palmlagune & Wedel)"
        ],
        "threatOrientations": [
          "Keine seeseitigen Sichtblockaden"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Nordwest & Ost (Sanftes Morgenlicht und kühle Abendbrise)",
        "harshAspect": "Südwest (Nachmittagssonne, gedämpft durch tiefe Auskragungen & SHGC 0,19)",
        "coolingEnergyImpact": "Gering (-15% Wärmeeintrag durch gestaffelte Beschattung & Empower)",
        "solarHeatGainRating": "Exzellent (Dreifach-Low-E-Akustikverglasung, SHGC 0,19)",
        "residentTip": "Die gestaffelte Baukörpergeometrie schafft geschützte Mikroklimata auf den privaten Poolterrassen."
      },
      "walkability": {
        "score": 48,
        "category": "Autoabhängig",
        "metroStation": "Atlantis Aquaventure Monorail Station",
        "metroDistanceMinutes": 7,
        "metroAccessType": "Privatchauffeur / Dorchester Limousine",
        "dailyEssentialsOnFoot": "Privater Beach Club, Gastronomie, Spa, Kino, Bowling & Yachtpier vor Ort; 7 Min. per Auto zum Atlantis The Royal."
      }
    },
    "fr": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Vues à 270° protégées à vie depuis la péninsule Ouest",
        "assessment": "Établi sur une péninsule de 29 000 m² à la pointe du croissant Ouest, Orla donne sur la mer sur trois côtés, interdisant toute obstruction future côté golfe.",
        "protectedOrientations": [
          "Ouest / Nord-Ouest (Golfe Persique et couchers de soleil — protégé à 100%)",
          "Sud / Sud-Ouest (Dubai Marina, Ain Dubai & Bluewaters — protégé)",
          "Est (Lagune paisible de Palm Jumeirah)"
        ],
        "threatOrientations": [
          "Aucune obstruction côté mer"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Nord-Ouest & Est (Lumière douce du matin et brises marines)",
        "harshAspect": "Sud-Ouest (Soleil d'après-midi atténué par les débords Foster + Partners et vitrage SHGC 0,19)",
        "coolingEnergyImpact": "Faible (-15% de charge thermique grâce aux terrasses en gradins et à Empower)",
        "solarHeatGainRating": "Supérieur (Triple vitrage acoustique Low-E extra-clair, SHGC 0,19)",
        "residentTip": "La volumétrie en gradins offre des terrasses ombragées agréables autour des bassins privés."
      },
      "walkability": {
        "score": 48,
        "category": "Dépendant de la voiture",
        "metroStation": "Station Monorail Atlantis Aquaventure",
        "metroDistanceMinutes": 7,
        "metroAccessType": "Chauffeur privé / Limousine Dorchester",
        "dailyEssentialsOnFoot": "Beach club privé, restaurants, spa, cinéma, bowling et ponton yacht sur place ; 7 min en voiture d'Atlantis The Royal."
      }
    },
    "it": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Viste a 270° protette per sempre dalla penisola sul Golfo",
        "assessment": "Su una penisola di 29.000 mq alla punta del West Crescent, Orla si affaccia sul mare su tre lati garantendo panorami permanenti dal primo livello.",
        "protectedOrientations": [
          "Ovest / Nord-Ovest (Golfo Persico e tramonti — protetto al 100%)",
          "Sud / Sud-Ovest (Dubai Marina, Ain Dubai & Bluewaters — protetto)",
          "Est (Laguna interna di Palm Jumeirah)"
        ],
        "threatOrientations": [
          "Nessuna ostruzione lato mare"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Nord-Ovest & Est (Luce soffusa del mattino e brezze serali)",
        "harshAspect": "Sud-Ovest (Sole pomeridiano mitigato da profondi aggetti e vetri SHGC 0,19)",
        "coolingEnergyImpact": "Basso (-15% di carico termico con terrazze sfalsate ed Empower)",
        "solarHeatGainRating": "Superiore (Triplo vetro acustico Low-E extra-chiaro, SHGC 0,19)",
        "residentTip": "I volumi sfalsati creano zone d'ombra naturali sulle terrazze con piscina privata."
      },
      "walkability": {
        "score": 48,
        "category": "Dipendente dall'auto",
        "metroStation": "Stazione Monorail Atlantis Aquaventure",
        "metroDistanceMinutes": 7,
        "metroAccessType": "Autista privato / Limousine Dorchester",
        "dailyEssentialsOnFoot": "Beach club privato, ristoranti, spa, cinema, bowling e molo yacht in loco; 7 min d'auto da Atlantis The Royal."
      }
    },
    "tr": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Yarımadadan Kalıcı Olarak Korunan 270° Körfez ve Marina Manzarası",
        "assessment": "Palm Jumeirah Batı Hilali ucundaki 29.000 m²'lik yarımadada üç tarafı denizle çevrili olan Orla, ilk kattan itibaren kesintisiz manzara sunar.",
        "protectedOrientations": [
          "Batı / Kuzeybatı (Açık Basra Körfezi ve gün batımı — %100 korumalı)",
          "Güney / Güneybatı (Dubai Marina, Ain Dubai ve Bluewaters — korumalı)",
          "Doğu (Sakin Palm Lagünü)"
        ],
        "threatOrientations": [
          "Deniz yönünde manzara engeli yok"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Kuzeybatı ve Doğu (Yumuşak sabah ışığı ve serin Körfez esintisi)",
        "harshAspect": "Güneybatı (Öğleden sonra güneşi derin saçaklar ve SHGC 0,19 camla dengelenir)",
        "coolingEnergyImpact": "Düşük (Kademeli gölgeleme ve Empower ile -%15 ısı yükü)",
        "solarHeatGainRating": "Üstün (Üç katmanlı ekstra şeffaf Low-E akustik cam, SHGC 0,19)",
        "residentTip": "Kademeli kule formu, özel teras havuzlarının çevresinde gün boyu gölgeli alanlar oluşturur."
      },
      "walkability": {
        "score": 48,
        "category": "Araç Bağımlı",
        "metroStation": "Atlantis Aquaventure Monorail İstasyonu",
        "metroDistanceMinutes": 7,
        "metroAccessType": "Özel Şoför / Dorchester Limuzin",
        "dailyEssentialsOnFoot": "Tesis içinde özel plaj kulübü, restoranlar, spa, sinema, bowling ve yat iskelesi; Atlantis The Royal'e araçla 7 dakika."
      }
    },
    "hi": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "प्रायद्वीप से स्थायी रूप से सुरक्षित 270° खाड़ी और स्काईलाइन दृश्य",
        "assessment": "वेस्ट क्रिसेंट के सिरे पर 29,000 वर्ग मीटर के प्रायद्वीप पर स्थित ओरला तीन तरफ से खुले समुद्र की ओर है, जिससे भविष्य में कोई दृश्य अवरोध संभव नहीं है।",
        "protectedOrientations": [
          "पश्चिम / उत्तर-पश्चिम (अरब की खाड़ी और सूर्यास्त — 100% सुरक्षित)",
          "दक्षिण / दक्षिण-पश्चिम (दुबई मरीना, ऐन दुबई और ब्लूवॉटर्स — सुरक्षित)",
          "पूर्व (पाम लैगून)"
        ],
        "threatOrientations": [
          "समुद्र की ओर कोई अवरोध नहीं"
        ]
      },
      "solarExposure": {
        "optimalAspect": "उत्तर-पश्चिम और पूर्व (सुबह की हल्की धूप और शीतल समुद्री हवा)",
        "harshAspect": "दक्षिण-पश्चिम (दोपहर की धूप गहरे ओवरहैंग्स और SHGC 0.19 ग्लास से नियंत्रित)",
        "coolingEnergyImpact": "कम (छायादार छतों और Empower कूलिंग से -15% ऊष्मा भार)",
        "solarHeatGainRating": "उत्कृष्ट (ट्रिपल-लैमिनेटेड लो-ई एकॉस्टिक ग्लेज़िंग, SHGC 0.19)",
        "residentTip": "स्टेजर्ड डिज़ाइन के कारण निजी टेरेस पूल के पास दिन भर आरामदायक छाया रहती है।"
      },
      "walkability": {
        "score": 48,
        "category": "कार-निर्भर",
        "metroStation": "अटलांटिस एक्वावेंचर मोनोरेल स्टेशन",
        "metroDistanceMinutes": 7,
        "metroAccessType": "निजी शोफ़र / डोर्चेस्टर लिमोज़ीन",
        "dailyEssentialsOnFoot": "परिसर में निजी बीच क्लब, फाइन डाइनिंग, स्पा, सिनेमा, बॉलिंग और यॉट जेटी; अटलांटिस द रॉयल से 7 मिनट की ड्राइव।"
      }
    },
    "ur": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "جزیرہ نما سے ہمیشہ کے لیے محفوظ 270 ڈگری خلیج اور اسکائی لائن نظارے",
        "assessment": "ویسٹ کریسنٹ کے سرے پر 29,000 مربع میٹر کے جزیرہ نما پر واقع اورلا تین اطراف سے کھلے سمندر سے گھرا ہے، جس سے پہلی منزل سے ہی مستقل نظارہ محفوظ ہے۔",
        "protectedOrientations": [
          "مغرب / شمال مغرب (خلیج عرب اور غروب آفتاب — 100% محفوظ)",
          "جنوب / جنوب مغرب (دبئی مرینا، عین دبئی اور بلیو واٹرز — محفوظ)",
          "مشرق (پام لیگون)"
        ],
        "threatOrientations": [
          "سمندر کی جانب کوئی رکاوٹ نہیں"
        ]
      },
      "solarExposure": {
        "optimalAspect": "شمال مغرب اور مشرق (صبح کی نرم روشنی اور سمندری ہوا)",
        "harshAspect": "جنوب مغرب (دوپہر کی دھوپ گہرے شیڈز اور SHGC 0.19 شیشے سے کنٹرول)",
        "coolingEnergyImpact": "کم (سایہ دار ٹیرسز اور Empower کولنگ سے -15% گرمی)",
        "solarHeatGainRating": "اعلیٰ ترین (ٹرپل لیمینیٹڈ لو-ای اکوسٹک گلیزنگ، SHGC 0.19)",
        "residentTip": "اسٹیگرڈ ڈیزائن کی بدولت نجی ٹیرس پولز کے گرد دن بھر خوشگوار سایہ رہتا ہے۔"
      },
      "walkability": {
        "score": 48,
        "category": "گاڑی پر منحصر",
        "metroStation": "اٹلانٹس ایکواوینچر مونو ریل اسٹیشن",
        "metroDistanceMinutes": 7,
        "metroAccessType": "نجی ڈرائیور / ڈورچیسٹر لیموزین",
        "dailyEssentialsOnFoot": "کمپلیکس میں نجی بیچ کلب، ریسٹورنٹس، سپا، سنیما، بولنگ اور یاٹ جیٹی؛ اٹلانٹس دی رائل سے 7 منٹ کی ڈرائیو۔"
      }
    }
  },
  "ellington-beach-house": {
    "en": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Permanent East Crescent Gulf & Burj Al Arab Horizon Views",
        "assessment": "Set directly on the private beachfront of Palm Jumeirah's East Crescent, Ellington Beach House looks straight out over open Arabian Gulf waters toward Burj Al Arab and Jumeirah coastline on one side, and across the calm inner Palm Lagoon on the other.",
        "protectedOrientations": [
          "East / South-East (Open Arabian Gulf & Burj Al Arab Coastline - 100% Permanently Protected)",
          "West / North-West (Inner Palm Jumeirah Lagoon & Fronds Vista)"
        ],
        "threatOrientations": [
          "Adjacent low-rise Crescent plots laterally; zero seaward obstruction"
        ]
      },
      "solarExposure": {
        "optimalAspect": "West & North-West (Pleasant afternoon lagoon light and evening sea breeze)",
        "harshAspect": "East / South-East (Morning Gulf sunlight shaded by cantilevered yacht-deck balconies and travertine fins)",
        "coolingEnergyImpact": "Low (-12% solar gain via deep horizontal overhangs and SHGC 0.22 glazing)",
        "solarHeatGainRating": "Superior (Double-glazed Low-E marine acoustic sliding glass, SHGC 0.22)",
        "residentTip": "Lagoon-facing West suites stay noticeably cooler in the morning, while Gulf-facing suites enjoy dramatic sunrise light and direct pool-to-beach views."
      },
      "walkability": {
        "score": 50,
        "category": "Somewhat Walkable",
        "metroStation": "Atlantis Aquaventure Monorail Station (East Crescent)",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Car / Taxi Required",
        "dailyEssentialsOnFoot": "On-site 40m infinity pool, private sandy beach, padel court, steam/sauna spa, and clubhouse; 6 minutes by car to Atlantis Aquaventure & Atlantis The Royal fine dining."
      }
    },
    "ru": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Вечная панорама открытого залива и Бурдж-Аль-Араб с Восточного полумесяца",
        "assessment": "Расположенный на первой береговой линии Восточного полумесяца Palm Jumeirah, Ellington Beach House выходит на открытый Персидский залив и силуэт Бурдж-Аль-Араб с одной стороны и на спокойную внутреннюю лагуну Пальмы с другой.",
        "protectedOrientations": [
          "Восток / Юго-Восток (Открытый Персидский залив и Бурдж-Аль-Араб — 100% вечная защита)",
          "Запад / Северо-Запад (Внутренняя лагуна Palm Jumeirah и ветви острова)"
        ],
        "threatOrientations": [
          "Соседние малоэтажные участки полумесяца по бокам; со стороны моря преград нет"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Запад и Северо-Запад (Мягкий послеобеденный свет над лагуной и вечерний морской бриз)",
        "harshAspect": "Восток / Юго-Восток (Утреннее солнце над заливом, затенённое глубокими балконами и рёбрами из травертина)",
        "coolingEnergyImpact": "Низкое (-12% теплопритока благодаря консольным террасам и остеклению SHGC 0.22)",
        "solarHeatGainRating": "Превосходный (Двойное морское акустическое остекление Low-E, SHGC 0.22)",
        "residentTip": "Апартаменты с видом на лагуну прохладнее утром, а восточные лоты дарят рассветы над заливом и вид на 40-метровый бассейн."
      },
      "walkability": {
        "score": 50,
        "category": "Частичная пешеходность (рекомендуется авто)",
        "metroStation": "Станция монорельса Atlantis Aquaventure (Восточный полумесяц)",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Требуется авто / такси",
        "dailyEssentialsOnFoot": "На территории: 40-метровый инфинити-бассейн, частный пляж, падел-корт, спа и клубный лаунж; 6 минут на авто до ресторанов Atlantis The Royal."
      }
    },
    "ar": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "إطلالات دائمة على الخليج وبرج العرب من الهلال الشرقي",
        "assessment": "يقع مباشرة على شاطئ الهلال الشرقي لنخلة جميرا بإطلالة بحرية مفتوحة على الخليج وبرج العرب من جهة وبحيرة النخلة الهادئة من جهة أخرى.",
        "protectedOrientations": [
          "الشرق / الجنوب الشرقي (الخليج العربي وبرج العرب — حماية دائمة 100%)",
          "الغرب / الشمال الغربي (بحيرة نخلة جميرا الداخلية)"
        ],
        "threatOrientations": [
          "لا توجد عوائق بحرية؛ جوار جانبي منخفض الارتفاع"
        ]
      },
      "solarExposure": {
        "optimalAspect": "الغرب والشمال الغربي (إضاءة لطيفة فوق البحيرة ونسيم مسائي)",
        "harshAspect": "الشرق / الجنوب الشرقي (شمس الصباح مظللة بالشرفات الكابولية وزعانف الترافرتين)",
        "coolingEnergyImpact": "منخفض (-12% بفضل التظليل العميق وزجاج SHGC 0.22)",
        "solarHeatGainRating": "ممتاز (زجاج مزدوج عازل للحرارة والصوت SHGC 0.22)",
        "residentTip": "الوحدات المطلة على البحيرة أكثر برودة صباحاً بينما توفر الشرقية إطلالة مباشرة على الشروق والمسبح."
      },
      "walkability": {
        "score": 50,
        "category": "مناسب جزئياً للمشي",
        "metroStation": "محطة مونوريل أتلانتس أكوافنتشر",
        "metroDistanceMinutes": 6,
        "metroAccessType": "سيارة / تاكسي",
        "dailyEssentialsOnFoot": "مسبح 40 م، شاطئ خاص، ملعب بادل وسبا في الموقع؛ 6 دقائق بالسيارة إلى أتلانتس ذا رويال."
      }
    },
    "zh": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "东新月永久保障阿拉伯湾与帆船酒店海平线视野",
        "assessment": "项目坐落于棕榈岛东新月私属沙滩一线，一侧直面阿拉伯湾开阔海域与帆船酒店海岸线，另一侧俯瞰平静的内湾棕榈叶景观。",
        "protectedOrientations": [
          "东向 / 东南向（阿拉伯湾与帆船酒店海岸线 — 100% 永久保护）",
          "西向 / 西北向（棕榈岛内湾及棕榈叶全景）"
        ],
        "threatOrientations": [
          "向海侧无遮挡；两侧为低层度假邻地块"
        ]
      },
      "solarExposure": {
        "optimalAspect": "西向与西北向（柔和午后内湾光线与傍晚海风）",
        "harshAspect": "东向 / 东南向（晨间海面日照由悬挑阳台与石灰华格栅有效遮挡）",
        "coolingEnergyImpact": "低（深挑檐遮阳与 SHGC 0.22 玻璃减少约12%热负荷）",
        "solarHeatGainRating": "卓越（双层Low-E海洋级隔音推拉幕墙，SHGC 0.22）",
        "residentTip": "朝西内湾户型早晨更凉爽，朝东海景户型坐拥海上日出与40米泳池直视景观。"
      },
      "walkability": {
        "score": 50,
        "category": "适度可步行（建议配车）",
        "metroStation": "Atlantis Aquaventure 单轨车站",
        "metroDistanceMinutes": 6,
        "metroAccessType": "需自驾或出租车",
        "dailyEssentialsOnFoot": "社区内即享40米无边泳池、私属沙滩、板式网球场与水疗中心；驱车6分钟直达皇家亚特兰蒂斯餐饮区。"
      }
    },
    "de": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Dauerhafter Blick auf Golf und Burj Al Arab vom Ost-Halbmond",
        "assessment": "Direkt am Privatstrand des Ost-Halbmonds gelegen, blickt das Gebäude frei auf den Arabischen Golf samt Burj Al Arab sowie auf die ruhige Palmlagune.",
        "protectedOrientations": [
          "Ost / Südost (Arabischer Golf & Burj Al Arab — 100% geschützt)",
          "West / Nordwest (Innere Palm Jumeirah Lagune)"
        ],
        "threatOrientations": [
          "Keine seeseitigen Sichtblockaden"
        ]
      },
      "solarExposure": {
        "optimalAspect": "West & Nordwest (Angenehmes Nachmittagslicht & Abendbrise)",
        "harshAspect": "Ost / Südost (Morgensonne durch Kragbalkone & Travertin-Lamellen beschattet)",
        "coolingEnergyImpact": "Gering (-12% Wärmeeintrag mit SHGC 0,22)",
        "solarHeatGainRating": "Exzellent (Doppel-Low-E-Akustikschiebeglas, SHGC 0,22)",
        "residentTip": "Lagunenseitige Einheiten bleiben morgens kühler; Ost-Einheiten bieten Sonnenaufgang und Poolblick."
      },
      "walkability": {
        "score": 50,
        "category": "Eingeschränkt fußläufig",
        "metroStation": "Atlantis Aquaventure Monorail Station",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Auto / Taxi erforderlich",
        "dailyEssentialsOnFoot": "40-m-Pool, Privatstrand, Padel-Court & Spa vor Ort; 6 Min. per Auto zum Atlantis The Royal."
      }
    },
    "fr": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Vues permanentes sur le Golfe et le Burj Al Arab",
        "assessment": "Situé en front de mer sur le croissant Est, Ellington Beach House offre des vues ouvertes sur le golfe Persique et le Burj Al Arab ainsi que sur la lagune.",
        "protectedOrientations": [
          "Est / Sud-Est (Golfe Persique & Burj Al Arab — protégé à 100%)",
          "Ouest / Nord-Ouest (Lagune intérieure de Palm Jumeirah)"
        ],
        "threatOrientations": [
          "Aucune obstruction côté mer"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Ouest & Nord-Ouest (Lumière douce sur la lagune et brise du soir)",
        "harshAspect": "Est / Sud-Est (Soleil matinal atténué par les balcons en porte-à-faux et brise-soleil en travertin)",
        "coolingEnergyImpact": "Faible (-12% de charge solaire avec vitrage SHGC 0,22)",
        "solarHeatGainRating": "Supérieur (Double vitrage coulissant acoustique Low-E, SHGC 0,22)",
        "residentTip": "Les logements côté lagune restent plus frais le matin ; le côté Golfe offre lever du soleil et vue piscine."
      },
      "walkability": {
        "score": 50,
        "category": "Partiellement accessible à pied",
        "metroStation": "Station Monorail Atlantis Aquaventure",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Voiture / Taxi requis",
        "dailyEssentialsOnFoot": "Piscine 40 m, plage privée, padel et spa sur place ; 6 min en voiture d'Atlantis The Royal."
      }
    },
    "it": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Viste permanenti su Golfo e Burj Al Arab dall'East Crescent",
        "assessment": "Direttamente sulla spiaggia dell'East Crescent, gode di viste aperte verso il Burj Al Arab da un lato e sulla tranquilla laguna di Palm Jumeirah dall'altro.",
        "protectedOrientations": [
          "Est / Sud-Est (Golfo Persico & Burj Al Arab — protetto al 100%)",
          "Ovest / Nord-Ovest (Laguna interna di Palm Jumeirah)"
        ],
        "threatOrientations": [
          "Nessuna ostruzione lato mare"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Ovest & Nord-Ovest (Luce pomeridiana morbida e brezza serale)",
        "harshAspect": "Est / Sud-Est (Sole mattutino schermato da balconi a sbalzo e frangisole in travertino)",
        "coolingEnergyImpact": "Basso (-12% di carico solare con vetri SHGC 0,22)",
        "solarHeatGainRating": "Superiore (Doppio vetro scorrevole acustico Low-E, SHGC 0,22)",
        "residentTip": "Gli affacci sulla laguna restano più freschi al mattino; quelli sul Golfo offrono alba e vista piscina."
      },
      "walkability": {
        "score": 50,
        "category": "Parzialmente pedonale",
        "metroStation": "Stazione Monorail Atlantis Aquaventure",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Auto / Taxi necessario",
        "dailyEssentialsOnFoot": "Piscina da 40 m, spiaggia privata, padel e spa in loco; 6 min d'auto da Atlantis The Royal."
      }
    },
    "tr": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Doğu Hilal'den Kalıcı Körfez ve Burj Al Arab Manzarası",
        "assessment": "Doğu Hilal'in özel sahilinde yer alan Ellington Beach House, bir yanda Burj Al Arab ve açık Körfez'e, diğer yanda sakin Palm Lagünü'ne bakar.",
        "protectedOrientations": [
          "Doğu / Güneydoğu (Basra Körfezi ve Burj Al Arab — %100 korumalı)",
          "Batı / Kuzeybatı (Palm Jumeirah İç Lagünü)"
        ],
        "threatOrientations": [
          "Deniz yönünde engel yok"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Batı ve Kuzeybatı (Yumuşak öğleden sonra ışığı ve akşam esintisi)",
        "harshAspect": "Doğu / Güneydoğu (Sabah güneşi konsol balkonlar ve traverten kanatlarla gölgelenir)",
        "coolingEnergyImpact": "Düşük (SHGC 0,22 cam ve gölgelemeyle -%12 ısı yükü)",
        "solarHeatGainRating": "Üstün (Çift camlı Low-E marine akustik sürme cam, SHGC 0,22)",
        "residentTip": "Lagüne bakan daireler sabahları daha serindir; Körfez cephesi gün doğumu ve 40 m havuz manzarası sunar."
      },
      "walkability": {
        "score": 50,
        "category": "Kısmen Yürünebilir",
        "metroStation": "Atlantis Aquaventure Monorail İstasyonu",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Araç / Taksi Gerekli",
        "dailyEssentialsOnFoot": "Tesis içinde 40 m sonsuzluk havuzu, özel plaj, padel kortu ve spa; Atlantis The Royal'e araçla 6 dakika."
      }
    },
    "hi": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "ईस्ट क्रिसेंट से स्थायी खाड़ी और बुर्ज अल अरब क्षितिज दृश्य",
        "assessment": "पाम जुमेराह के ईस्ट क्रिसेंट के निजी समुद्र तट पर स्थित, यह एक तरफ खुले अरब की खाड़ी व बुर्ज अल अरब और दूसरी तरफ शांत पाम लैगून की ओर देखता है।",
        "protectedOrientations": [
          "पूर्व / दक्षिण-पूर्व (अरब की खाड़ी और बुर्ज अल अरब — 100% सुरक्षित)",
          "पश्चिम / उत्तर-पश्चिम (आंतरिक पाम लैगून दृश्य)"
        ],
        "threatOrientations": [
          "समुद्र की ओर कोई अवरोध नहीं"
        ]
      },
      "solarExposure": {
        "optimalAspect": "पश्चिम और उत्तर-पश्चिम (सुखद दोपहर की रोशनी और शाम की समुद्री हवा)",
        "harshAspect": "पूर्व / दक्षिण-पूर्व (सुबह की धूप कैंटिलीवर बालकनी और ट्रैवर्टीन फिन से नियंत्रित)",
        "coolingEnergyImpact": "कम (गहरे ओवरहैंग और SHGC 0.22 ग्लास से -12% ऊष्मा भार)",
        "solarHeatGainRating": "उत्कृष्ट (डबल-ग्लेज़्ड लो-ई मरीन एकॉस्टिक स्लाइडिंग ग्लास, SHGC 0.22)",
        "residentTip": "लैगून की ओर वाले घर सुबह ठंडे रहते हैं, जबकि खाड़ी की ओर वाले सूर्योदय और 40m पूल का दृश्य देते हैं।"
      },
      "walkability": {
        "score": 50,
        "category": "आंशिक रूप से चलने योग्य",
        "metroStation": "अटलांटिस एक्वावेंचर मोनोरेल स्टेशन",
        "metroDistanceMinutes": 6,
        "metroAccessType": "कार / टैक्सी आवश्यक",
        "dailyEssentialsOnFoot": "परिसर में 40m पूल, निजी बीच, पैडल कोर्ट और स्पा; अटलांटिस द रॉयल से 6 मिनट की ड्राइव।"
      }
    },
    "ur": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "مشرقی ہلال سے خلیج اور برج العرب کے مستقل نظارے",
        "assessment": "پام جمیرہ کے مشرقی ہلال کے نجی ساحل پر واقع یہ عمارت ایک طرف کھلی خلیج عرب و برج العرب اور دوسری طرف پرسکون پام لیگون کا نظارہ دیتی ہے۔",
        "protectedOrientations": [
          "مشرق / جنوب مشرق (خلیج عرب اور برج العرب — 100% محفوظ)",
          "مغرب / شمال مغرب (اندرونی پام لیگون)"
        ],
        "threatOrientations": [
          "سمندر کی جانب کوئی رکاوٹ نہیں"
        ]
      },
      "solarExposure": {
        "optimalAspect": "مغرب اور شمال مغرب (خوشگوار روشنی اور شام کی سمندری ہوا)",
        "harshAspect": "مشرق / جنوب مشرق (صبح کی دھوپ بالکونیوں اور ٹراورٹائن شیڈز سے کنٹرول)",
        "coolingEnergyImpact": "کم (SHGC 0.22 شیشے اور شیڈنگ سے -12% گرمی)",
        "solarHeatGainRating": "اعلیٰ ترین (ڈبل گلیزڈ لو-ای میرین اکوسٹک سلائیڈنگ گلاس، SHGC 0.22)",
        "residentTip": "لیگون رخ یونٹس صبح کے وقت زیادہ ٹھنڈے رہتے ہیں جبکہ خلیجی رخ طلوعِ آفتاب اور 40 میٹر پول کا منظر پیش کرتے ہیں۔"
      },
      "walkability": {
        "score": 50,
        "category": "جزوی طور پر پیدل چلنے کے قابل",
        "metroStation": "اٹلانٹس ایکواوینچر مونو ریل اسٹیشن",
        "metroDistanceMinutes": 6,
        "metroAccessType": "گاڑی / ٹیکسی درکار",
        "dailyEssentialsOnFoot": "کمپلیکس میں 40 میٹر انفینٹی پول، نجی ساحل، پیڈل کورٹ اور سپا؛ اٹلانٹس دی رائل سے 6 منٹ کی ڈرائیو۔"
      }
    }
  },
  "serenia-living": {
    "en": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Protected Burj Al Arab, Crescent & Palm Lagoon Panoramas",
        "assessment": "Positioned at the West Crescent gateway of Palm Jumeirah, Serenia Living captures uninterrupted seaward views toward Burj Al Arab and Jumeirah Beach alongside inner Palm Lagoon vistas.",
        "protectedOrientations": [
          "East / North-East (Burj Al Arab & Open Arabian Gulf - 100% Permanently Protected)",
          "South / South-West (Dubai Marina Skyline & Palm Lagoon)"
        ],
        "threatOrientations": [
          "Adjacent low-rise Crescent plots laterally"
        ]
      },
      "solarExposure": {
        "optimalAspect": "North-East & East (Morning sunrise over Burj Al Arab and cooler afternoon shade)",
        "harshAspect": "South-West (Afternoon sun tempered by deep cantilevered terraces and SHGC 0.21 glass)",
        "coolingEnergyImpact": "Low (-13% solar gain via horizontal overhangs and Empower District Cooling)",
        "solarHeatGainRating": "Superior (Double-glazed Low-E marine acoustic curtain wall, SHGC 0.21)",
        "residentTip": "East-facing residences enjoy iconic Burj Al Arab sunrises and stay pleasantly shaded during peak afternoon heat."
      },
      "walkability": {
        "score": 49,
        "category": "Car-Dependent",
        "metroStation": "Atlantis Aquaventure Monorail Station",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Car / Taxi Required",
        "dailyEssentialsOnFoot": "On-site 88m infinity pool, private beach, spa, cinema, and fitness club; 6 minutes by car to Nakheel Mall and Atlantis restaurants."
      }
    },
    "ru": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Защищённая панорама Бурдж-Аль-Араб и лагуны Пальмы",
        "assessment": "Расположенный на въезде на Западный полумесяц Пальмы Джумейра, Serenia Living открывает прямые виды на Бурдж-Аль-Араб и Персидский залив с одной стороны и на лагуну с другой.",
        "protectedOrientations": [
          "Восток / Северо-Восток (Бурдж-Аль-Араб и открытый залив — 100% вечная защита)",
          "Юг / Юго-Запад (Скайлайн Dubai Marina и лагуна Пальмы)"
        ],
        "threatOrientations": [
          "Соседние малоэтажные участки полумесяца по бокам"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Северо-Восток и Восток (Рассветы над Бурдж-Аль-Араб и тень во второй половине дня)",
        "harshAspect": "Юго-Запад (Послеобеденное солнце смягчено глубокими консолями и стеклом SHGC 0.21)",
        "coolingEnergyImpact": "Низкое (-13% теплопритока благодаря козырькам и охлаждению Empower)",
        "solarHeatGainRating": "Превосходный (Двойной морской стеклопакет Low-E, SHGC 0.21)",
        "residentTip": "Восточные резиденции дарят рассветы на фоне Бурдж-Аль-Араб и остаются прохладными в дневной пик."
      },
      "walkability": {
        "score": 49,
        "category": "Автомобильная зависимость",
        "metroStation": "Станция монорельса Atlantis Aquaventure",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Требуется авто / такси",
        "dailyEssentialsOnFoot": "На территории: 88-метровый бассейн, частный пляж, спа, кинотеатр и фитнес-клуб; 6 минут на авто до Nakheel Mall."
      }
    },
    "ar": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "إطلالات محمية على برج العرب وبحيرة النخلة",
        "assessment": "يقع عند مدخل الهلال الغربي لنخلة جميرا بإطلالة مفتوحة نحو برج العرب والخليج العربي من جهة وبحيرة النخلة من جهة أخرى.",
        "protectedOrientations": [
          "الشرق / الشمال الشرقي (برج العرب والخليج العربي — حماية دائمة 100%)",
          "الجنوب / الجنوب الغربي (دبي مارينا وبحيرة النخلة)"
        ],
        "threatOrientations": [
          "جوار جانبي منخفض الارتفاع"
        ]
      },
      "solarExposure": {
        "optimalAspect": "الشمال الشرقي والشرق (شروق الشمس فوق برج العرب وظل مسائي)",
        "harshAspect": "الجنوب الغربي (شمس العصر مخففة بالتراسات العميقة وزجاج SHGC 0.21)",
        "coolingEnergyImpact": "منخفض (-13% بفضل التظليل وتبريد إمباور)",
        "solarHeatGainRating": "ممتاز (زجاج مزدوج Low-E عازل للصوت والحرارة SHGC 0.21)",
        "residentTip": "توفر الوحدات الشرقية شروق الشمس على برج العرب وتظل باردة بعد الظهر."
      },
      "walkability": {
        "score": 49,
        "category": "يعتمد على السيارة",
        "metroStation": "محطة مونوريل أتلانتس أكوافنتشر",
        "metroDistanceMinutes": 6,
        "metroAccessType": "سيارة / تاكسي",
        "dailyEssentialsOnFoot": "مسبح 88 م، شاطئ خاص، سبا، سينما ونادٍ رياضي في الموقع؛ 6 دقائق بالسيارة إلى نخيل مول."
      }
    },
    "zh": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "永久保护帆船酒店与棕榈湾全景视野",
        "assessment": "坐落于棕榈岛西新月门户，一侧直面帆船酒店与开阔阿拉伯湾，另一侧俯瞰内湾景观。",
        "protectedOrientations": [
          "东向 / 东北向（帆船酒店与阿拉伯湾 — 100% 永久保护）",
          "南向 / 西南向（迪拜码头天际线与棕榈湾）"
        ],
        "threatOrientations": [
          "两侧为低层度假邻地块"
        ]
      },
      "solarExposure": {
        "optimalAspect": "东北向与东向（清晨帆船酒店日出，午后阴凉舒适）",
        "harshAspect": "西南向（午后日照由悬挑露台与 SHGC 0.21 玻璃有效隔热）",
        "coolingEnergyImpact": "低（水平挑檐与 Empower 供冷降低约13%热负荷）",
        "solarHeatGainRating": "卓越（双层Low-E海洋级隔音玻璃，SHGC 0.21）",
        "residentTip": "朝东户型坐拥帆船酒店日出景观，且下午室内更为凉爽。"
      },
      "walkability": {
        "score": 49,
        "category": "依赖私家车出行",
        "metroStation": "Atlantis Aquaventure 单轨车站",
        "metroDistanceMinutes": 6,
        "metroAccessType": "需自驾或出租车",
        "dailyEssentialsOnFoot": "社区内享88米无边泳池、私属沙滩、水疗、影院与健身房；驱车6分钟可达 Nakheel Mall。"
      }
    },
    "de": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Geschützter Blick auf Burj Al Arab und Palmlagune",
        "assessment": "Am Eingang des West-Halbmonds gelegen, bietet Serenia Living freien Blick auf das Burj Al Arab und die Palmlagune.",
        "protectedOrientations": [
          "Ost / Nordost (Burj Al Arab & Arabischer Golf — 100% geschützt)",
          "Süd / Südwest (Dubai Marina & Palmlagune)"
        ],
        "threatOrientations": [
          "Seitlich angrenzende niedrige Bebauung"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Nordost & Ost (Sonnenaufgang über dem Burj Al Arab, Nachmittagsschatten)",
        "harshAspect": "Südwest (Nachmittagssonne gedämpft durch Kragterrassen & SHGC 0,21)",
        "coolingEnergyImpact": "Gering (-13% Wärmeeintrag durch Überhänge & Empower)",
        "solarHeatGainRating": "Exzellent (Doppel-Low-E-Akustikverglasung, SHGC 0,21)",
        "residentTip": "Ost-Einheiten genießen den Sonnenaufgang am Burj Al Arab und bleiben nachmittags kühler."
      },
      "walkability": {
        "score": 49,
        "category": "Autoabhängig",
        "metroStation": "Atlantis Aquaventure Monorail Station",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Auto / Taxi erforderlich",
        "dailyEssentialsOnFoot": "88-m-Pool, Privatstrand, Spa, Kino & Fitnessstudio vor Ort; 6 Min. zur Nakheel Mall."
      }
    },
    "fr": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Vues protégées sur le Burj Al Arab et la lagune",
        "assessment": "À l'entrée du croissant Ouest, Serenia Living offre des vues dégagées sur le Burj Al Arab et la lagune de Palm Jumeirah.",
        "protectedOrientations": [
          "Est / Nord-Est (Burj Al Arab & Golfe Persique — protégé à 100%)",
          "Sud / Sud-Ouest (Dubai Marina & Lagune)"
        ],
        "threatOrientations": [
          "Parcelles basses adjacentes latéralement"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Nord-Est & Est (Lever de soleil sur le Burj Al Arab, ombre l'après-midi)",
        "harshAspect": "Sud-Ouest (Soleil d'après-midi atténué par les terrasses et vitrage SHGC 0,21)",
        "coolingEnergyImpact": "Faible (-13% de charge thermique avec Empower)",
        "solarHeatGainRating": "Supérieur (Double vitrage acoustique Low-E marin, SHGC 0,21)",
        "residentTip": "Les unités orientées à l'Est profitent du lever du soleil sur le Burj Al Arab et restent fraîches."
      },
      "walkability": {
        "score": 49,
        "category": "Dépendant de la voiture",
        "metroStation": "Station Monorail Atlantis Aquaventure",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Voiture / Taxi requis",
        "dailyEssentialsOnFoot": "Piscine 88 m, plage privée, spa, cinéma et salle de sport sur place ; 6 min de Nakheel Mall."
      }
    },
    "it": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Viste protette su Burj Al Arab e laguna di Palm",
        "assessment": "All'ingresso del West Crescent, Serenia Living guarda direttamente il Burj Al Arab e la laguna di Palm Jumeirah.",
        "protectedOrientations": [
          "Est / Nord-Est (Burj Al Arab & Golfo Persico — protetto al 100%)",
          "Sud / Sud-Ovest (Dubai Marina & Laguna)"
        ],
        "threatOrientations": [
          "Lotti bassi adiacenti lateralmente"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Nord-Est & Est (Alba sul Burj Al Arab e ombra pomeridiana)",
        "harshAspect": "Sud-Ovest (Sole pomeridiano mitigato da terrazze a sbalzo e vetri SHGC 0,21)",
        "coolingEnergyImpact": "Basso (-13% di carico solare con Empower)",
        "solarHeatGainRating": "Superiore (Doppio vetro acustico Low-E marino, SHGC 0,21)",
        "residentTip": "Le unità a Est godono dell'alba sul Burj Al Arab restando fresche nel pomeriggio."
      },
      "walkability": {
        "score": 49,
        "category": "Dipendente dall'auto",
        "metroStation": "Stazione Monorail Atlantis Aquaventure",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Auto / Taxi necessario",
        "dailyEssentialsOnFoot": "Piscina da 88 m, spiaggia privata, spa, cinema e palestra in loco; 6 min da Nakheel Mall."
      }
    },
    "tr": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "Korunan Burj Al Arab ve Palm Lagünü Manzarası",
        "assessment": "Batı Hilal girişinde yer alan Serenia Living, Burj Al Arab ve Palm Lagünü'ne kesintisiz bakar.",
        "protectedOrientations": [
          "Doğu / Kuzeydoğu (Burj Al Arab & Basra Körfezi — %100 korumalı)",
          "Güney / Güneybatı (Dubai Marina & Palm Lagünü)"
        ],
        "threatOrientations": [
          "Yanlarda alçak katlı komşu parseller"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Kuzeydoğu ve Doğu (Burj Al Arab üzerinde gün doğumu ve öğleden sonra gölgesi)",
        "harshAspect": "Güneybatı (Öğleden sonra güneşi konsollar ve SHGC 0,21 camla dengelenir)",
        "coolingEnergyImpact": "Düşük (Saçaklar ve Empower ile -%13 ısı yükü)",
        "solarHeatGainRating": "Üstün (Çift katmanlı Low-E marine akustik cam, SHGC 0,21)",
        "residentTip": "Doğu cepheli daireler Burj Al Arab gün doğumunu izler ve öğleden sonra serin kalır."
      },
      "walkability": {
        "score": 49,
        "category": "Araç Bağımlı",
        "metroStation": "Atlantis Aquaventure Monorail İstasyonu",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Araç / Taksi Gerekli",
        "dailyEssentialsOnFoot": "Tesis içinde 88 m havuz, özel plaj, spa, sinema ve spor salonu; Nakheel Mall'a 6 dakika."
      }
    },
    "hi": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "सुरक्षित बुर्ज अल अरब और पाम लैगून पैनोरमा",
        "assessment": "पाम जुमेराह के वेस्ट क्रिसेंट प्रवेश पर स्थित, सेरेनिया लिविंग से बुर्ज अल अरब और पाम लैगून के निर्बाध दृश्य दिखते हैं।",
        "protectedOrientations": [
          "पूर्व / उत्तर-पूर्व (बुर्ज अल अरब और अरब की खाड़ी — 100% सुरक्षित)",
          "दक्षिण / दक्षिण-पश्चिम (दुबई मरीना और पाम लैगून)"
        ],
        "threatOrientations": [
          "किनारों पर कम ऊंचाई वाले पड़ोसी प्लॉट"
        ]
      },
      "solarExposure": {
        "optimalAspect": "उत्तर-पूर्व और पूर्व (बुर्ज अल अरब पर सूर्योदय और दोपहर की छाया)",
        "harshAspect": "दक्षिण-पश्चिम (दोपहर की धूप कैंटिलीवर और SHGC 0.21 ग्लास से नियंत्रित)",
        "coolingEnergyImpact": "कम (ओवरहैंग्स और Empower कूलिंग से -13% ऊष्मा भार)",
        "solarHeatGainRating": "उत्कृष्ट (डबल-ग्लेज़्ड लो-ई मरीन एकॉस्टिक ग्लास, SHGC 0.21)",
        "residentTip": "पूर्व-मुखी घर बुर्ज अल अरब पर सूर्योदय का आनंद देते हैं और दोपहर में ठंडे रहते हैं।"
      },
      "walkability": {
        "score": 49,
        "category": "कार-निर्भर",
        "metroStation": "अटलांटिस एक्वावेंचर मोनोरेल स्टेशन",
        "metroDistanceMinutes": 6,
        "metroAccessType": "कार / टैक्सी आवश्यक",
        "dailyEssentialsOnFoot": "परिसर में 88m पूल, निजी बीच, स्पा, सिनेमा और जिम; नखील मॉल से 6 मिनट।"
      }
    },
    "ur": {
      "viewRadar": {
        "riskLevel": "protected",
        "status": "محفوظ برج العرب اور پام لیگون کے نظارے",
        "assessment": "ویسٹ کریسنٹ کے داخلی راستے پر واقع سیرینیا لیونگ سے برج العرب اور پام لیگون کے کھلے نظارے نظر آتے ہیں۔",
        "protectedOrientations": [
          "مشرق / شمال مشرق (برج العرب اور خلیج عرب — 100% محفوظ)",
          "جنوب / جنوب مغرب (دبئی مرینا اور پام لیگون)"
        ],
        "threatOrientations": [
          "اطراف میں کم بلند پڑوسی پلاٹس"
        ]
      },
      "solarExposure": {
        "optimalAspect": "شمال مشرق اور مشرق (برج العرب پر طلوع آفتاب اور دوپہر کا سایہ)",
        "harshAspect": "جنوب مغرب (دوپہر کی دھوپ ٹیرس اور SHGC 0.21 شیشے سے کنٹرول)",
        "coolingEnergyImpact": "کم (شیڈنگ اور Empower کولنگ سے -13% گرمی)",
        "solarHeatGainRating": "اعلیٰ ترین (ڈبل گلیزڈ لو-ای میرین اکوسٹک گلاس، SHGC 0.21)",
        "residentTip": "مشرق رخ یونٹس برج العرب پر طلوعِ آفتاب کا نظارہ دیتے ہیں اور دوپہر کو ٹھنڈے رہتے ہیں۔"
      },
      "walkability": {
        "score": 49,
        "category": "گاڑی پر منحصر",
        "metroStation": "اٹلانٹس ایکواوینچر مونو ریل اسٹیشن",
        "metroDistanceMinutes": 6,
        "metroAccessType": "گاڑی / ٹیکسی درکار",
        "dailyEssentialsOnFoot": "کمپلیکس میں 88 میٹر پول، نجی ساحل، سپا، سنیما اور جم؛ نخیل مال سے 6 منٹ۔"
      }
    }
  },
  "jw-marriott-marquis": {
    "en": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "High-Altitude Canal & Burj Khalifa Skyline Vistas",
        "assessment": "Rising 355 meters above Business Bay and the Dubai Water Canal, upper floors (Levels 35–72) clear surrounding Business Bay towers with sweeping views toward Burj Khalifa and the Gulf.",
        "protectedOrientations": [
          "North / North-West (Burj Khalifa & Downtown Skyline)",
          "South (Dubai Water Canal & Jumeirah Coastline)"
        ],
        "threatOrientations": [
          "Lower levels facing adjacent Business Bay plots"
        ]
      },
      "solarExposure": {
        "optimalAspect": "North & East (Direct Burj Khalifa views with softer morning light)",
        "harshAspect": "West (Afternoon sun off Sheikh Zayed Road, filtered by Low-E solar glazing)",
        "coolingEnergyImpact": "Moderate (Empower District Cooling)",
        "solarHeatGainRating": "High Performance (Double-glazed Low-E solar-reflective curtain wall, SHGC 0.23)",
        "residentTip": "Upper suites above Level 45 offer dramatic sunset views over the Gulf and illuminated Burj Khalifa vistas."
      },
      "walkability": {
        "score": 76,
        "category": "Very Walkable",
        "metroStation": "Business Bay Metro Station",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Open Street Walk",
        "dailyEssentialsOnFoot": "12+ on-site dining venues, Saray Spa, and direct access to the Dubai Water Canal promenade; 6-minute walk to Business Bay Metro."
      }
    },
    "ru": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "Высотная панорама на Водный канал и Бурдж-Халифу",
        "assessment": "Благодаря высоте 355 м верхние этажи (35–72) возвышаются над застройкой Business Bay, открывая виды на Бурдж-Халифу и канал.",
        "protectedOrientations": [
          "Север / Северо-Запад (Бурдж-Халифа и Даунтаун)",
          "Юг (Дубайский водный канал и побережье Джумейры)"
        ],
        "threatOrientations": [
          "Нижние этажи со стороны соседних участков Business Bay"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Север и Восток (Вид на Бурдж-Халифу и мягкий утренний свет)",
        "harshAspect": "Запад (Послеобеденное солнце со стороны Sheikh Zayed Road, отражаемое Low-E стеклом SHGC 0.23)",
        "coolingEnergyImpact": "Умеренное (Районное охлаждение Empower)",
        "solarHeatGainRating": "Высокий (Двойной солнцезащитный стеклопакет Low-E, SHGC 0.23)",
        "residentTip": "Номера выше 45 этажа дарят лучшие закатные панорамы на залив и вечерний Бурдж-Халифа."
      },
      "walkability": {
        "score": 76,
        "category": "Высокая пешеходная доступность",
        "metroStation": "Станция метро Business Bay",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Пешая прогулка по улице",
        "dailyEssentialsOnFoot": "12+ ресторанов и Saray Spa на территории, прямой выход к набережной Дубайского канала и 6 минут пешком до метро."
      }
    },
    "ar": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "إطلالات شاهقة على القناة وبرج خليفة",
        "assessment": "بارتفاع 355 م، تتجاوز الطوابق العليا مباني الخليج التجاري بإطلالات على برج خليفة.",
        "protectedOrientations": [
          "الشمال (برج خليفة)",
          "الجنوب (قناة دبي المائية)"
        ],
        "threatOrientations": [
          "الطوابق المنخفضة المجاورة"
        ]
      },
      "solarExposure": {
        "optimalAspect": "الشمال والشرق",
        "harshAspect": "الغرب",
        "coolingEnergyImpact": "معتدل (إمباور)",
        "solarHeatGainRating": "عالي الأداء (SHGC 0.23)",
        "residentTip": "الطوابق فوق 45 توفر إطلالات رائعة على الغروب وبرج خليفة."
      },
      "walkability": {
        "score": 76,
        "category": "مناسب جداً للمشي اليومي",
        "metroStation": "محطة مترو الخليج التجاري",
        "metroDistanceMinutes": 6,
        "metroAccessType": "مشي في الشارع",
        "dailyEssentialsOnFoot": "12+ مطعماً وممشى قناة دبي؛ 6 دقائق سيراً إلى المترو."
      }
    },
    "zh": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "迪拜水运河与哈利法塔高空全景",
        "assessment": "355米高度使35至72层跃过商务港建筑群，直望哈利法塔与水运河。",
        "protectedOrientations": [
          "北向（哈利法塔天际线）",
          "南向（迪拜水运河）"
        ],
        "threatOrientations": [
          "低区邻接商务港地块"
        ]
      },
      "solarExposure": {
        "optimalAspect": "北向与东向",
        "harshAspect": "西向",
        "coolingEnergyImpact": "中等（Empower集中供冷）",
        "solarHeatGainRating": "高性能（SHGC 0.23）",
        "residentTip": "45层以上套房兼顾海湾日落与哈利法塔夜景。"
      },
      "walkability": {
        "score": 76,
        "category": "非常适合步行",
        "metroStation": "Business Bay 地铁站",
        "metroDistanceMinutes": 6,
        "metroAccessType": "露天街道步行",
        "dailyEssentialsOnFoot": "酒店内12+餐厅、水疗及运河步道；步行6分钟达地铁站。"
      }
    },
    "de": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "Hochhausblick auf Kanal und Burj Khalifa",
        "assessment": "Mit 355 m überragen die oberen Etagen Business Bay.",
        "protectedOrientations": [
          "Nord (Burj Khalifa)",
          "Süd (Dubai Water Canal)"
        ],
        "threatOrientations": [
          "Untere Etagen zu Nachbargrundstücken"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Nord & Ost",
        "harshAspect": "West",
        "coolingEnergyImpact": "Moderat (Empower)",
        "solarHeatGainRating": "Hochleistungs-Low-E (SHGC 0,23)",
        "residentTip": "Suiten ab Etage 45 bieten spektakuläre Sonnenuntergänge."
      },
      "walkability": {
        "score": 76,
        "category": "Sehr fußläufig",
        "metroStation": "Business Bay Metro Station",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Offener Straßenweg",
        "dailyEssentialsOnFoot": "12+ Restaurants, Saray Spa, Kanalpromenade und 6 Min. zur Metro."
      }
    },
    "fr": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "Vues aériennes sur le Canal et Burj Khalifa",
        "assessment": "À 355 m, les étages supérieurs dominent Business Bay.",
        "protectedOrientations": [
          "Nord (Burj Khalifa)",
          "Sud (Dubai Water Canal)"
        ],
        "threatOrientations": [
          "Étages inférieurs"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Nord & Est",
        "harshAspect": "Ouest",
        "coolingEnergyImpact": "Modéré (Empower)",
        "solarHeatGainRating": "Haute performance (SHGC 0,23)",
        "residentTip": "Au-dessus du 45e étage, couchers de soleil sur le Golfe."
      },
      "walkability": {
        "score": 76,
        "category": "Très accessible à pied",
        "metroStation": "Station Métro Business Bay",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Marche en rue ouverte",
        "dailyEssentialsOnFoot": "12+ restaurants, spa, promenade du canal et 6 min du métro."
      }
    },
    "it": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "Viste ad alta quota su Canale e Burj Khalifa",
        "assessment": "Con 355 m i piani alti svettano su Business Bay.",
        "protectedOrientations": [
          "Nord (Burj Khalifa)",
          "Sud (Dubai Water Canal)"
        ],
        "threatOrientations": [
          "Piani bassi"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Nord & Est",
        "harshAspect": "Ovest",
        "coolingEnergyImpact": "Moderato (Empower)",
        "solarHeatGainRating": "Alta efficienza (SHGC 0,23)",
        "residentTip": "Sopra il 45° piano tramonti spettacolari sul Golfo."
      },
      "walkability": {
        "score": 76,
        "category": "Molto pedonale",
        "metroStation": "Metro Business Bay",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Percorso pedonale",
        "dailyEssentialsOnFoot": "12+ ristoranti, spa, lungocanale e 6 min dalla metro."
      }
    },
    "tr": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "Yüksek İrtifa Kanal ve Burj Khalifa Manzarası",
        "assessment": "355 m yükseklikle üst katlar Business Bay'i aşar.",
        "protectedOrientations": [
          "Kuzey (Burj Khalifa)",
          "Güney (Dubai Su Kanalı)"
        ],
        "threatOrientations": [
          "Alt katlar"
        ]
      },
      "solarExposure": {
        "optimalAspect": "Kuzey ve Doğu",
        "harshAspect": "Batı",
        "coolingEnergyImpact": "Orta (Empower)",
        "solarHeatGainRating": "Yüksek Performans (SHGC 0,23)",
        "residentTip": "45. kat üzeri gün batımı ve Burj Khalifa manzarası sunar."
      },
      "walkability": {
        "score": 76,
        "category": "Yürümeye Çok Uygun",
        "metroStation": "Business Bay Metro İstasyonu",
        "metroDistanceMinutes": 6,
        "metroAccessType": "Açık Cadde Yürüyüşü",
        "dailyEssentialsOnFoot": "12+ restoran, spa, kanal yürüyüş yolu ve metroya 6 dk."
      }
    },
    "hi": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "ऊंचाई से कैनाल और बुर्ज खलीफा के दृश्य",
        "assessment": "355 मी की ऊंचाई के साथ ऊपरी मंजिलें बिजनेस बे से ऊपर उठती हैं।",
        "protectedOrientations": [
          "उत्तर (बुर्ज खलीफा)",
          "दक्षिण (दुबई वाटर कैनाल)"
        ],
        "threatOrientations": [
          "निचली मंजिलें"
        ]
      },
      "solarExposure": {
        "optimalAspect": "उत्तर और पूर्व",
        "harshAspect": "पश्चिम",
        "coolingEnergyImpact": "मध्यम (Empower)",
        "solarHeatGainRating": "उच्च प्रदर्शन (SHGC 0.23)",
        "residentTip": "लेवल 45 से ऊपर सूर्यास्त और बुर्ज खलीफा के दृश्य दिखते हैं।"
      },
      "walkability": {
        "score": 76,
        "category": "चलने के लिए बहुत उपयुक्त",
        "metroStation": "बिजनेस बे मेट्रो स्टेशन",
        "metroDistanceMinutes": 6,
        "metroAccessType": "खुली सड़क पर पैदल",
        "dailyEssentialsOnFoot": "12+ रेस्तरां, स्पा, कैनाल प्रोमेनेड और मेट्रो से 6 मिनट।"
      }
    },
    "ur": {
      "viewRadar": {
        "riskLevel": "low",
        "status": "بلندی سے کینال اور برج خلیفہ کے نظارے",
        "assessment": "355 میٹر بلندی کے ساتھ اوپری منزلیں بزنس بے سے بلند ہیں۔",
        "protectedOrientations": [
          "شمال (برج خلیفہ)",
          "جنوب (دبئی واٹر کینال)"
        ],
        "threatOrientations": [
          "نچلی منزلیں"
        ]
      },
      "solarExposure": {
        "optimalAspect": "شمال اور مشرق",
        "harshAspect": "مغرب",
        "coolingEnergyImpact": "معتدل (Empower)",
        "solarHeatGainRating": "اعلیٰ کارکردگی (SHGC 0.23)",
        "residentTip": "لیول 45 سے اوپر غروب آفتاب اور برج خلیفہ کے نظارے ملتے ہیں۔"
      },
      "walkability": {
        "score": 76,
        "category": "پیدل چلنے کے لیے بہترین",
        "metroStation": "بزنس بے میٹرو اسٹیشن",
        "metroDistanceMinutes": 6,
        "metroAccessType": "کھلی سڑک پر پیدل",
        "dailyEssentialsOnFoot": "12+ ریسٹورنٹس، سپا، کینال پرومینیڈ اور میٹرو سے 6 منٹ۔"
      }
    }
  }
};

// District View Fallback Data for all 10 languages
export function getLocalizedDistrictViewFallback(
  building: Building,
  lang: LanguageCode,
  labels: { riskProtected: string; riskLow: string; riskModerate: string; riskHigh: string }
): {
  riskLevel: "protected" | "low" | "moderate" | "high";
  status: string;
  assessment: string;
  protectedOrientations: string[];
  threatOrientations: string[];
} {
  const isMegatall = building.heightMeters >= 450;
  const isSupertall = building.heightMeters >= 300 && building.heightMeters < 450;

  if (building.districtSlug === "downtown-dubai") {
    if (isMegatall || building.heightMeters > 350) {
      const assessments: Record<LanguageCode, string> = {
        en: `Standing at an official height of ${building.heightMeters} m, the upper tiers soar clear above Downtown's mid-rise canopy, preserving sovereign views over Burj Khalifa and the Gulf horizon.`,
        ru: `Благодаря высоте ${building.heightMeters} м верхние уровни башни возвышаются над плотным массивом Даунтауна, обеспечивая защищенный 360-градусный обзор на Бурдж-Халифу и Персидский залив.`,
        ar: `بارتفاع رسمي يبلغ ${building.heightMeters} م، تعلو الطوابق العليا فوق الأبراج المتوسطة في داون تاون دبي، مما يحافظ على إطلالات بانورامية سيادية لبرج خليفة وأفق الخليج.`,
        zh: `凭借 ${building.heightMeters} 米的官方物理高度，中高层直插云霄，完全跃过市中心中低密度建筑群，永久俯瞰哈利法塔与海湾天际线。`,
        de: `Mit einer Höhe von ${building.heightMeters} m ragen die oberen Etagen weit über die mittelhohe Bebauung von Downtown hinaus und sichern unverbaubare Blicke auf den Burj Khalifa und den Golf.`,
        fr: `S'élevant à ${building.heightMeters} m, les étages supérieurs dominent Downtown et préservent une vue imprenable sur le Burj Khalifa et le Golfe.`,
        it: `Con un'altezza ufficiale di ${building.heightMeters} m, i livelli superiori svettano sopra il tessuto urbano di Downtown, garantendo viste privilegiate su Burj Khalifa e Golfo.`,
        tr: `${building.heightMeters} metrelik resmi yüksekliği ile üst katlar Downtown kulelerini aşarak Burj Khalifa ve Körfez ufku üzerinde açık manzara sunar.`,
        hi: `${building.heightMeters} मीटर की आधिकारिक ऊंचाई के साथ, ऊपरी स्तर डाउनटाउन के ऊपर उठते हैं, जो बुर्ज खलीफा और खाड़ी के क्षितिज पर उत्कृष्ट दृश्य संरक्षित करते हैं।`,
        ur: `${building.heightMeters} میٹر کی بلندی کے ساتھ، اوپری منزلیں ڈاون ٹاون کی عمارات سے بلند ہو کر برج خلیفہ اور خلیجی افق کا شاندار نظارہ فراہم کرتی ہیں۔`
      };
      const protectedO: Record<LanguageCode, string[]> = {
        en: ["West / North-West (Burj Khalifa & Sea Horizon)", "South (Dubai Canal & Ras Al Khor Sanctuary)"],
        ru: ["Запад / Северо-Запад (Панорама Бурдж-Халифы и залива)", "Юг (Дубайский канал и заповедник Рас-аль-Хор)"],
        ar: ["الغرب / الشمال الغربي (برج خليفة وأفق البحر)", "الجنوب (قناة دبي ومحمية رأس الخور)"],
        zh: ["西向/西北向（哈利法塔与海平线全景）", "南向（迪拜水运运河与拉斯海尔火烈鸟保护区）"],
        de: ["West / Nordwest (Burj Khalifa & Meereshorizont)", "Süd (Dubai-Kanal & Ras Al Khor Schutzgebiet)"],
        fr: ["Ouest / Nord-Ouest (Burj Khalifa & Horizon Marin)", "Sud (Canal de Dubaï & Réserve de Ras Al Khor)"],
        it: ["Ovest / Nord-Ovest (Burj Khalifa e orizzonte marino)", "Sud (Canale di Dubai e Riserva Ras Al Khor)"],
        tr: ["Batı / Kuzeybatı (Burj Khalifa ve Deniz Ufku)", "Güney (Dubai Kanalı ve Ras Al Khor Koruma Alanı)"],
        hi: ["पश्चिम / उत्तर-पश्चिम (बुर्ज खलीफा और समुद्र क्षितिज)", "दक्षिण (दुबई नहर और रस अल खोर अभयारण्य)"],
        ur: ["مغرب / شمال مغرب (برج خلیفہ اور سمندری افق)", "جنوب (دبئی کینال اور راس الخور پناہ گاہ)"]
      };
      const threatO: Record<LanguageCode, string[]> = {
        en: ["East (Internal Downtown mid-rise cluster below level 30)"],
        ru: ["Восток (Внутренние кварталы Даунтауна ниже 30 этажа)"],
        ar: ["الشرق (كثافة داون تاون الداخلية أدنى من الطابق 30)"],
        zh: ["东向（30层以下朝向市中心中密建筑组团）"],
        de: ["Ost (Innerstädtischer Cluster unterhalb von Ebene 30)"],
        fr: ["Est (Cluster intérieur de Downtown sous le niveau 30)"],
        it: ["Est (Cluster interno di Downtown sotto il 30° piano)"],
        tr: ["Doğu (30. katın altındaki Downtown iç kuleleri)"],
        hi: ["पूर्व (30वें स्तर से नीचे डाउनटाउन आंतरिक क्लस्टर)"],
        ur: ["مشرق (منزل 30 سے نیچے ڈاون ٹاون کا اندرونی کلسٹر)"]
      };
      return {
        riskLevel: "protected",
        status: labels.riskProtected,
        assessment: assessments[lang] || assessments.en,
        protectedOrientations: protectedO[lang] || protectedO.en,
        threatOrientations: threatO[lang] || threatO.en
      };
    } else {
      const assessments: Record<LanguageCode, string> = {
        en: "Situated within Downtown's dense urban fabric. Horizon facing open boulevards is protected, but lateral sightlines depend heavily on unit tier selection.",
        ru: "В окружении плотной застройки бульвара Даунтауна. Ракурсы в сторону открытых площадей защищены, однако боковые виды на соседние участки зависят от высоты выбранного этажа.",
        ar: "يقع ضمن النسيج العمراني الكثيف لداون تاون دبي. الإطلالات نحو البوليفارد المفتوح محمية، بينما تعتمد خطوط الرؤية الجانبية على الطابق المختار.",
        zh: "位于迪拜市中心核心密集建筑网格内。朝向城市林荫大道的主采光面受永久保护，但侧翼视线取决于所选户型的具体楼层高度。",
        de: "Eingebettet in das dichte Gefüge von Downtown. Blickachsen zu den Boulevards sind geschützt, seitliche Sichten hängen von der Etagenwahl ab.",
        fr: "Situé au cœur de la densité urbaine de Downtown. La perspective sur le boulevard est préservée, mais les vues latérales dépendent de l'étage.",
        it: "Posizionato nel cuore urbano di Downtown. La vista sul viale è tutelata, mentre le visuali laterali variano in base al piano scelto.",
        tr: "Downtown'ın yoğun kent dokusunda yer alır. Bulvara bakan cepheler korumalıdır, ancak yan açılar seçilen kata bağlıdır.",
        hi: "डाउनटाउन के शहरी क्षेत्र में स्थित। बुलेवार्ड का दृश्य सुरक्षित है, लेकिन पार्श्व दृश्य मंजिल चयन पर निर्भर करते हैं।",
        ur: "ڈاون ٹاون کے مرکزی علاقے میں واقع۔ کھلے بلیوارڈ کا نظارہ محفوظ ہے، جبکہ سائیڈ کا منظر منتخب منزل پر منحصر ہے۔"
      };
      const protectedO: Record<LanguageCode, string[]> = {
        en: ["Boulevard Frontage Aspect"],
        ru: ["Фасад на центральный бульвар"],
        ar: ["واجهة البوليفارد الرئيسية"],
        zh: ["市中心环形林荫大道一线景观面"],
        de: ["Hauptboulevard-Front"],
        fr: ["Façade principale sur le boulevard"],
        it: ["Fronte principale sul viale"],
        tr: ["Bulvar Ön Cephe Görünümü"],
        hi: ["बुलेवार्ड फ्रंटलाइन दृश्य"],
        ur: ["مرکزی بلیوارڈ فرنٹ ویو"]
      };
      const threatO: Record<LanguageCode, string[]> = {
        en: ["Lateral views (Adjacent towers at 60-90m proximity)"],
        ru: ["Боковые ракурсы (соседние высотки на расстоянии 60-90 м)"],
        ar: ["إطلالات جانبية (أبراج مجاورة على بعد 60-90 متراً)"],
        zh: ["侧向视线（60-90米间距内相邻建筑楼座）"],
        de: ["Seitliche Blickachsen (Nachbartürme in 60-90 m Entfernung)"],
        fr: ["Vues latérales (Tours adjacentes à 60-90 m)"],
        it: ["Viste laterali (Torri vicine a 60-90 m di distanza)"],
        tr: ["Yan açılar (60-90 m mesafedeki komşu kuleler)"],
        hi: ["पार्श्व दृश्य (60-90 मीटर निकटता पर आस-पास के टावर)"],
        ur: ["سائیڈ ویوز (60 تا 90 میٹر فاصلے پر قریبی ٹاورز)"]
      };
      return {
        riskLevel: "moderate",
        status: labels.riskModerate,
        assessment: assessments[lang] || assessments.en,
        protectedOrientations: protectedO[lang] || protectedO.en,
        threatOrientations: threatO[lang] || threatO.en
      };
    }
  } else if (building.districtSlug === "dubai-marina") {
    if (building.name.toLowerCase().includes("beach") || building.name.toLowerCase().includes("gate") || isSupertall) {
      const assessments: Record<LanguageCode, string> = {
        en: "Strategic positioning within Dubai Marina guarantees resilient sightlines toward the yacht channel and Palm Jumeirah.",
        ru: "Расположение в первой или второй линии Дубай Марина обеспечивает устойчивый вид на гавань для яхт и остров Пальма Джумейра.",
        ar: "الموقع الاستراتيجي في الصفوف الأولى لدبي مارينا يضمن خطوط رؤية دائمة ومستقرة نحو قناة اليخوت ونخلة جميرا.",
        zh: "地处迪拜游艇港前沿一线/二线战略要位，确保朝向主航道与朱美拉棕榈岛的开阔水景经久不变。",
        de: "Die erstklassige Lage in der Dubai Marina garantiert unverbaubare Sichtachsen zum Yachtkanal und zur Palm Jumeirah.",
        fr: "La situation privilégiée au bord de la marina garantit des perspectives dégagées vers le chenal nautique et Palm Jumeirah.",
        it: "La posizione strategica a Dubai Marina garantisce linee visive stabili verso il canale degli yacht e Palm Jumeirah.",
        tr: "Dubai Marina'daki stratejik konum, yat kanalına ve Palm Jumeirah'a kesintisiz bakış sağlar.",
        hi: "दुबई मरीना में रणनीतिक स्थिति यॉट चैनल और पाम जुमेराह की ओर निरंतर खुला दृश्य सुनिश्चित करती है।",
        ur: "دبئی مرینا میں بہترین لوکیشن یاٹ چینل اور پام جمیرہ کی طرف مستقل شاندار نظارے کی ضمانت دیتی ہے۔"
      };
      const protectedO: Record<LanguageCode, string[]> = {
        en: ["North-West (Palm Jumeirah & Marina Entrance)", "South-West (Yacht basin waterway)"],
        ru: ["Северо-Запад (Пальма Джумейра и вход в Марину)", "Юго-Запад (Водная гладь яхтенного бассейна)"],
        ar: ["الشمال الغربي (نخلة جميرا ومدخل المارينا)", "الجنوب الغربي (قناة حوض اليخوت)"],
        zh: ["西北向（朱美拉棕榈岛与游艇港主出海口）", "西南向（游艇港主泊位内湾阔水）"],
        de: ["Nordwest (Palm Jumeirah & Marina-Eingang)", "Südwest (Yachthafen-Wasserbecken)"],
        fr: ["Nord-Ouest (Palm Jumeirah & Entrée de la Marina)", "Sud-Ouest (Plan d'eau des yachts)"],
        it: ["Nord-Ovest (Palm Jumeirah e ingresso Marina)", "Sud-Ovest (Canale del porto turistico)"],
        tr: ["Kuzeybatı (Palm Jumeirah ve Marina Girişi)", "Güneybatı (Yat havzası su yolu)"],
        hi: ["उत्तर-पश्चिम (पाम जुमेराह और मरीना प्रवेश द्वार)", "दक्षिण-पश्चिम (यॉट बेसिन जलमार्ग)"],
        ur: ["شمال مغرب (پام جمیرہ اور مرینا داخلی راستہ)", "جنوب مغرب (یاٹ بیسن کا خوبصورت پانی)"]
      };
      const threatO: Record<LanguageCode, string[]> = {
        en: ["East (Dense cluster along Sheikh Zayed Road)"],
        ru: ["Восток (Плотная линия башен вдоль Sheikh Zayed Road)"],
        ar: ["الشرق (كثافة الأبراج المحاذية لشارع الشيخ زايد)"],
        zh: ["东向（靠近谢赫扎耶德路的高密摩天塔楼群）"],
        de: ["Ost (Dichter Hochhausgürtel an der Sheikh Zayed Road)"],
        fr: ["Est (Densité le long de Sheikh Zayed Road)"],
        it: ["Est (Fitta cortina lungo Sheikh Zayed Road)"],
        tr: ["Doğu (Sheikh Zayed Road boyunca uzanan yoğun kule hattı)"],
        hi: ["पूर्व (शेख जायद रोड के किनारे सघन टावर क्लस्टर)"],
        ur: ["مشرق (شیخ زاید روڈ پر قریبی اونچے ٹاورز کا جھنڈ)"]
      };
      return {
        riskLevel: "low",
        status: labels.riskLow,
        assessment: assessments[lang] || assessments.en,
        protectedOrientations: protectedO[lang] || protectedO.en,
        threatOrientations: threatO[lang] || threatO.en
      };
    } else {
      const assessments: Record<LanguageCode, string> = {
        en: "Located within Marina's high-density cluster. Units above level 25 are recommended to clear adjacent podiums and maximize water views.",
        ru: "Внутри плотного кластера Марины. Рекомендуются апартаменты выше 25 этажа для гарантированного выхода на водный горизонт.",
        ar: "يقع داخل مجمع الأبراج عالي الكثافة في المارينا. يُنصح بالطوابق فوق 25 لتجاوز مباني البوديوم والاستمتاع بإطلالات مائية كاملة.",
        zh: "位于游艇港高密建筑组团内。强烈建议优选25层以上中高楼层，以完全避开邻近裙楼并实现最佳开阔水景体验。",
        de: "Im dichten Cluster der Marina gelegen. Wohnungen ab Ebene 25 werden empfohlen, um benachbarte Podien zu überragen und Wasserblicke zu sichern.",
        fr: "Situé au sein du cluster dense de la Marina. Les étages au-dessus du niveau 25 sont recommandés pour dégager la vue sur l'eau.",
        it: "Nel denso cluster di Dubai Marina. Si consigliano piani superiori al 25° per superare i podi adiacenti e massimizzare la vista sull'acqua.",
        tr: "Marina'nın yoğun kule bölgesinde yer alır. Komşu podyumları aşmak ve su manzarasını yakalamak için 25. kat üzeri önerilir.",
        hi: "मरीना के घने क्लस्टर के भीतर स्थित। आस-पास के पोडियम से बचने और पानी के दृश्य का आनंद लेने के लिए स्तर 25 से ऊपर की इकाइयों की सिफारिश की जाती है।",
        ur: "مرینا کے پرہجوم کلسٹر میں واقع۔ قریبی پوڈیمز سے اوپر نکلنے اور پانی کا نظارہ حاصل کرنے کے لیے 25ویں منزل سے اوپر اپارٹمنٹ تجویز کیا جاتا ہے۔"
      };
      const protectedO: Record<LanguageCode, string[]> = {
        en: ["Marina Promenade Waterfront Aspect"],
        ru: ["Вид на набережную Марина Променад"],
        ar: ["إطلالة الواجهة المائية لممشى المارينا"],
        zh: ["游艇港亲水滨海长廊一线水景"],
        de: ["Blick auf die Marina-Promenade"],
        fr: ["Perspective sur la promenade de la Marina"],
        it: ["Fronte passeggiata di Dubai Marina"],
        tr: ["Marina Gezinti Yolu Sahil Manzarası"],
        hi: ["मरीना प्रोमेनेड वॉटरफ्रंट दृश्य"],
        ur: ["مرینا واٹر فرنٹ پرومینیڈ کا نظارہ"]
      };
      const threatO: Record<LanguageCode, string[]> = {
        en: ["East/rear facades facing neighboring residential towers"],
        ru: ["Восточные и тыловые фасады на соседние башни"],
        ar: ["الواجهات الشرقية والخلفية المطلة على أبراج سكنية مجاورة"],
        zh: ["东向及后侧立面正对邻近高层住宅楼座"],
        de: ["Östliche und rückwärtige Fassaden blicken auf Nachbartürme"],
        fr: ["Façades arrière et Est face aux résidences voisines"],
        it: ["Facciate posteriori ed orientali verso torri residenziali adiacenti"],
        tr: ["Komşu konut kulelerine bakan doğu/arka cepheler"],
        hi: ["पड़ोसी आवासीय टावरों का सामना करने वाले पूर्वी/पीछे के अग्रभाग"],
        ur: ["مشرقی اور پچھلے فساڈز کا رخ قریبی رہائشی ٹاورز کی طرف"]
      };
      return {
        riskLevel: "moderate",
        status: labels.riskModerate,
        assessment: assessments[lang] || assessments.en,
        protectedOrientations: protectedO[lang] || protectedO.en,
        threatOrientations: threatO[lang] || threatO.en
      };
    }
  } else if (building.districtSlug === "palm-jumeirah") {
    const assessments: Record<LanguageCode, string> = {
      en: "Prime island topography guarantees permanently unblockable panoramic views of the Arabian Gulf or inner frond lagoon. Offshore high-rise construction is strictly prohibited.",
      ru: "Островное расположение на Пальме гарантирует 100% неперекрываемый вид на Персидский залив или внутреннюю лагуну. Строительство новых высоток в море перед фасадом исключено.",
      ar: "الموقع الاستثنائي في جزيرة نخلة جميرا يضمن إطلالات بانورامية محمية بالكامل على الخليج العربي أو اللاغون الداخلي مع حظر تام لأي بناء أمامي في البحر.",
      zh: "朱美拉棕榈岛独特的离岸海岛地理格局，赋予其面向阿拉伯湾与内湾潟湖永久不可阻挡的视野。海上严禁任何高层开发建设。",
      de: "Die exklusive Insellage auf der Palm Jumeirah garantiert dauerhaft unverbaubare Ausblicke auf den Arabischen Golf oder die Lagune.",
      fr: "La topographie insulaire sur Palm Jumeirah garantit des vues imprenables sur le golfe Persique ou le lagon intérieur. Toute construction marine est strictement interdite.",
      it: "La posizione insulare su Palm Jumeirah assicura visuali panoramiche per sempre libere sul Golfo Arabico o sulla laguna interna.",
      tr: "Palm Jumeirah'taki ada konumu, Basra Körfezi veya iç lagüne kalıcı olarak kapanmaz panoramik manzara sağlar.",
      hi: "पाम जुमेराह पर द्वीप की प्रमुख स्थिति अरब की खाड़ी या आंतरिक लैगून के स्थायी रूप से अबाधित दृश्य की गारंटी देती है।",
      ur: "پام جمیرہ کی جزیرہ نما لوکیشن خلیج عرب یا اندرونی لیگون کے 100 فیصد مستقل محفوظ نظارے کی ضامن ہے۔"
    };
    const protectedO: Record<LanguageCode, string[]> = {
      en: ["Open Arabian Gulf (100% Permanently Protected)", "Dubai Mainland Skyline Silhouette"],
      ru: ["Морской горизонт (Персидский залив — навсегда защищен)", "Панорама на материковый скайлайн Дубая"],
      ar: ["مياه الخليج العربي المفتوحة (محمية 100% إلى الأبد)", "أفق البر الرئيسي لمدينة دبي"],
      zh: ["无垠阿拉伯湾海景（100%永久法定保护）", "迪拜陆地大陆摩天天际线剪影"],
      de: ["Offener Arabischer Golf (100% dauerhaft geschützt)", "Skyline-Silhouette des Dubai-Festlands"],
      fr: ["Pleine mer du Golfe (100% protégé en permanence)", "Silhouette urbaine du continent de Dubaï"],
      it: ["Golfo Arabico aperto (100% protetto per sempre)", "Silhouette dello skyline di Dubai"],
      tr: ["Açık Basra Körfezi (%100 Kalıcı Korumalı)", "Dubai Anakara Silueti"],
      hi: ["खुला अरब की खाड़ी (100% स्थायी रूप से सुरक्षित)", "दुबई मेनलैंड स्काईलाइन सिलहूट"],
      ur: ["کھلا خلیج عرب (100 فیصد مستقل محفوظ)", "دبئی مین لینڈ کا خوبصورت اسکائی لائن"]
    };
    return {
      riskLevel: "protected",
      status: labels.riskProtected,
      assessment: assessments[lang] || assessments.en,
      protectedOrientations: protectedO[lang] || protectedO.en,
      threatOrientations: []
    };
  } else {
    // Default district fallback
    const riskLevel = isSupertall ? "low" : "moderate";
    const status = isSupertall ? labels.riskLow : labels.riskModerate;
    const assessments: Record<LanguageCode, string> = {
      en: `Engineered asset of ${building.heightMeters} m in ${building.district}. Street-front orientations along master arterial roads remain protected by municipal zoning bylaws.`,
      ru: `Объект высотой ${building.heightMeters} м в районе ${building.district}. Фасадные ракурсы на главные магистрали и водоемы защищены мастер-планом района.`,
      ar: `برج هندسي بارتفاع ${building.heightMeters} م في ${building.district}. الواجهات الأمامية على الشوارع الرئيسية تظل محمية بموجب المخطط المعتمد.`,
      zh: `位于${building.district}的高标准标杆建筑（高度 ${building.heightMeters} 米）。沿主干道及开阔水岸的朝向受市政法规严格保护。`,
      de: `Architekturprojekt mit ${building.heightMeters} m in ${building.district}. Straßenseitige Ausrichtungen an Hauptverkehrsachsen sind planungsrechtlich geschützt.`,
      fr: `Projet architectural de ${building.heightMeters} m situé à ${building.district}. Les orientations sur les axes majeurs restent protégées par le plan d'urbanisme.`,
      it: `Immobile prestigioso di ${building.heightMeters} m a ${building.district}. I fronti sulle arterie principali sono protetti dalle norme urbanistiche.`,
      tr: `${building.district} bölgesinde ${building.heightMeters} m yüksekliğindeki yapı. Ana caddelere bakan cepheler imar planı ile korunmaktadır.`,
      hi: `${building.district} में ${building.heightMeters} मीटर की ऊंचाई वाला टॉवर। मुख्य सड़कों के किनारे के अग्रभाग नगर नियोजन द्वारा सुरक्षित हैं।`,
      ur: `${building.district} میں ${building.heightMeters} میٹر اونچا پروجیکٹ۔ مرکزی شاہراہوں پر کھلنے والے رخ قانونی طور پر محفوظ ہیں۔`
    };
    const protectedO: Record<LanguageCode, string[]> = {
      en: ["Master Boulevard Frontline Aspect"],
      ru: ["Фронтальный обзор вдоль главной артерии района"],
      ar: ["الواجهة الأمامية للشارع الرئيسي في المنطقة"],
      zh: ["区域核心主干道一线开阔朝向"],
      de: ["Hauptboulevard-Ausrichtung"],
      fr: ["Vue frontale sur le grand boulevard"],
      it: ["Affaccio principale sul viale maestro"],
      tr: ["Ana Bulvar Ön Cephe Görünümü"],
      hi: ["मास्टर बुलेवार्ड फ्रंटलाइन दृश्य"],
      ur: ["علاقے کی مرکزی شاہراہ کا سامنے والا منظر"]
    };
    const threatO: Record<LanguageCode, string[]> = {
      en: ["Internal secondary plots under district phased development"],
      ru: ["Внутренние межквартальные участки будущей застройки"],
      ar: ["قطع أراضٍ داخلية قيد التطوير المرحلي"],
      zh: ["片区二期规划中的次级内街待建地块"],
      de: ["Innere Baugrundstücke künftiger Entwicklungsphasen"],
      fr: ["Parcelles secondaires intérieures en cours de phasage"],
      it: ["Lotti secondari interni in sviluppo futuro"],
      tr: ["Bölgesel aşamalı gelişim kapsamındaki iç parseller"],
      hi: ["जिला चरणबद्ध विकास के तहत आंतरिक माध्यमिक भूखंड"],
      ur: ["مستقبل کے تعمیراتی مراحل کے اندرونی پلاٹس"]
    };
    return {
      riskLevel,
      status,
      assessment: assessments[lang] || assessments.en,
      protectedOrientations: protectedO[lang] || protectedO.en,
      threatOrientations: threatO[lang] || threatO.en
    };
  }
}

// Fallback Sun & Thermal Exposure for all 10 languages
export function getLocalizedSolarExposureFallback(
  building: Building,
  lang: LanguageCode
): SunHeatExposure {
  const isChillerFree = building.operatingSpecs?.chillerBilling === "Chiller-Free" ||
    building.operatingSpecs?.chillerBilling?.toLowerCase().includes("free");

  const coolingImpacts: Record<LanguageCode, { free: string; metered: string }> = {
    en: { free: "Low (Chiller-Free: AC cooling included in service charge)", metered: "Standard (Consumption & capacity tariff applies)" },
    ru: { free: "Низкое (Chiller-Free: кондиционирование включено в сбор)", metered: "Стандартное (Абонентская плата Empower/DEWA)" },
    ar: { free: "منخفض (شامل رسوم التبريد ضمن رسوم الصيانة)", metered: "قياسي (تطبق تعرفة الاستهلاك وسعة التبريد)" },
    zh: { free: "低（免冷气费政策：空调制冷全包在物业费中）", metered: "标准（按用量分摊计费及基础容量费）" },
    de: { free: "Niedrig (Chiller-Free: Kälte in Nebenkosten enthalten)", metered: "Standard (Kapazitäts- und Verbrauchstarif)" },
    fr: { free: "Faible (Climatisation incluse dans les charges de base)", metered: "Standard (Tarif de puissance et consommation)" },
    it: { free: "Basso (Aria condizionata inclusa nelle spese condominiali)", metered: "Standard (Tariffa a consumo e potenza)" },
    tr: { free: "Düşük (Soğutma aidata dahildir)", metered: "Standart (Tüketim ve kapasite tarifesi geçerlidir)" },
    hi: { free: "कम (कूलिंग सेवा शुल्क में शामिल है)", metered: "मानक (खपत और क्षमता शुल्क लागू)" },
    ur: { free: "کم (کولنگ کے اخراجات سروس چارجز میں شامل ہیں)", metered: "معیاری (میٹر کھپت اور طے شدہ ٹیرف لاگو ہوتا ہے)" }
  };

  const optimalAspects: Record<LanguageCode, string> = {
    en: "North-East (Gentle morning sunrise, minimal thermal wall soak)",
    ru: "Северо-Восток (Мягкое утреннее солнце, минимальный нагрев стен)",
    ar: "الشمال الشرقي (شروق صباحي لطيف، وأقل حمل حراري على الجدران)",
    zh: "东北朝向（柔和晨光沐浴，外立面墙体全天极少蓄热）",
    de: "Nordost (Sanfte Morgensonne, minimale thermische Belastung)",
    fr: "Nord-Est (Doux soleil du matin, accumulation thermique minimale)",
    it: "Nord-Est (Sole mattutino mite, minimo accumulo termico)",
    tr: "Kuzeydoğu (Yumuşak sabah güneşi, minimum duvar ısınması)",
    hi: "उत्तर-पूर्व (सुबह का कोमल सूर्योदय, न्यूनतम थर्मल गर्मी)",
    ur: "شمال مشرق (صبح کا نرم سورج، دیواروں پر تپش کا کم ترین بوجھ)"
  };

  const harshAspects: Record<LanguageCode, string> = {
    en: "South-West (Intense desert afternoon solar radiation 14:00–18:00)",
    ru: "Юго-Запад (Беспощадное пустынное солнце с 14:00 до 18:00)",
    ar: "الجنوب الغربي (إشعاع شمسي صحراوي شديد من 14:00 إلى 18:00)",
    zh: "西南朝向（午后14:00–18:00强烈的沙漠高温西晒烘烤）",
    de: "Südwest (Intensive Wüstensonne von 14:00 bis 18:00 Uhr)",
    fr: "Sud-Ouest (Rayonnement solaire désertique intense de 14h00 à 18h00)",
    it: "Sud-Ovest (Forte radiazione solare pomeridiana 14:00–18:00)",
    tr: "Güneybatı (14:00–18:00 arası şiddetli çöl öğleden sonra güneşi)",
    hi: "दक्षिण-पश्चिम (14:00–18:00 के दौरान तीव्र दोपहर का सौर विकिरण)",
    ur: "جنوب مغرب (دوپہر 2 سے شام 6 بجے تک تیز صحرائی دھوپ)"
  };

  const glazingRatings: Record<LanguageCode, string> = {
    en: "High (Double Acoustic Low-E Glazing)",
    ru: "Высокий (Двойной стеклопакет с Low-E напылением)",
    ar: "مرتفع (زجاج مزدوج عازل للصوت ومنخفض الانبعاثية)",
    zh: "高级（双层中空隔音Low-E高阻隔节能镀膜）",
    de: "Hoch (Doppelt verglastes Low-E-Akustikglas)",
    fr: "Élevé (Double vitrage acoustique Low-E)",
    it: "Alto (Doppio vetro acustico Low-E)",
    tr: "Yüksek (Çift Akustik Low-E Cam)",
    hi: "उच्च (डबल ध्वनिक लो-ई ग्लेज़िंग)",
    ur: "اعلیٰ (ڈبل ایکوسٹک لو ای گلیزنگ)"
  };

  const residentTips: Record<LanguageCode, string> = {
    en: "East-facing residences reduce AC power draw by 25–30% in peak summer. West-facing units benefit greatly from automated thermal blackout shading.",
    ru: "Квартиры с ориентацией на восток требуют на 25–30% меньше мощности охлаждения летом. Для западных окон рекомендуется установка плотных термоштор.",
    ar: "الوحدات المطلة شرقاً توفر 25-30% من استهلاك التبريد صيفاً. بينما تستفيد الوحدات الغربية كثيراً من الستائر العازلة الذكية.",
    zh: "东向户型在盛夏盛季可降低空调能耗达 25–30%；西向户型则强烈建议加装自动化防晒隔热遮阳帘。",
    de: "Ost-Wohnungen sparen im Hochsommer 25–30% Kühlenergie. Westlagen profitieren stark von automatisierten Thermorollos.",
    fr: "Les logements à l'Est réduisent la climatisation de 25 à 30% en été. Les unités à l'Ouest nécessitent des stores thermiques automatisés.",
    it: "Le residenze a est riducono i consumi di condizionamento del 25-30% in estate. A ovest sono raccomandate tende termiche oscuranti.",
    tr: "Doğu cepheli daireler yazın klima tüketimini %25–30 azaltır. Batı cepheler için otomatik termal perdeler şiddetle önerilir.",
    hi: "पूर्व मुखी आवास गर्मियों में एसी की बिजली की खपत को 25–30% कम करते हैं। पश्चिम मुखी इकाइयों में थर्मल पर्दे बहुत उपयोगी होते हैं।",
    ur: "مشرق کی طرف کے اپارٹمنٹس گرمیوں میں اے سی کی 25 تا 30 فیصد بجلی بچاتے ہیں۔ مغربی رخ کے لیے تھرمل پردے ضروری ہیں۔"
  };

  const glazingSpec = building.facade?.shgcSolarCoefficient
    ? `${building.facade.glazingType} (SHGC ${building.facade.shgcSolarCoefficient})`
    : (glazingRatings[lang] || glazingRatings.en);

  const coolingText = isChillerFree
    ? (coolingImpacts[lang]?.free || coolingImpacts.en.free)
    : (coolingImpacts[lang]?.metered || coolingImpacts.en.metered);

  return {
    optimalAspect: optimalAspects[lang] || optimalAspects.en,
    harshAspect: harshAspects[lang] || harshAspects.en,
    coolingEnergyImpact: coolingText,
    solarHeatGainRating: glazingSpec,
    residentTip: residentTips[lang] || residentTips.en
  };
}

// Fallback Walkability Data for all 10 languages
export function getLocalizedWalkabilityFallback(
  building: Building,
  lang: LanguageCode
): WalkabilityIndex {
  let walkScore = 75;
  let metroStation = "Dubai Metro Red Line";
  let metroMinutes = 7;
  let metroAccessTypeKey = "Shaded Boulevard Walk";

  const dailyEssentialsMap: Record<string, Record<LanguageCode, string>> = {
    "downtown-dubai": {
      en: "Direct indoor connection to Dubai Mall, Waitrose, and boulevard dining without facing summer heat.",
      ru: "Прямой доступ в Dubai Mall, супермаркет Waitrose и бульвар Downtown без необходимости выходить на жару.",
      ar: "اتصال داخلي مباشر بدبي مول وسوبرماركت ويتروز ومطاعم البوليفارد دون التعرض لحرارة الصيف.",
      zh: "全天候恒温通道直达迪拜商场（Dubai Mall）、Waitrose超市及环形林荫大道高端美食街区。",
      de: "Direkter klimatisierter Zugang zur Dubai Mall, Waitrose und Restaurants ohne Sommerhitze.",
      fr: "Liaison directe climatisée avec le Dubai Mall, Waitrose et les restaurants du boulevard.",
      it: "Accesso diretto climatizzato al Dubai Mall, Waitrose e ristoranti senza affrontare il caldo estivo.",
      tr: "Yaz sıcağına maruz kalmadan Dubai Mall, Waitrose ve bulvar restoranlarına doğrudan kapalı bağlantı.",
      hi: "दुबई मॉल, वेटरोज़ और बुलेवार्ड डाइनिंग से सीधा वातानुकूलित इनडोर कनेक्शन।",
      ur: "دبئی مال، ویٹروز اور بلیوارڈ ریسٹورنٹس تک بغیر گرمی میں نکلے براہ راست انڈور رسائی۔"
    },
    "dubai-marina": {
      en: "Direct access to Marina Walk promenade, 24/7 Carrefour/Spinneys, and JBR beach within easy walking distance.",
      ru: "Набережная Marina Walk, круглосуточные супермаркеты Carrefour/Spinneys и пляж JBR в пешей доступности.",
      ar: "وصول مباشر لممشى المارينا وسوبرماركت كارفور/سبينيس 24/7 وشاطئ جي بي آر سيراً على الأقدام.",
      zh: "直通Marina Walk游艇长廊、24小时营业家乐福/Spinneys超市，JBR海滩短途步行即达。",
      de: "Direkter Zugang zur Marina Walk Promenade, 24/7 Carrefour/Spinneys und JBR Beach zu Fuß.",
      fr: "Accès direct à la promenade Marina Walk, Carrefour/Spinneys 24h/24 et plage de JBR à pied.",
      it: "Accesso diretto a Marina Walk, supermercati Carrefour/Spinneys 24/7 e spiaggia di JBR a piedi.",
      tr: "Marina Walk kordonuna, 24 saat açık Carrefour/Spinneys ve JBR plajına yürüme mesafesinde.",
      hi: "मरीना वॉक प्रोमेनेड, 24/7 कैरेफोर/स्पिनिज़ और जेबीआर बीच तक आसान पैदल दूरी।",
      ur: "مرینا واک، 24 گھنٹے کھلے سپر مارکیٹس اور جے بی آر بیچ تک مختصر پیدل رسائی۔"
    },
    "difc": {
      en: "Covered Gate Avenue pedestrian spine, Michelin-starred dining, and corporate amenities within 2–3 min walk.",
      ru: "Крытая арт-галерея Gate Avenue, рестораны гида Michelin и коворкинги в 2–3 минутах пешком.",
      ar: "ممشى غيت أفينيو المغطى، مطاعم حائزة على نجمة ميشلان، وخدمات الأعمال خلال 2-3 دقائق سيراً.",
      zh: "室内连廊直达Gate Avenue艺术商业长廊、米其林星级餐厅群及高端商务配套（步行2-3分钟）。",
      de: "Überdachte Gate Avenue Flaniermeile, Michelin-Restaurants und Business-Center in 2–3 Min.",
      fr: "Galerie piétonne couverte Gate Avenue, tables étoilées Michelin et services d'affaires à 2–3 min.",
      it: "Galleria pedonale coperta di Gate Avenue, ristoranti Michelin e servizi business a 2–3 minuti.",
      tr: "Kapalı Gate Avenue yaya caddesi, Michelin yıldızlı restoranlar ve iş merkezleri 2–3 dakika mesafede.",
      hi: "कवर्ड गेट एवेन्यू पैदल मार्ग, मिशेलिन रेस्तरां और कॉर्पोरेट सुविधाएं 2-3 मिनट की पैदल दूरी पर।",
      ur: "کورڈ گیٹ ایونیو پاتھ وے، مشیلن ریسٹورنٹس اور کاروباری سہولیات 2 سے 3 منٹ کے فاصلے پر۔"
    },
    "palm-jumeirah": {
      en: "Private beach, resident dining, and gourmet deli in podium; personal vehicle or taxi recommended for mainland trips.",
      ru: "Частный пляж, клубный ресторан и мини-маркет в стилобате; для поездок в город рекомендуется авто или такси.",
      ar: "شاطئ خاص ومطاعم فخمة في المبنى؛ يُنصح بسيارة خاصة أو أجرة للتنقل إلى المدينة.",
      zh: "配设私属沙滩、住户专属海景餐厅与裙楼精品超市；往返迪拜内陆市区建议自驾或搭乘专车。",
      de: "Privatstrand, Club-Restaurant und Feinkost im Podium; PKW/Taxi für Fahrten zum Festland empfohlen.",
      fr: "Plage privée, restaurant et épicerie fine au podium; voiture ou taxi conseillé pour le continent.",
      it: "Spiaggia privata, ristorazione e minimarket nel podio; auto o taxi consigliati per la città.",
      tr: "Özel plaj, restoran ve şarküteri podyumda; şehir merkezi için araç veya taksi önerilir.",
      hi: "निजी समुद्र तट, क्लब रेस्तरां और पोडियम में डेली; शहर की यात्राओं के लिए कार अनुशंसित।",
      ur: "پرائیویٹ بیچ اور کلب ریسٹورنٹ عمارت کے اندر؛ شہر جانے کے لیے کار یا ٹیکسی تجویز کی جاتی ہے۔"
    },
    "business-bay": {
      en: "Dubai Canal promenade, supermarkets, and waterfront wellness clubs within walking reach.",
      ru: "Набережная Dubai Canal, сетевые супермаркеты и фитнес-центры в шаговой доступности.",
      ar: "ممشى قناة دبي المائية ومتاجر التجزئة والأندية الصحية على بعد مسافة سير قصيرة.",
      zh: "直面迪拜水运运河滨水慢跑长廊，生活超市及高端滨水健身会所均在惬意步行圈内。",
      de: "Dubai-Kanal-Promenade, Supermärkte und Wellnessclubs bequem zu Fuß erreichbar.",
      fr: "Promenade du canal de Dubaï, supermarchés et clubs de bien-être accessibles à pied.",
      it: "Passeggiata del Canale di Dubai, supermercati e centri benessere raggiungibili a piedi.",
      tr: "Dubai Kanalı kordonu, süpermarketler ve sağlıklı yaşam kulüpleri yürüme mesafesinde.",
      hi: "दुबई नहर प्रोमेनेड, सुपरमार्केट और वेलनेस क्लब आसान पैदल दूरी के भीतर।",
      ur: "دبئی کینال پرومینیڈ، گروسری اور فٹنس کلبز چند منٹ کے پیدل فاصلے پر۔"
    },
    default: {
      en: "Supermarket, pharmacy, and cafes located within 3–5 min walk.",
      ru: "Супермаркет, аптека и рестораны в пределах 3–5 минут пешком.",
      ar: "سوبرماركت وصيدلية ومقاهٍ متوفرة خلال 3-5 دقائق سيراً على الأقدام.",
      zh: "生活超市、便民药房及精品咖啡馆均在 3–5 分钟步行范围之内。",
      de: "Supermarkt, Apotheke und Cafés in 3–5 Minuten zu Fuß erreichbar.",
      fr: "Supermarché, pharmacie et cafés situés à 3–5 minutes à pied.",
      it: "Supermercato, farmacia e bar situati entro 3–5 minuti a piedi.",
      tr: "Süpermarket, eczane ve kafeler 3–5 dakikalık yürüme mesafesinde.",
      hi: "सुपरमार्केट, फार्मेसी और कैफे 3-5 मिनट की पैदल दूरी पर स्थित हैं।",
      ur: "سپر مارکیٹ، فارمیسی اور کیفے 3 سے 5 منٹ کے پیدل فاصلے پر دستیاب ہیں۔"
    }
  };

  if (building.districtSlug === "downtown-dubai") {
    walkScore = 92;
    metroStation = "Burj Khalifa / Dubai Mall Metro Station";
    metroMinutes = 5;
    metroAccessTypeKey = "Direct Air-Conditioned Travellator Tunnel";
  } else if (building.districtSlug === "dubai-marina") {
    walkScore = 85;
    metroStation = "Sobha Realty / DMCC Metro & Marina Tram";
    metroMinutes = 4;
    metroAccessTypeKey = "Shaded Boulevard Walk";
  } else if (building.districtSlug === "difc") {
    walkScore = 90;
    metroStation = "Financial Centre / Emirates Towers Metro Station";
    metroMinutes = 4;
    metroAccessTypeKey = "Direct Covered Walkway";
  } else if (building.districtSlug === "palm-jumeirah") {
    walkScore = 50;
    metroStation = "Palm Jumeirah Monorail Station";
    metroMinutes = 6;
    metroAccessTypeKey = "Direct Covered Walkway";
  } else if (building.districtSlug === "business-bay") {
    walkScore = 74;
    metroStation = "Business Bay Metro Station";
    metroMinutes = 8;
    metroAccessTypeKey = "Shaded Boulevard Walk";
  } else {
    walkScore = 65;
    metroMinutes = 10;
    metroAccessTypeKey = "Open Street Walk";
  }

  const categoryKey =
    walkScore >= 90
      ? "Walker's Paradise"
      : walkScore >= 70
      ? "Very Walkable"
      : walkScore >= 50
      ? "Somewhat Walkable"
      : "Car-Dependent";

  const localizedCategory = (WALKABILITY_CATEGORIES_I18N[lang] && WALKABILITY_CATEGORIES_I18N[lang][categoryKey]) || categoryKey;
  const localizedAccess = (METRO_ACCESS_TYPES_I18N[lang] && METRO_ACCESS_TYPES_I18N[lang][metroAccessTypeKey]) || metroAccessTypeKey;
  const districtDict = dailyEssentialsMap[building.districtSlug] || dailyEssentialsMap.default;
  const localizedEssentials = districtDict[lang] || districtDict.en;

  return {
    score: walkScore,
    category: localizedCategory as WalkabilityIndex["category"],
    metroStation,
    metroDistanceMinutes: metroMinutes,
    metroAccessType: localizedAccess as WalkabilityIndex["metroAccessType"],
    dailyEssentialsOnFoot: localizedEssentials
  };
}
