import { LanguageCode } from "@/i18n/languages";
import {
  LOCALIZED_DEVELOPERS,
  DEVELOPER_TIER_I18N,
  DEVELOPER_ESCROW_I18N,
} from "./localizedDevelopers";

export interface Developer {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  foundingYear: number;
  headquarters: string;
  tier: "Tier-1 Master Developer" | "Ultra-Luxury Boutique" | "Institutional Sovereign";
  dldEscrowRating: "AAA (Government Backed)" | "AAA (Prime Track Record)" | "AA+ (High Reliability)";
  onTimeDeliveryRate: string;
  description: string;
  highlights: string[];
  totalProjectsDubai: number;
  averageNetRoi: string;
  startingPriceAed: string;
  website: string;
}

export const DEVELOPERS: Developer[] = [
  {
    id: "DEV-EMAAR",
    slug: "emaar",
    name: "Emaar Properties",
    shortName: "Emaar",
    foundingYear: 1997,
    headquarters: "Downtown Dubai, UAE",
    tier: "Tier-1 Master Developer",
    dldEscrowRating: "AAA (Government Backed)",
    onTimeDeliveryRate: "97.4%",
    description:
      "Public joint-stock master developer responsible for creating Downtown Dubai, Burj Khalifa, Dubai Marina, and Dubai Creek Harbour. The undisputed global benchmark for master-community infrastructure and liquidity.",
    highlights: [
      "Creator of Downtown Dubai and the world's tallest tower (Burj Khalifa)",
      "Pioneered freehold foreign property ownership in the UAE",
      "Over 105,000 residential units delivered across the globe since 2002",
      "Highest resale liquidity and bank mortgage approval rate in the Middle East",
    ],
    totalProjectsDubai: 68,
    averageNetRoi: "6.8%",
    startingPriceAed: "2,200,000 AED",
    website: "https://www.emaar.com/",
  },
  {
    id: "DEV-SOBHA",
    slug: "sobha",
    name: "Sobha Realty",
    shortName: "Sobha",
    foundingYear: 1976,
    headquarters: "Sobha Hartland, MBR City, Dubai",
    tier: "Tier-1 Master Developer",
    dldEscrowRating: "AAA (Prime Track Record)",
    onTimeDeliveryRate: "98.6%",
    description:
      "Renowned for revolutionary in-house backward integration: Sobha manufactures its own structural joinery, German double glazing, electrical networks, and architectural finishes, eliminating contractor subcontractor flaws.",
    highlights: [
      "Proprietary backward-integration model with zero third-party outsourcing",
      "Signature master-community: Sobha Hartland (8 million sq.ft freehold enclave)",
      "Iconic high-rise engineering: Sobha SeaHaven in Dubai Harbour",
      "Strict German and Austrian structural tolerance benchmarks",
    ],
    totalProjectsDubai: 24,
    averageNetRoi: "7.4%",
    startingPriceAed: "1,850,000 AED",
    website: "https://www.sobharealty.com/",
  },
  {
    id: "DEV-NAKHEEL",
    slug: "nakheel",
    name: "Nakheel",
    shortName: "Nakheel",
    foundingYear: 2000,
    headquarters: "Palm Jumeirah, Dubai",
    tier: "Institutional Sovereign",
    dldEscrowRating: "AAA (Government Backed)",
    onTimeDeliveryRate: "95.2%",
    description:
      "Dubai Government sovereign entity that reshaped the world's coastlines through the construction of Palm Jumeirah, Palm Jebel Ali, and the Dubai Islands, adding over 300 kilometers to Dubai's natural coastline.",
    highlights: [
      "Master developer of Palm Jumeirah and the 50-storey Palm Tower",
      "Re-launch of mega-infrastructure project Palm Jebel Ali (twice the size of Palm Jumeirah)",
      "Unrivalled waterfront landbank control across the Arabian Gulf",
      "Direct municipal and infrastructure sovereign backing via Dubai Holding",
    ],
    totalProjectsDubai: 38,
    averageNetRoi: "6.4%",
    startingPriceAed: "2,900,000 AED",
    website: "https://www.nakheel.com/",
  },
  {
    id: "DEV-OMNIYAT",
    slug: "omniyat",
    name: "Omniyat Properties",
    shortName: "Omniyat",
    foundingYear: 2005,
    headquarters: "Omniyat One, Business Bay, Dubai",
    tier: "Ultra-Luxury Boutique",
    dldEscrowRating: "AAA (Prime Track Record)",
    onTimeDeliveryRate: "94.8%",
    description:
      "Dubai's pre-eminent architectural art developer. Omniyat collaborates exclusively with global Pritzker Prize laureates (Zaha Hadid Architects, Foster + Partners) and ultra-luxury hospitality flags including Dorchester Collection.",
    highlights: [
      "Masterwork: The Opus by Zaha Hadid with revolutionary interconnected void cube",
      "Exclusive Dorchester Collection branded residences (One Palm, The Lana Residences, VELA)",
      "Ultra-low density layouts with private elevator foyers and superyacht berths",
      "Holds multiple record penthouse transactions on Palm Jumeirah exceeding 250M AED",
    ],
    totalProjectsDubai: 16,
    averageNetRoi: "6.1%",
    startingPriceAed: "7,500,000 AED",
    website: "https://www.omniyat.com/",
  },
  {
    id: "DEV-BINGHATTI",
    slug: "binghatti",
    name: "Binghatti Developers",
    shortName: "Binghatti",
    foundingYear: 2008,
    headquarters: "DIFC / Business Bay, Dubai",
    tier: "Tier-1 Master Developer",
    dldEscrowRating: "AA+ (High Reliability)",
    onTimeDeliveryRate: "99.1%",
    description:
      "Pioneer of automotive and horological branded mega-skyscrapers. Binghatti is currently erecting Burj Binghatti Jacob & Co Residences (aiming to be the world's tallest residential hyper-tower), Mercedes-Benz Places, and Bugatti Residences.",
    highlights: [
      "Global partnerships with Bugatti, Mercedes-Benz, and Jacob & Co",
      "Industry-leading structural delivery speed across Business Bay and Downtown",
      "Distinctive architectural DNA characterized by angular cantilevered balconies",
      "High capital appreciation velocity among international younger HNWIs",
    ],
    totalProjectsDubai: 45,
    averageNetRoi: "7.9%",
    startingPriceAed: "1,600,000 AED",
    website: "https://www.binghatti.com/",
  },
  {
    id: "DEV-MERAAS",
    slug: "meraas",
    name: "Meraas",
    shortName: "Meraas",
    foundingYear: 2007,
    headquarters: "Dubai Holding Headquarters, Dubai",
    tier: "Institutional Sovereign",
    dldEscrowRating: "AAA (Government Backed)",
    onTimeDeliveryRate: "96.5%",
    description:
      "Subsidiary of Dubai Holding focused on urban lifestyle master-destinations. Creator of City Walk, Bluewaters Island (home to Ain Dubai), Port de La Mer, and Bulgari Residences on Jumeira Bay Island.",
    highlights: [
      "Curator of Dubai's most exclusive billionaire addresses (Bulgari Island, Bluewaters)",
      "Pedestrian-first urban design philosophies (Central Park at City Walk)",
      "Direct municipal and government infrastructure integration",
      "Premium European-style low-to-mid rise architectural aesthetics",
    ],
    totalProjectsDubai: 28,
    averageNetRoi: "6.5%",
    startingPriceAed: "2,600,000 AED",
    website: "https://www.meraas.com/",
  },
  {
    id: "DEV-ICD",
    slug: "icd",
    name: "Investment Corporation of Dubai (ICD)",
    shortName: "ICD",
    foundingYear: 2006,
    headquarters: "DIFC, Dubai",
    tier: "Institutional Sovereign",
    dldEscrowRating: "AAA (Government Backed)",
    onTimeDeliveryRate: "98.0%",
    description:
      "The sovereign wealth fund of the Government of Dubai. Direct developer and owner of strategic national engineering marvels including One Za'abeel (home to The Link, the world's longest cantilever) and Atlantis The Royal.",
    highlights: [
      "Owner and master entity behind Atlantis The Royal and One Za'abeel",
      "Engineered 'The Link' — 230-meter suspended skybridge hoisted across a 6-lane highway",
      "Sovereign institutional capital security backing every development",
      "Hosts world-renowned Michelin-starred chef concepts and ultra-luxury suites",
    ],
    totalProjectsDubai: 12,
    averageNetRoi: "6.0%",
    startingPriceAed: "4,500,000 AED",
    website: "https://www.icd.gov.ae/",
  },
  {
    id: "DEV-DMCC",
    slug: "dmcc",
    name: "Dubai Multi Commodities Centre (DMCC)",
    shortName: "DMCC",
    foundingYear: 2002,
    headquarters: "Almas Tower, JLT, Dubai",
    tier: "Institutional Sovereign",
    dldEscrowRating: "AAA (Government Backed)",
    onTimeDeliveryRate: "97.8%",
    description:
      "Government authority and master developer behind Jumeirah Lakes Towers (JLT) and the new Uptown Dubai district. Developer of the iconic Almas Tower and the 340-meter LEED Gold Uptown Tower.",
    highlights: [
      "Master authority of Jumeirah Lakes Towers (over 80 high-rise towers)",
      "Developer of Uptown Dubai district featuring Grade A commercial and SO/ Uptown Residences",
      "World's leading free zone authority for 9 consecutive years (Financial Times fDi)",
      "Direct diamond and gold vault institutional infrastructure integrated into building basements",
    ],
    totalProjectsDubai: 15,
    averageNetRoi: "7.6%",
    startingPriceAed: "1,750,000 AED",
    website: "https://www.dmcc.ae/",
  },
  {
    id: "DEV-HABTOOR",
    slug: "al-habtoor",
    name: "Al Habtoor Group",
    shortName: "Al Habtoor",
    foundingYear: 1970,
    headquarters: "Al Habtoor City, Sheikh Zayed Road, Dubai",
    tier: "Tier-1 Master Developer",
    dldEscrowRating: "AAA (Prime Track Record)",
    onTimeDeliveryRate: "96.0%",
    description:
      "One of the UAE's most established multi-billion dollar conglomerates. Currently constructing Habtoor Tower on Sheikh Zayed Road, set to be one of the largest and most innovative residential towers in the world.",
    highlights: [
      "Over 50 years of continuous construction and hospitality leadership in the UAE",
      "Creator of Al Habtoor City canal-front mega-complex on Sheikh Zayed Road",
      "Pioneering top-down deep foundation construction technology in residential supertalls",
      "Fully debt-free conglomerate balance sheet offering high investor security",
    ],
    totalProjectsDubai: 14,
    averageNetRoi: "7.2%",
    startingPriceAed: "2,100,000 AED",
    website: "https://www.habtoor.com/",
  },
  {
    id: "DEV-DUBAI-HOLDING",
    slug: "dubai-holding",
    name: "Dubai Holding / Jumeirah Group",
    shortName: "Dubai Holding",
    foundingYear: 2004,
    headquarters: "DIFC / Jumeirah, Dubai",
    tier: "Institutional Sovereign",
    dldEscrowRating: "AAA (Government Backed)",
    onTimeDeliveryRate: "98.5%",
    description:
      "Global sovereign investment conglomerate managing a multi-billion dollar portfolio across 13 countries. Developer and custodian of iconic UAE landmarks including Burj Al Arab Jumeirah, Emirates Towers, and Madinat Jumeirah Living.",
    highlights: [
      "Created the architectural icon of modern Dubai: Burj Al Arab (1999)",
      "Developer of Emirates Towers (twin landmark that pioneered Sheikh Zayed Road)",
      "Developer of Madinat Jumeirah Living — prime freehold enclave opposite Burj Al Arab",
      "Direct municipal and government sovereign parent entity of Nakheel and Meraas",
    ],
    totalProjectsDubai: 32,
    averageNetRoi: "6.3%",
    startingPriceAed: "2,800,000 AED",
    website: "https://dubaiholding.com/",
  },
  {
    id: "DEV-AZIZI",
    slug: "azizi",
    name: "Azizi Developments",
    shortName: "Azizi",
    foundingYear: 2007,
    headquarters: "Conrad Dubai, Sheikh Zayed Road, Dubai, UAE",
    tier: "Tier-1 Master Developer",
    dldEscrowRating: "AAA (Prime Track Record)",
    onTimeDeliveryRate: "96.4%",
    description:
      "Leading private master developer in the UAE founded by Mirwais Azizi. Renowned for large-scale European-style master communities (Azizi Riviera in MBR City, Azizi Venice in Dubai South) and constructing the world's second-tallest skyscraper, Burj Azizi (725m), on Sheikh Zayed Road.",
    highlights: [
      "Developer of Burj Azizi (725m) — the second-tallest skyscraper in the world",
      "Master developer of iconic waterfront communities Azizi Riviera and Azizi Venice",
      "Over 30,000 delivered and under-construction residential units across prime Dubai",
      "100% compliant with Dubai Land Department (DLD) escrow account frameworks",
    ],
    totalProjectsDubai: 42,
    averageNetRoi: "7.8%",
    startingPriceAed: "1,150,000 AED",
    website: "https://www.azizidevelopments.com/",
  },
  {
    id: "DEV-TIGER",
    slug: "tiger-properties",
    name: "Tiger Properties",
    shortName: "Tiger",
    foundingYear: 1976,
    headquarters: "Business Bay, Dubai, UAE",
    tier: "Tier-1 Master Developer",
    dldEscrowRating: "AAA (Prime Track Record)",
    onTimeDeliveryRate: "97.1%",
    description:
      "Established in 1976, Tiger Group is one of the UAE's longest-standing development and construction conglomerates. Renowned for fully self-funded delivery across 270+ projects, Tiger is pioneering vertical megatall architecture with the 532-meter Tiger Sky Tower in Business Bay, holding five Guinness World Records including the world's highest residential rainforest.",
    highlights: [
      "Over 45 years of continuous engineering and construction excellence in the UAE since 1976",
      "Delivered over 270 landmark projects spanning 100,000,000+ sq.ft of built-up real estate",
      "Developer of the record-shattering 532m Tiger Sky Tower featuring the world's highest sky rainforest & pool",
      "Fully integrated in-house construction, MEP engineering, and facility management ecosystem",
    ],
    totalProjectsDubai: 45,
    averageNetRoi: "7.9%",
    startingPriceAed: "2,200,000 AED",
    website: "https://tigerproperties.ae/",
  },
  {
    id: "DEV-SELECT",
    slug: "select-group",
    name: "Select Group",
    shortName: "Select Group",
    foundingYear: 2002,
    headquarters: "Dubai Marina, Dubai, UAE",
    tier: "Tier-1 Master Developer",
    dldEscrowRating: "AAA (Prime Track Record)",
    onTimeDeliveryRate: "96.4%",
    description:
      "Founded in 2002 and headquartered in Dubai Marina, Select Group is one of the region's premier private real estate developers, acclaimed for landmark waterfront communities and high-yield residential skyscrapers. Its Dubai portfolio spans Marina Gate, The Torch, Six Senses Residences Dubai Marina, and the Peninsula master community in Business Bay.",
    highlights: [
      "Over 20 years delivering prime waterfront residential towers across Dubai Marina and Business Bay",
      "Developer of The Residences at Marina Gate, The Torch, and the 517m Six Senses Residences Dubai Marina",
      "Master developer of Peninsula — the island-style waterfront enclave on the Dubai Water Canal",
      "Strong rental yields (6.8%–8.8%) backed by enduring tenant demand and disciplined execution",
    ],
    totalProjectsDubai: 20,
    averageNetRoi: "7.6%",
    startingPriceAed: "1,650,000 AED",
    website: "https://www.select-group.ae/",
  },
];

export function getDeveloperBySlug(slug: string): Developer | undefined {
  return DEVELOPERS.find((d) => d.slug.toLowerCase() === slug.toLowerCase());
}

export function getDeveloperForBuilding(developerName: string): Developer | undefined {
  const lower = developerName.toLowerCase();
  if (lower.includes("emaar")) return getDeveloperBySlug("emaar");
  if (lower.includes("sobha")) return getDeveloperBySlug("sobha");
  if (lower.includes("nakheel")) return getDeveloperBySlug("nakheel");
  if (lower.includes("omniyat")) return getDeveloperBySlug("omniyat");
  if (lower.includes("binghatti")) return getDeveloperBySlug("binghatti");
  if (lower.includes("select group") || lower.includes("select-group")) return getDeveloperBySlug("select-group");
  if (lower.includes("meraas")) return getDeveloperBySlug("meraas");
  if (lower.includes("icd") || lower.includes("investment corporation of dubai")) return getDeveloperBySlug("icd");
  if (lower.includes("dmcc")) return getDeveloperBySlug("dmcc");
  if (lower.includes("habtoor")) return getDeveloperBySlug("al-habtoor");
  if (lower.includes("azizi")) return getDeveloperBySlug("azizi");
  if (lower.includes("jumeirah") || lower.includes("dubai holding")) return getDeveloperBySlug("dubai-holding");
  if (lower.includes("tiger")) return getDeveloperBySlug("tiger-properties");
  return undefined;
}

const DEVELOPERS_RU: Record<string, Partial<Developer>> = {
  emaar: {
    description: "Публичный системообразующий девелопер Дубая, создавший Downtown Dubai, Бурдж-Халифа, Dubai Marina и Dubai Creek Harbour. Мировой эталон инфраструктуры мастер-сообществ и ликвидности.",
    highlights: [
      "Создатель Downtown Dubai и самого высокого здания мира (Бурдж-Халифа)",
      "Пионер открытия права безусловной собственности (freehold) для иностранных инвесторов в ОАЭ",
      "Более 105 000 сданных жилых резиденций по всему миру с 2002 года",
      "Наивысшая ликвидность на вторичном рынке и одобрение ипотеки ведущими банками Ближнего Востока",
    ],
  },
  sobha: {
    description: "Известен революционной моделью обратной интеграции: Sobha производит собственные оконные системы с немецким остеклением, столярные изделия, электросети и отделку, исключая брак подрядчиков.",
    highlights: [
      "Собственная производственная база с нулевым привлечением сторонних субподрядчиков",
      "Флагманское мастер-сообщество Sobha Hartland (элитный зеленый анклав в MBR City)",
      "Знаковые высотные проекты: Sobha SeaHaven в гавани Dubai Harbour",
      "Строжайшие строительные допуски по австрийским и немецким стандартам качества",
    ],
  },
  nakheel: {
    description: "Государственный девелопер, изменивший береговую линию планеты благодаря строительству насыпных островов Palm Jumeirah, Palm Jebel Ali и Dubai Islands, увеличив побережье Дубая более чем на 300 км.",
    highlights: [
      "Мастер-девелопер острова Palm Jumeirah и 50-этажной башни Palm Tower",
      "Перезапуск мегапроекта Palm Jebel Ali (вдвое больше Palm Jumeirah)",
      "Непревзойденный контроль первой линии побережья Персидского залива",
      "Прямая государственная инфраструктурная поддержка через холдинг Dubai Holding",
    ],
  },
  omniyat: {
    description: "Главный архитектурный куратор ультра-роскоши в Дубае. Omniyat сотрудничает исключительно с лауреатами Притцкеровской премии (Заха Хадид, Foster + Partners) и брендом Dorchester Collection.",
    highlights: [
      "Архитектурный шедевр The Opus по проекту Захи Хадид с кубической сквозной пустотой",
      "Брендированные резиденции Dorchester Collection (One Palm, The Lana, VELA)",
      "Низкая плотность застройки, приватные лифтовые холлы и причалы для суперъяхт",
      "Рекордные продажи пентхаусов на Palm Jumeirah стоимостью свыше 250 млн AED",
    ],
  },
  binghatti: {
    description: "Пионер кобрендинга супер-небоскребов с мировыми автомобильными и часовыми домами: Burj Binghatti Jacob & Co Residences (претендует на звание самого высокого жилого здания мира), Mercedes-Benz Places и Bugatti Residences.",
    highlights: [
      "Глобальные партнерства с Bugatti, Mercedes-Benz и Jacob & Co",
      "Лидирующая в отрасли скорость монолитного строительства в Business Bay и Downtown",
      "Узнаваемый динамичный архитектурный код с консольными угловыми балконами",
      "Высокий темп прироста капитала среди молодого поколения инвесторов",
    ],
  },
  meraas: {
    description: "Подразделение холдинга Dubai Holding, ориентированное на создание знаковых городских локаций: City Walk, остров Bluewaters (колесо обозрения Ain Dubai), Port de La Mer и резиденции Bulgari на Jumeira Bay Island.",
    highlights: [
      "Создатель самых статусных закрытых островов миллиардеров (Bulgari Island, Bluewaters)",
      "Пешеходно-ориентированная урбанистика (парк Central Park в City Walk)",
      "Прямая интеграция в государственную инфраструктуру Дубая",
      "Эстетика премиальной мало- и среднеэтажной европейской архитектуры",
    ],
  },
  icd: {
    description: "Суверенный фонд правительства Дубая. Прямой девелопер и собственник стратегических национальных сооружений, включая One Za'abeel (с самой длинной консолью The Link) и курорт Atlantis The Royal.",
    highlights: [
      "Собственник и мастер-девелопер Atlantis The Royal и One Za'abeel",
      "Сконструировал консольный мост 'The Link' длиной 230 метров над 6-полосным шоссе",
      "Максимальная надежность суверенного государственного капитала",
      "Резиденции с доступом к мишленовским гастрономическим концепциям",
    ],
  },
  dmcc: {
    description: "Государственный орган и мастер-девелопер района Jumeirah Lakes Towers (JLT) и делового квартала Uptown Dubai. Создатель башни Almas Tower и 340-метрового небоскреба LEED Gold Uptown Tower.",
    highlights: [
      "Управляющая организация района JLT (более 80 высотных башен)",
      "Девелопер премиального делового района Uptown Dubai и резиденций SO/ Uptown",
      "Лучшая свободная экономическая зона мира 9 лет подряд (Financial Times fDi)",
      "Интегрированные защищенные алмазные и золотые хранилища в цокольных этажах башен",
    ],
  },
  "al-habtoor": {
    description: "Один из старейших многомиллиардных конгломератов ОАЭ с 50-летней историей. В настоящее время строит Habtoor Tower на Sheikh Zayed Road — одну из крупнейших инновационных жилых башен в мире.",
    highlights: [
      "Более 50 лет строительного лидерства в Объединенных Арабских Эмиратах",
      "Создатель масштабного прибрежного комплекса Al Habtoor City на Dubai Canal",
      "Пионер технологии глубокого свайного фундамента top-down в жилых супертоллах",
      "Полное отсутствие долговой нагрузки на балансе конгломерата",
    ],
  },
  "dubai-holding": {
    description: "Глобальный суверенный инвестиционный холдинг правительства Дубая. Создатель и хранитель главных символов ОАЭ: отеля-паруса Burj Al Arab Jumeirah, башен Emirates Towers и района Madinat Jumeirah Living.",
    highlights: [
      "Создал главный архитектурный символ современного Дубая: Бурдж Аль Араб (1999 г.)",
      "Девелопер Emirates Towers — башен-близнецов, открывших эру Sheikh Zayed Road",
      "Девелопер элитного анклава Madinat Jumeirah Living с видом на Бурдж Аль Араб",
      "Материнская суверенная структура компаний Nakheel и Meraas",
    ],
  },
  azizi: {
    description: "Ведущий частный мастер-девелопер ОАЭ, основанный Мирваисом Азизи. Известен масштабными комьюнити европейского типа (Azizi Riviera в MBR City, Azizi Venice в Dubai South) и строительством второго по высоте небоскреба планеты — Бурдж Азизи (725 м) на Sheikh Zayed Road.",
    highlights: [
      "Девелопер Бурдж Азизи (725 м) — 2-го по высоте небоскреба в мире",
      "Создатель масштабных водных мастер-сообществ Riviera (MBR City) и Venice (Dubai South)",
      "Портфель свыше 30 000 сданных и строящихся жилых резиденций в ключевых локациях Дубая",
      "Полное соответствие нормативам эскроу-счетов Земельного департамента Дубая (DLD)",
    ],
  },
  "tiger-properties": {
    description: "Ведущий частный строительный конгломерат ОАЭ, основанный в 1976 году. Известен полным отсутствием долговой нагрузки, собственным парком строительной техники и реализацией свыше 270 проектов. В настоящее время возводит мегапроект Tiger Sky Tower (532 м) в Business Bay — самый высокий жилой небоскреб с тропическим лесом и инфинити-бассейном на высоте более 430 метров.",
    highlights: [
      "Свыше 45 лет непрерывной строительной истории в ОАЭ (основан в 1976 году)",
      "Более 270 сданных жилых и коммерческих проектов общей площадью свыше 100 млн кв. футов",
      "Девелопер супертолла Tiger Sky Tower (532 м) с 5 мировыми рекордами Гиннесса",
      "Собственный генеральный подрядчик (Tiger Contracting) и производство стройматериалов",
    ],
  },
  "select-group": {
    description: "Основанный в 2002 году со штаб-квартирой в Дубай Марине, Select Group — один из ведущих частных девелоперов региона, известный знаковыми прибрежными кварталами и высокодоходными небоскрёбами: Marina Gate, The Torch, Six Senses Residences Dubai Marina и Peninsula в Бизнес-Бэй.",
    highlights: [
      "Более 20 лет успешной реализации прибрежных проектов в Дубай Марине и Бизнес-Бэй",
      "Девелопер The Residences at Marina Gate, The Torch и 517-метровой Six Senses Residences Dubai Marina",
      "Мастер-девелопер островного прибрежного квартала Peninsula на канале Dubai Water Canal",
      "Высокая арендная доходность (6,8%–8,8%) и устойчивый спрос арендаторов",
    ],
  },
};

export function getLocalizedDeveloper(developer: Developer, lang: string): Developer {
  const code = (lang || "en") as LanguageCode;
  if (code === "en") return developer;

  const loc =
    code === "ru"
      ? DEVELOPERS_RU[developer.slug.toLowerCase()]
      : LOCALIZED_DEVELOPERS[code]?.[developer.slug.toLowerCase()];

  const localizedTier =
    (DEVELOPER_TIER_I18N[developer.tier]?.[code] as Developer["tier"]) || developer.tier;
  const localizedEscrow =
    (DEVELOPER_ESCROW_I18N[developer.dldEscrowRating]?.[code] as Developer["dldEscrowRating"]) ||
    developer.dldEscrowRating;

  return {
    ...developer,
    ...(loc || {}),
    tier: localizedTier,
    dldEscrowRating: localizedEscrow,
    highlights: loc?.highlights || developer.highlights,
  };
}
