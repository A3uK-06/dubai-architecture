import { BuildingAuditReview } from "@/data/buildings";
import { LanguageCode } from "@/i18n/languages";

export interface TowerCustomAuditTranslations {
  [towerId: string]: {
    [lang in LanguageCode]?: BuildingAuditReview;
  };
}

export const CUSTOM_TOWER_AUDITS: TowerCustomAuditTranslations = {
  "burj-khalifa": {
    en: {
      honestVerdict: "Burj Khalifa remains the world's most recognizable trophy address, offering unmatched global prestige and sovereign exit liquidity. However, from a pure rental yield perspective, it is weighed down by Dubai's highest service charges (~55.8 AED/sq.ft) and mandatory sky lobby elevator transfers for upper residences.",
      strengths: [
        "Unrivaled global brand power ensuring instantaneous liquidity and UHNW prestige.",
        "Buttressed core engineering virtually eliminates perceptible high-altitude sway during Gulf storms.",
        "Direct private pedestrian tunnel connectivity into Dubai Mall and Armani Hotel amenities."
      ],
      pitfallsAndWeaknesses: [
        "Extreme annual service charges (55.8 AED/sq.ft) dilute net rental yields to ~4.8% - 5.5%.",
        "Residents on levels 44-75 and 77-108 must transfer at sky lobby interchanges, adding transit time.",
        "Window cleaning cycle takes up to 90-120 days, meaning exterior glazing can accumulate sand film between passes.",
        "Downtown Dubai New Year's Eve and weekend boulevard traffic creates significant road gridlock."
      ],
      airbnbHolidayHomesPolicy: "Restricted by HOA: Short-term holiday lets permitted only through licensed Armani or specialized boutique operators, subject to strict building security vetting.",
      guestParkingReality: "Valet service via Armani Hotel entrance; limited dedicated visitor self-parking bays.",
      soundproofingRating: "Excellent (STC 54 dB dual decoupled masonry walls; virtually silent above level 40).",
      elevatorPeakWaitReality: "30-55 sec at ground express shuttles; sky lobby local lift transfers add 1-2 min during 8:30-9:30 AM.",
      hiddenOperatingCosts: "High Empower capacity demand fees (~2,500-4,000 AED/year base charge) payable regardless of AC usage."
    },
    ru: {
      honestVerdict: "Бурдж-Халифа остается самым узнаваемым трофейным адресом планеты с непревзойденным престижем и высочайшей ликвидностью перепродажи. Однако с точки зрения арендной доходности объект отягощен максимальными сервисными сборами в Дубае (~55.8 AED/кв. фут) и обязательными пересадками на лифтовых скай-лобби для верхних этажей.",
      strengths: [
        "Абсолютная узнаваемость глобального бренда, гарантирующая мгновенную ликвидность среди ультра-богатых покупателей.",
        "Уникальное трехлучевое ядро (buttressed core) полностью гасит колебания башни при ветровых бурях Персидского залива.",
        "Прямой приватный пешеходный тоннель в торгово-развлекательный центр Dubai Mall и сервисы Armani Hotel."
      ],
      pitfallsAndWeaknesses: [
        "Рекордные сервисные сборы (55.8 AED/кв. фут) снижают чистую арендную доходность до 4.8% - 5.5% годовых.",
        "Жителям этажей 44-75 и 77-108 необходимо делать пересадку на лифтовых узлах скай-лобби, что увеличивает время подъема.",
        "Полный цикл мойки фасада занимает 90-120 дней, поэтому внешнее остекление может покрываться песчаным налетом между проходами люлек.",
        "В дни новогодних праздников и по выходным трафик на бульваре Даунтауна парализуется многочасовыми пробками."
      ],
      airbnbHolidayHomesPolicy: "Ограничено ТСЖ: посуточная аренда разрешена только через сертифицированных операторов Armani или бутик-агентства с проверкой службы безопасности.",
      guestParkingReality: "Валет-паркинг через вход отеля Armani; количество бесплатных гостевых мест строго ограничено.",
      soundproofingRating: "Превосходная (STC 54 дБ, двойные виброразвязанные стены; абсолютная тишина выше 40-го этажа).",
      elevatorPeakWaitReality: "30-55 сек на экспресс-шаттлах; пересадка на скай-лобби добавляет 1-2 мин в утренний пик (8:30-9:30).",
      hiddenOperatingCosts: "Высокая абонентская плата за мощность охлаждения Empower (~2,500-4,000 AED/год) начисляется вне зависимости от расхода холода."
    },
    ar: {
      honestVerdict: "يظل برج خليفة العنوان الأكثر شهرة في العالم، حيث يقدم هيبة عالمية لا تضاهى وسيولة تخارج استثنائية. ومع ذلك، من منظور العائد الصافي، يتأثر المبنى بأعلى رسوم خدمات في دبي (~55.8 درهم/قدم²) والتحويلات الإلزامية عبر بهو السماء (Sky Lobby) للطوابق العليا.",
      strengths: [
        "قوة علامة تجارية عالمية منقطعة النظير تضمن سيولة بيع فورية ومكانة مرموقة للغاية.",
        "هندسة النواة المدعمة ثلاثية المحاور تلغي تماماً أي اهتزازات محسوسة أثناء عواصف الخليج.",
        "نفق مشاة خاص ومباشر يصل البناية بـ دبي مول ومرافق فندق أرماني."
      ],
      pitfallsAndWeaknesses: [
        "رسوم الخدمات السنوية الباهظة (55.8 درهم/قدم²) تخفض صافي العائد الإيجاري إلى ما بين 4.8% و 5.5%.",
        "يتعين على قاطني الطوابق 44-75 و 77-108 التبديل بين المصاعد عند بهو السماء، مما يضيف وقتاً للرحلة.",
        "تستغرق دورة تنظيف الواجهات الزجاجية الخارجية 90-120 يوماً، مما يسبب تراكم طبقة غبار رملية بين الدورات.",
        "تتسبب احتفالات رأس السنة وعطلات نهاية الأسبوع في داون تاون دبي باختناقات مرورية حادة على البوليفارد."
      ],
      airbnbHolidayHomesPolicy: "مقيد من اتحاد الملاك: يُسمح بالتأجير قصير الأجل فقط من خلال مشغلي أرماني المعتمدين مع تدقيق أمني مشدد.",
      guestParkingReality: "خدمة صف السيارات (فاليه) عبر مدخل فندق أرماني، مع مواقف ذاتية محدودة جداً للزوار.",
      soundproofingRating: "ممتاز (STC 54 ديسيبل بجدران مزدوجة مفصولة؛ هدوء شبه مطلق فوق الطابق الأربعين).",
      elevatorPeakWaitReality: "30-55 ثانية في المصاعد المكوكية السريعة؛ والتبديل في بهو السماء يضيف دقيقة إلى دقيقتين في الذروة الصباحية.",
      hiddenOperatingCosts: "رسوم سعة التبريد لشركة إمباور مرتفعة (2,500-4,000 درهم سنوياً كرسوم أساسية) تدفع بشكل إلزامي."
    },
    zh: {
      honestVerdict: "哈利法塔（Burj Khalifa）依然是全球最负盛名的地标物业，具备卓越的国际声誉与无与伦比的高端退出流动性。然而从纯租金收益角度看，高达 55.8 AED/平方英尺的迪拜最高物业费以及中高层住户必须在空中大堂换乘电梯的要求，在一定程度上压缩了净收益率与日常便捷度。",
      strengths: [
        "无可匹敌的全球顶级品牌号召力，保障超高净值买家群体的即时交易流动性。",
        "独特的支撑核心筒工程架构（Buttressed Core），在强季风与海湾风暴中几乎完全消除了高空晃动体感。",
        "配备直通迪拜商场（Dubai Mall）及阿玛尼酒店奢华配套的私属全天候冷气地下连廊。"
      ],
      pitfallsAndWeaknesses: [
        "高昂的年度物业费（55.8 AED/平方英尺）将实际净租金回报率摊薄至约 4.8% - 5.5%。",
        "44-75 层及 77-108 层的住户必须在空中换乘大堂换梯，高峰期增加了垂直出行耗时。",
        "整栋大楼外立面清洗周期长达 90-120 天，两轮高空作业间隙外立面玻璃容易积附沙漠浮尘。",
        "市中心每逢跨年夜、重大节庆及周末晚间，环形林荫大道容易出现严重交通拥堵。"
      ],
      airbnbHolidayHomesPolicy: "业主委员会严格管制：仅允许通过阿玛尼官方指定或特许精品管理商运营短租度假屋，且须经严密安保背景审查。",
      guestParkingReality: "主要通过阿玛尼酒店入口提供代客泊车（Valet）服务；住户访客自主停车位极其有限。",
      soundproofingRating: "极佳（STC 54 分贝双层声学解耦墙体；40层以上室内完全静谧）。",
      elevatorPeakWaitReality: "首层高速穿梭电梯候梯 30-55 秒；早高峰（8:30-9:30）空中大堂换乘需额外耗时 1-2 分钟。",
      hiddenOperatingCosts: "高额的 Empower 集中供冷基础容量维护费（每年约 2,500-4,000 迪拉姆固定支出），与实际用电量脱钩。"
    },
    de: {
      honestVerdict: "Der Burj Khalifa bleibt die weltweit renommierteste Trophy-Adresse mit unübertroffenem globalem Prestige und erstklassiger Wiederverkaufsliquidität. Aus reiner Mietrenditeperspektive wird die Immobilie jedoch durch die höchsten Servicegebühren Dubais (~55,8 AED/sq.ft) und obligatorische Sky-Lobby-Aufzugwechsel belastet.",
      strengths: [
        "Unerreichte globale Strahlkraft für unmittelbare Liquidität bei Ultra-High-Net-Worth-Käufern.",
        "Strebepfeiler-Kernstruktur (Buttressed Core) eliminiert spürbare Schwankungen bei Stürmen.",
        "Direkter privater Fußgängertunnel zur Dubai Mall und den Annehmlichkeiten des Armani Hotels."
      ],
      pitfallsAndWeaknesses: [
        "Extreme Servicegebühren (55,8 AED/sq.ft) reduzieren die Netto-Mietrendite auf ca. 4,8% - 5,5%.",
        "Bewohner der Etagen 44-75 und 77-108 müssen an Sky-Lobbies umsteigen, was Transferzeit kostet.",
        "Der Fensterreinigungszyklus dauert 90-120 Tage; Scheiben können zwischen den Durchgängen Sand ansetzen.",
        "Silvester und Wochenenden führen auf dem Downtown Boulevard zu erheblichen Verkehrsstaus."
      ],
      airbnbHolidayHomesPolicy: "Eingeschränkt durch HOA: Kurzzeitvermietung nur über lizenzierte Armani- oder Boutique-Betreiber mit strenger Sicherheitsprüfung gestattet.",
      guestParkingReality: "Valet-Service über den Eingang des Armani Hotels; begrenzte Besucher-Selbstparker-Plätze.",
      soundproofingRating: "Hervorragend (STC 54 dB, schallentkoppelte Doppelwände; oberhalb Stockwerk 40 nahezu lautlos).",
      elevatorPeakWaitReality: "30-55 Sek. an Express-Shuttles; Sky-Lobby-Umstieg addiert morgens (8:30-9:30) 1-2 Min.",
      hiddenOperatingCosts: "Hohe Empower-Bereitstellungsgebühren (~2.500-4.000 AED/Jahr feste Grundgebühr) unabhängig vom tatsächlichen Verbrauch."
    },
    fr: {
      honestVerdict: "Le Burj Khalifa demeure l'adresse la plus emblématique au monde, conférant un prestige planétaire inégalé et une excellente liquidité patrimoniale. Toutefois, en termes de rendement locatif pur, il est pénalisé par les charges de copropriété les plus élevées de Dubaï (~55,8 AED/pi²) et des transferts d'ascenseur obligatoires via sky lobby.",
      strengths: [
        "Notoriété mondiale absolue garantissant une liquidité immédiate auprès des acquéreurs fortunés.",
        "Ingénierie du noyau à contreforts éliminant pratiquement tout balancement perceptible lors des tempêtes.",
        "Tunnel piétonnier climatisé privé reliant directement le Dubai Mall et les services de l'Armani Hotel."
      ],
      pitfallsAndWeaknesses: [
        "Charges annuelles très élevées (55,8 AED/pi²), compressant le rendement net entre 4,8% et 5,5%.",
        "Les résidents des étages 44-75 et 77-108 doivent changer d'ascenseur au sky lobby, allongeant le trajet.",
        "Cycle de nettoyage des vitres de 90 à 120 jours ; le vitrage extérieur peut accumuler du sable entre deux passages.",
        "Circulation saturée sur le boulevard de Downtown lors du réveillon et des week-ends."
      ],
      airbnbHolidayHomesPolicy: "Restreint par la copropriété : location saisonnière réservée aux opérateurs agréés Armani sous contrôle de sécurité rigoureux.",
      guestParkingReality: "Service voiturier via l'entrée Armani Hotel ; places visiteurs libres limitées.",
      soundproofingRating: "Excellente (STC 54 dB, cloisons doubles découplées ; silence quasi total au-delà de l'étage 40).",
      elevatorPeakWaitReality: "30-55 s pour les navettes express ; la correspondance au sky lobby ajoute 1-2 min le matin.",
      hiddenOperatingCosts: "Frais de capacité de climatisation Empower élevés (~2 500-4 000 AED/an) dus quel que soit l'usage."
    },
    it: {
      honestVerdict: "Il Burj Khalifa rimane l'indirizzo trophy più prestigioso al mondo, offrendo uno status ineguagliabile e un'ottima liquidità di rivendita. Tuttavia, sotto il profilo della pura redditività locativa, risente delle spese condominiali più alte di Dubai (~55,8 AED/sq.ft) e del cambio ascensore obbligatorio tramite sky lobby per i piani alti.",
      strengths: [
        "Brand globale imbattibile che assicura liquidità immediata tra acquirenti ultra-facoltosi.",
        "Ingegneria del nucleo a contrafforti che azzera qualsiasi oscillazione percepibile durante le tempeste.",
        "Tunnel pedonale privato diretto verso il Dubai Mall e i servizi dell'Armani Hotel."
      ],
      pitfallsAndWeaknesses: [
        "Spese di gestione straordinarie (55,8 AED/sq.ft) che riducono il rendimento netto al 4,8% - 5,5%.",
        "I residenti dei piani 44-75 e 77-108 devono effettuare il cambio ascensore alla sky lobby.",
        "Ciclo di lavaggio vetrate di 90-120 giorni: polvere e sabbia possono depositarsi tra un passaggio e l'altro.",
        "Traffico del weekend e notte di Capodanno a Downtown provocano forti congestioni stradali."
      ],
      airbnbHolidayHomesPolicy: "Regolamentato: affitti brevi consentiti solo tramite operatori autorizzati Armani e previa verifica di sicurezza.",
      guestParkingReality: "Servizio car valet tramite l'ingresso dell'Armani Hotel; stalli per visitatori indipendenti limitati.",
      soundproofingRating: "Eccellente (STC 54 dB con pareti doppie disaccoppiate; silenzio assoluto sopra il piano 40).",
      elevatorPeakWaitReality: "30-55 sec per le navette express; il cambio alla sky lobby aggiunge 1-2 min nell'ora di punta mattutina.",
      hiddenOperatingCosts: "Elevati costi di capacità fissa Empower (~2.500-4.000 AED/anno) dovuti indipendentemente dall'utilizzo."
    },
    tr: {
      honestVerdict: "Burj Khalifa, dünyanın en prestijli simge adresi olmaya devam ederek eşsiz bir küresel saygınlık ve çıkış likiditesi sunar. Ancak saf kira getirisi açısından, Dubai'nin en yüksek aidatları (~55.8 AED/sq.ft) ve üst katlar için zorunlu sky lobby asansör aktarmaları nedeniyle net getiri baskılanmaktadır.",
      strengths: [
        "Ultra zengin alıcılar nezdinde anında likidite sağlayan rakipsiz küresel marka gücü.",
        "Üç kollu payandalı çekirdek (buttressed core) mühendisliği, fırtınalarda yüksek irtifa salınımını yok eder.",
        "Dubai Mall alışveriş merkezine ve Armani Hotel olanaklarına doğrudan özel klimalı yaya tüneli."
      ],
      pitfallsAndWeaknesses: [
        "Yüksek yıllık aidat masrafları (55.8 AED/sq.ft) net kira getirisini %4.8 - %5.5 bandına düşürmektedir.",
        "44-75 ve 77-108. kat sakinleri sky lobby aktarma katlarında asansör değiştirmek zorundadır.",
        "Dış cephe cam yıkama döngüsü 90-120 gün sürmektedir; sepetler arasında camlarda çöl tozu birikebilir.",
        "Downtown Dubai'de yılbaşı gecesi ve hafta sonları bulvar trafiğinde ciddi kilitlenmeler yaşanır."
      ],
      airbnbHolidayHomesPolicy: "Bina yönetimi tarafından kısıtlıdır: Kısa dönem tatil kiralama yalnızca lisanslı Armani veya butik acenteler aracılığıyla, sıkı güvenlik denetimiyle yapılabilir.",
      guestParkingReality: "Armani Hotel girişi üzerinden vale hizmeti; misafirler için ayrılmış bağımsız otopark yeri sınırlıdır.",
      soundproofingRating: "Kusursuz (STC 54 dB çift yalıtımlı duvarlar; 40. katın üzerinde mutlak sessizlik).",
      elevatorPeakWaitReality: "Zemin kat ekspres asansörlerinde 30-55 saniye; sky lobby aktarması sabah yoğun saatlerde 1-2 dakika ekler.",
      hiddenOperatingCosts: "Kullanımdan bağımsız olarak ödenen yüksek Empower kapasite güvence bedeli (~2.500-4.000 AED/yıl)."
    },
    hi: {
      honestVerdict: "बुर्ज खलीफा दुनिया का सबसे प्रतिष्ठित ट्रॉफी पता बना हुआ है, जो अद्वितीय वैश्विक प्रतिष्ठा और उत्कृष्ट निकास तरलता प्रदान करता है। हालांकि, शुद्ध किराये की उपज के दृष्टिकोण से, यह दुबई के उच्चतम सेवा शुल्क (~55.8 AED/वर्ग फुट) और ऊपरी मंजिलों के लिए अनिवार्य स्काई लॉबी लिफ्ट ट्रांसफर से प्रभावित है।",
      strengths: [
        "अतुलनीय वैश्विक ब्रांड शक्ति जो अत्यधिक धनी खरीदारों के बीच तत्काल तरलता सुनिश्चित करती है।",
        "बटरेस्ड कोर इंजीनियरिंग खाड़ी के तूफानों के दौरान ऊंचाई पर होने वाले कंपन को समाप्त करती है।",
        "दुबई मॉल और अरमानी होटल की सुविधाओं के लिए सीधा निजी पैदल वातानुकूलित सुरंग संपर्क।"
      ],
      pitfallsAndWeaknesses: [
        "अत्यधिक वार्षिक सेवा शुल्क (55.8 AED/वर्ग फुट) शुद्ध किराये की उपज को घटाकर ~4.8% - 5.5% कर देता है।",
        "44-75 और 77-108 मंजिलों के निवासियों को स्काई लॉबी में लिफ्ट बदलनी पड़ती है, जिससे यात्रा समय बढ़ता है।",
        "खिड़की सफाई चक्र 90-120 दिनों का है, जिसका अर्थ है कि सफाई दौरों के बीच बाहरी शीशों पर रेत जमा हो सकती है।",
        "डाउनटाउन दुबई में नए साल की पूर्व संध्या और सप्ताहांत पर बुलेवार्ड में भारी ट्रैफिक जाम होता है।"
      ],
      airbnbHolidayHomesPolicy: "एचओए द्वारा प्रतिबंधित: अल्पकालिक किराये की अनुमति केवल लाइसेंस प्राप्त अरमानी या बुटीक ऑपरेटरों के माध्यम से सख्त सुरक्षा जांच के बाद है।",
      guestParkingReality: "अरमानी होटल प्रवेश द्वार के माध्यम से वैलेट सेवा; आगंतुकों के लिए सीमित समर्पित पार्किंग बे।",
      soundproofingRating: "उत्कृष्ट (एसटीसी 54 डीबी डबल डीकूपल्ड दीवारें; 40वीं मंजिल के ऊपर बिल्कुल शांत वातावरण)।",
      elevatorPeakWaitReality: "ग्राउंड एक्सप्रेस शटल पर 30-55 सेकंड; सुबह 8:30-9:30 बजे स्काई लॉबी ट्रांसफर में 1-2 मिनट अतिरिक्त लगते हैं।",
      hiddenOperatingCosts: "उच्च एम्पावर क्षमता मांग शुल्क (~2,500-4,000 AED/वर्ष आधार शुल्क) एसी उपयोग के बावजूद देय है।"
    },
    ur: {
      honestVerdict: "برج خلیفہ دنیا کا سب سے معتبر اور قابل شناخت پتہ ہے، جو بے مثال عالمی وقار اور زبردست کیپٹل لیکویڈیٹی فراہم کرتا ہے۔ تاہم، خالص کرائے کے منافع کے لحاظ سے، یہ دبئی کے سب سے زیادہ سروس چارجز (~55.8 درہم فی مربع فٹ) اور بالائی رہائش گاہوں کے لیے اسکائی لابی لفٹ ٹرانسفر کی وجہ سے کچھ متاثر ہوتا ہے۔",
      strengths: [
        "بے مثال عالمی برانڈ ویلیو جو فوری فروخت کی لیکویڈیٹی اور امراء میں خصوصی وقار کی ضمانت دیتی ہے۔",
        "بٹریسڈ کور انجینئرنگ خلیجی طوفانوں کے دوران اونچائی پر عمارت کے جھولنے کے احساس کو ختم کر دیتی ہے۔",
        "دبئی مال اور ارمانی ہوٹل کی سہولیات تک براہ راست نجی ایئر کنڈیشنڈ پیدل ٹنل رابطہ۔"
      ],
      pitfallsAndWeaknesses: [
        "انتہائی زیادہ سالانہ سروس چارجز (55.8 درہم فی مربع فٹ) خالص کرائے کے منافع کو کم کر کے 4.8% تا 5.5% کر دیتے ہیں۔",
        "منزل 44 تا 75 اور 77 تا 108 کے رہائشیوں کو اسکائی لابی میں لفٹ بدلنی پڑتی ہے، جس سے وقت زیادہ لگتا ہے۔",
        "کھڑکیوں کی صفائی کا مکمل چکر 90 تا 120 دن لیتا ہے، یعنی دو صفائیوں کے درمیان ریت جم سکتی ہے۔",
        "ڈاؤن ٹاؤن دبئی میں نئے سال کی رات اور اختتام ہفتہ پر بلیوارڈ پر شدید ٹریفک جام دیکھنے میں آتا ہے۔"
      ],
      airbnbHolidayHomesPolicy: "انتظامیہ کی طرف سے سخت پابندی: مختصر مدت کے لیے کرایہ پر دینا صرف لائسنس یافتہ ارمانی یا خصوصی آپریٹرز کے ذریعے سخت سیکیورٹی جانچ کے بعد ہی ممکن ہے۔",
      guestParkingReality: "ارمانی ہوٹل کے راستے ویلٹ سروس؛ مہمانوں کی خود کار پارکنگ کے لیے محدود جگہیں دستیاب ہیں۔",
      soundproofingRating: "شاندار (STC 54 dB ڈبل ڈی کپلڈ دیواریں؛ 40 ویں منزل سے اوپر مکمل خاموشی)۔",
      elevatorPeakWaitReality: "ایکسپریس شٹلز پر 30 تا 55 سیکنڈ؛ صبح کے رش میں اسکائی لابی ٹرانسفر میں 1 تا 2 منٹ اضافی لگتے ہیں۔",
      hiddenOperatingCosts: "ایم پاور کے زیادہ کیپیسٹی چارجز (تقریباً 2,500 تا 4,000 درہم سالانہ فکسڈ چارجز) ایئر کنڈیشن کے استعمال کے بغیر بھی واجب الادا ہیں۔"
    }
  },
  "mercedes-benz-places": {
    en: {
      honestVerdict: "A futuristic hyper-luxury statement blending automotive aerodynamics with skyline architecture. The inclusion of private vehicular lifts and high-altitude plunge pools creates peerless novelty and high ultra-luxury short-term yields, though specialised mechanics entail above-average annual maintenance reserve charges.",
      strengths: [
        "First-of-its-kind Mercedes-Benz architectural design language with solar-integrated smart facade.",
        "Incomparable unobstructed Downtown panoramic views facing Burj Khalifa.",
        "Private plunge pool and smart home automation integrated directly into every residence."
      ],
      pitfallsAndWeaknesses: [
        "Service charge is at the upper end of Downtown/Business Bay spectrum (~38 AED/sq.ft).",
        "Curved aerodynamic balconies require periodic window-washing robotics maintenance.",
        "Delivery scheduled for late 2026; capital commitment required prior to handover."
      ],
      airbnbHolidayHomesPolicy: "Permitted with luxury boutique management; targeted at UHNW automotive and executive visitors.",
      guestParkingReality: "Full VIP valet service with dedicated basement visitor bays and EV fast-charging.",
      soundproofingRating: "STC 58 dB (Triple-glazed acoustic laminate; zero Sheikh Zayed Road intrusion).",
      elevatorPeakWaitReality: "< 30 seconds with destination-dispatch high-speed Otis lifts.",
      hiddenOperatingCosts: "Higher annual chiller capacity charges and private pool mechanical servicing."
    },
    ru: {
      honestVerdict: "Футуристический манифест гипер-роскоши, объединяющий автомобильную аэродинамику Mercedes-Benz с высотной архитектурой. Наличие персональных автомобильных лифтов и видовых бассейнов создает уникальный статус и высокую доходность в премиальной аренде, хотя сложная механика требует повышенных взносов в фонд обслуживания.",
      strengths: [
        "Первый в мире архитектурный проект под брендом Mercedes-Benz с фотоэлектрическим 'умным' фасадом.",
        "Непревзойденные панорамные виды на Burj Khalifa и сверкающий центр Даунтауна.",
        "Индивидуальный инфинити-бассейн и система автоматизации 'умный дом' в каждой резиденции."
      ],
      pitfallsAndWeaknesses: [
        "Сервисные сборы находятся на верхней границе цен для Даунтауна и Business Bay (~38 AED/кв. фут).",
        "Изогнутые аэродинамические балконы требуют регулярного обслуживания роботизированных систем мойки остекления.",
        "Завершение строительства запланировано на конец 2026 года; требуется фиксация капитала на этапе стройки."
      ],
      airbnbHolidayHomesPolicy: "Разрешена посуточная аренда через премиальные бутик-управляющие компании для топ-менеджеров и автоэнтузиастов.",
      guestParkingReality: "VIP-валет сервис, гостевые места на подземном паркинге и станции ультрабыстрой зарядки электромобилей.",
      soundproofingRating: "STC 58 дБ (Тройной триплекс с акустической пленкой; полное отсутствие шума шоссе шейха Зайда).",
      elevatorPeakWaitReality: "< 30 секунд благодаря скоростным лифтам Otis с интеллектуальным распределением вызовов.",
      hiddenOperatingCosts: "Повышенная ставка за мощность кондиционирования и ежегодная сервисная калибровка насосов частных бассейнов."
    },
    ar: {
      honestVerdict: "بيان معماري فائق الفخامة يدمج بين الديناميكا الهوائية للسيارات وهندسة ناطحات السحاب. يوفر إدراج مصاعد السيارات الخاصة والمسابح المعلقة عوائد إيجارية استثنائية ونخبوية منقطعة النظير، على الرغم من أن التجهيزات الميكانيكية المتطورة تفرض رسوم صيانة دورية أعلى من المتوسط.",
      strengths: [
        "أول لغة تصميم معمارية من نوعها مستوحاة من مرسيدس-بنز مع واجهة ذكية مدمجة بالطاقة الشمسية.",
        "إطلالات بانورامية مفتوحة ومباشرة على برج خليفة وأفق داون تاون دبي.",
        "مسبح خاص وتقنيات المنازل الذكية مدمجة في كل شقة سكنية."
      ],
      pitfallsAndWeaknesses: [
        "رسوم الخدمات تعتبر في الفئة العليا لداون تاون والخليج التجاري (~38 درهم/قدم²).",
        "تتطلب الشرفات المنحنية صيانة دورية لروبوتات تنظيف النوافذ الهوائية.",
        "التسليم مقرر أواخر عام 2026؛ مما يتطلب التزاماً برأس المال قبل إتمام التسليم."
      ],
      airbnbHolidayHomesPolicy: "مسموح به بإدارة بوتيك فاخرة تستهدف زوار الأعمال ورواد فعاليات السيارات الفارهة.",
      guestParkingReality: "خدمة صف سيارات VIP متكاملة مع مواقف مخصصة للزوار ومحطات شحن فائق للسيارات الكهربائية.",
      soundproofingRating: "STC 58 ديسيبل (زجاج ثلاثي الطبقات؛ حجب تام لضوضاء شارع الشيخ زايد).",
      elevatorPeakWaitReality: "أقل من 30 ثانية بفضل مصاعد أوتيس الذكية فائقة السرعة.",
      hiddenOperatingCosts: "رسوم أعلى لسعة تبريد المناطق وصيانة المضخات والمعدات الميكانيكية للمسابح الخاصة."
    },
    zh: {
      honestVerdict: "将汽车流体动力学与未来主义天际线完美融合的超奢地标。专属超级跑车入户电梯与高空私人悬臂泳池带来无可替代的稀缺性与超高短租溢价，但专属液压及高空水系机械体系也意味着高于区域均值的年度设备维保基金。",
      strengths: [
        "全球首座梅赛德斯-奔驰（Mercedes-Benz）品牌超级住宅，配备太阳能光伏一体化智能幕墙。",
        "正对哈利法塔无遮挡全景，尽揽市中心绝美天际线。",
        "每套住宅均独家配备私人悬挑冷水泳池与深度集成的顶级全屋智能家居系统。"
      ],
      pitfallsAndWeaknesses: [
        "物业费处于市中心及商务湾上限水平（约 38 AED/平方英尺）。",
        "大曲率流线型气动外阳台需要专业外墙爬索机器人定期进行特种保洁维保。",
        "预计交付时间为 2026 年底，在项目正式竣工交房前需锁定大额投资资金。"
      ],
      airbnbHolidayHomesPolicy: "允许通过特许奢华精品托管机构开展高端短租，面向全球超跑车主与跨国高管人群。",
      guestParkingReality: "全天候 VIP 代客泊车服务，配备专属地下访客车位与超级快速充电桩设施。",
      soundproofingRating: "STC 58 分贝（三层夹胶特种隔音玻璃；彻底隔绝谢赫扎耶德路任何主干道噪音）。",
      elevatorPeakWaitReality: "搭载 Otis 目的地派梯系统的超高速电梯，平均候梯时间小于 30 秒。",
      hiddenOperatingCosts: "较高的夏季集中制冷备用负荷费与高空私人泳池水力过滤系统的年度维保专项提存。"
    },
    de: {
      honestVerdict: "Ein futuristisches Luxus-Statement, das Fahrzeug-Aerodynamik mit Skyline-Architektur verbindet. Private Fahrzeug-Aufzüge und Infinity-Pools bieten einzigartige Exklusivität und erstklassige Kurzzeit-Mietrenditen, erfordern aber überdurchschnittliche Rücklagen für Spezialtechnik.",
      strengths: [
        "Weltweit erste Mercedes-Benz-Architektur mit solarintegrierter intelligenter Fassade.",
        "Unverbauter Panoramablick auf den Burj Khalifa und die Downtown-Skyline.",
        "Privater Pool und integrierte Smart-Home-Technologie in jeder einzelnen Residenz."
      ],
      pitfallsAndWeaknesses: [
        "Servicegebühren am oberen Ende des Downtown/Business Bay Spektrums (~38 AED/sq.ft).",
        "Aerodynamisch geschwungene Balkone erfordern regelmäßige Wartung der Fensterputzrobotik.",
        "Übergabe für Ende 2026 geplant; Kapitalbindung vor Fertigstellung erforderlich.",
      ],
      airbnbHolidayHomesPolicy: "Erlaubt über Luxus-Boutique-Verwalter; maßgeschneidert für anspruchsvolle Geschäftsreisende.",
      guestParkingReality: "VIP-Valet-Service mit Tiefgaragenstellplätzen für Besucher und EV-Schnellladestationen.",
      soundproofingRating: "STC 58 dB (Dreifach verglastes Akustiklaminat; kein Lärm von der Sheikh Zayed Road).",
      elevatorPeakWaitReality: "< 30 Sekunden dank intelligenter Hochgeschwindigkeitsaufzüge von Otis.",
      hiddenOperatingCosts: "Höhere Fernkälte-Kapazitätsgebühren und Wartungskosten für private Pools."
    },
    fr: {
      honestVerdict: "Une prouesse hyper-luxueuse alliant aérodynamisme automobile et architecture verticale. Les ascenseurs pour voitures privées et les piscines suspendues créent une valeur locative exceptionnelle, même si ces équipements sophistiqués impliquent des frais d'entretien supérieurs à la moyenne.",
      strengths: [
        "Première signature architecturale Mercedes-Benz avec façade solaire intelligente.",
        "Vues panoramiques imprenables sur le Burj Khalifa et le centre de Dubaï.",
        "Piscine privée et domotique intégrées au sein de chaque résidence."
      ],
      pitfallsAndWeaknesses: [
        "Charges dans la fourchette haute de Downtown et Business Bay (~38 AED/pi²).",
        "Les balcons profilés nécessitent une maintenance régulière des systèmes robotisés de nettoyage.",
        "Livraison prévue fin 2026 ; engagement de capital requis en phase de chantier."
      ],
      airbnbHolidayHomesPolicy: "Autorisé via conciergerie de luxe pour une clientèle d'affaires et de collectionneurs.",
      guestParkingReality: "Service voiturier VIP complet, stationnement visiteurs en sous-sol et bornes de recharge rapide.",
      soundproofingRating: "STC 58 dB (Triple vitrage acoustique laminé ; insonorisation absolue face à Sheikh Zayed Road).",
      elevatorPeakWaitReality: "< 30 secondes avec ascenseurs rapides Otis à sélection de destination.",
      hiddenOperatingCosts: "Frais de climatisation urbaine plus élevés et révision mécanique des piscines privées."
    },
    it: {
      honestVerdict: "Una dichiarazione futuristica di iper-lusso che unisce l'aerodinamica automobilistica all'architettura verticale. Gli ascensori per supercar e le piscine a sfioro private generano rendite eccezionali, sebbene la sofisticata meccanica richieda maggiori riserve di manutenzione.",
      strengths: [
        "Prima architettura residenziale firmata Mercedes-Benz con facciata fotovoltaica intelligente.",
        "Vista panoramica mozzafiato e senza ostacoli sul Burj Khalifa.",
        "Piscina privata e domotica all'avanguardia integrate in ciascuna residenza."
      ],
      pitfallsAndWeaknesses: [
        "Spese condominiali nella fascia alta di Downtown/Business Bay (~38 AED/sq.ft).",
        "I balconi sagomati richiedono manutenzione periodica dei robot per la pulizia vetri.",
        "Consegna prevista per fine 2026; impegno di capitale richiesto prima del rogito."
      ],
      airbnbHolidayHomesPolicy: "Consentito con gestione concierge di lusso per dirigenti e collezionisti esigenti.",
      guestParkingReality: "Servizio car valet VIP con colonnine di ricarica rapida e parcheggio visitatori interrato.",
      soundproofingRating: "STC 58 dB (Triplo vetro acustico laminato; nessun rumore da Sheikh Zayed Road).",
      elevatorPeakWaitReality: "< 30 secondi con ascensori Otis ad alta velocità e smistamento intelligente.",
      hiddenOperatingCosts: "Costi di capacità termica più alti e collaudi periodici degli impianti piscina."
    },
    tr: {
      honestVerdict: "Otomotiv aerodinamiğini gökdelen mimarisiyle harmanlayan fütüristik bir hiper-lüks başyapıt. Özel araç asansörleri ve yüksek irtifa sonsuzluk havuzları benzersiz bir ayrıcalık ve yüksek kısa dönem kira getirisi sunarken, özel mekanik altyapı ortalama üstü bakım rezervi gerektirir.",
      strengths: [
        "Güneş enerjisi entegreli akıllı cepheye sahip ilk Mercedes-Benz mimari projesi.",
        "Burj Khalifa'ya bakan kesintisiz ve benzersiz Downtown panoraması.",
        "Her daireye doğrudan entegre edilmiş özel havuz ve akıllı ev otomasyonu."
      ],
      pitfallsAndWeaknesses: [
        "Aidat bedelleri Downtown/Business Bay bölgesinin üst sınırındadır (~38 AED/sq.ft).",
        "Kavisli aerodinamik balkonlar robotik cam yıkama sistemlerinin düzenli bakımını gerektirir.",
        "Teslim tarihi 2026 sonu olarak planlanmıştır; devir öncesi sermaye bağlamayı gerektirir."
      ],
      airbnbHolidayHomesPolicy: "Lüks butik yönetim firmaları aracılığıyla izin verilmektedir; elit iş ve turizm profiline yöneliktir.",
      guestParkingReality: "Elektrikli araç hızlı şarj ünitelerine sahip tam VIP vale ve misafir otoparkı.",
      soundproofingRating: "STC 58 dB (Üç katmanlı akustik lamine cam; Sheikh Zayed Road gürültüsü tamamen engellenir).",
      elevatorPeakWaitReality: "Otis akıllı yönlendirmeli hızlı asansörlerle 30 saniyenin altında bekleme.",
      hiddenOperatingCosts: "Daha yüksek bölge soğutma kapasite ücretleri ve özel havuz mekanik bakım payı."
    },
    hi: {
      honestVerdict: "एक भविष्यवादी हाइपर-लक्जरी परियोजना जो ऑटोमोटिव एरोडायनामिक्स को गगनचुंबी वास्तुकला के साथ जोड़ती है। निजी वाहन लिफ्ट और निजी प्लंज पूल अद्वितीय आकर्षण और उच्च अल्पकालिक प्रतिफल प्रदान करते हैं, हालांकि विशेष उपकरणों के लिए औसत से अधिक रखरखाव की आवश्यकता होती है।",
      strengths: [
        "सौर-एकीकृत स्मार्ट अग्रभाग के साथ अपनी तरह का पहला मर्सिडीज-बेंज वास्तुशिल्प डिजाइन।",
        "बुर्ज खलीफा की ओर देखने वाला अतुलनीय और निर्बाध डाउनटाउन मनोरम दृश्य।",
        "प्रत्येक निवास में सीधे एकीकृत निजी प्लंज पूल और स्मार्ट होम ऑटोमेशन।"
      ],
      pitfallsAndWeaknesses: [
        "सेवा शुल्क डाउनटाउन/बिजनेस बे श्रेणी के ऊपरी स्तर पर है (~38 AED/वर्ग फुट)।",
        "घुमावदार बालकनियों को रोबोटिक खिड़की सफाई प्रणालियों के नियमित रखरखाव की आवश्यकता होती है।",
        "हैंडओवर 2026 के अंत में निर्धारित है; पूरा होने से पहले पूंजी निवेश की आवश्यकता है।"
      ],
      airbnbHolidayHomesPolicy: "लक्जरी बुटीक प्रबंधन के माध्यम से अनुमति; शीर्ष व्यवसायियों और वैश्विक पर्यटकों के लिए आदर्श।",
      guestParkingReality: "समर्पित बेसमेंट विज़िटर बे और ईवी फास्ट-चार्जिंग के साथ पूर्ण वीआईपी वैलेट सेवा।",
      soundproofingRating: "एसटीसी 58 डीबी (ट्रिपल-ग्लेज़्ड ध्वनिक लैमिनेट; राजमार्ग के शोर से पूर्ण सुरक्षा)।",
      elevatorPeakWaitReality: "हाई-स्पीड ओटिस लिफ्ट के साथ 30 सेकंड से कम प्रतीक्षा समय।",
      hiddenOperatingCosts: "उच्च चिलर क्षमता शुल्क और निजी पूल उपकरणों के आवधिक रखरखाव खर्च।"
    },
    ur: {
      honestVerdict: "ایک جدید ترین ہائپر لگژری عمارت جو مرسڈیز بینز آٹوموٹو ڈیزائن کو اسکائی لائن آرکیٹیکچر کے ساتھ یکجا کرتی ہے۔ اپارٹمنٹ کے اندر کار لفٹ اور ذاتی سوئمنگ پولز بے مثال کشش اور شاندار کرایہ منافع فراہم کرتے ہیں، تاہم خصوصی ہائیڈرولکس کے باعث مینٹیننس فیس معمول سے زیادہ ہے۔",
      strengths: [
        "شمسی پینلز سے آراستہ اسمارٹ فساڈ کے ساتھ اپنی نوعیت کا پہلا مرسڈیز بینز رہائشی شاہکار۔",
        "برج خلیفہ اور ڈاؤن ٹاؤن کے سامنے بلا روک ٹوک پینورامک نظارے۔",
        "ہر اپارٹمنٹ میں ذاتی پلنج پول اور مکمل اسمارٹ ہوم سسٹم کی تنصیب۔"
      ],
      pitfallsAndWeaknesses: [
        "سروس چارجز ڈاؤن ٹاؤن اور بزنس بے کے بالائی زمرے میں آتے ہیں (~38 درہم فی مربع فٹ)۔",
        "خمیدہ ایروڈائنامک بالکونیوں کے لیے روبوٹک ونڈو واشنگ سسٹمز کی باقاعدہ دیکھ بھال ضروری ہے۔",
        "تکمیل 2026 کے اواخر میں شیڈول ہے؛ تکمیل سے قبل سرمائے کی وابستگی درکار ہے۔"
      ],
      airbnbHolidayHomesPolicy: "پرتعیش بوتیک مینجمنٹ کے ذریعے شارٹ ٹرم رینٹل کی اجازت ہے جو بین الاقوامی امراء کے لیے موزوں ہے۔",
      guestParkingReality: "مہمانوں کے لیے زیر زمین پارکنگ اور الیکٹرک چارجنگ کے ساتھ مکمل وی آئی پی ویلٹ سروس۔",
      soundproofingRating: "STC 58 dB (ٹرپل گلیزڈ صوتی گلاس؛ شیخ زاید روڈ کا شور مکمل طور پر غائب)۔",
      elevatorPeakWaitReality: "اوٹیس اسمارٹ ڈسپیچ لفٹوں کے ساتھ 30 سیکنڈ سے بھی کم انتظار کا وقت۔",
      hiddenOperatingCosts: "ڈسٹرکٹ کولنگ کے زیادہ فکسڈ چارجز اور ذاتی پول پمپ سسٹمز کی سالانہ سروسنگ۔"
    }
  },
  "bugatti-residences": {
    en: {
      honestVerdict: "A true collector's trophy asset with immense brand scarcity. The private car elevators and Riviera aesthetic attract global ultra-high-net-worth petrolheads and trophy collectors. Capital appreciation and short-term event yields (F1, Dubai World Cup) are exceptionally high, though operational expenses reflect specialized hydraulic and pool infrastructure.",
      strengths: [
        "Unprecedented novelty of private in-unit supercar display garages.",
        "Prime canal-front position with panoramic Burj Khalifa and water vistas.",
        "Very limited total inventory of 182 units ensuring exclusive supply."
      ],
      pitfallsAndWeaknesses: [
        "High annual service charge (~36 AED/sq.ft) due to specialized vehicular elevator maintenance.",
        "During high-volume evening arrivals, vehicular lift waiting times can exceed 3-4 minutes.",
        "Business Bay Marasi Drive experiences commuter traffic delays between 18:00 and 19:30."
      ],
      airbnbHolidayHomesPolicy: "Permitted via VIP boutique concierge services; extreme peak nightly rates during major Dubai events.",
      guestParkingReality: "Dedicated VIP valet service with supercar display concourse in the main lobby.",
      soundproofingRating: "STC 57 dB (Heavy structural dampening prevents lift shaft vibrations from entering living areas).",
      elevatorPeakWaitReality: "< 25 sec for passenger lifts; ~90 sec turnaround cycle for automotive elevator.",
      hiddenOperatingCosts: "Private pool and hydraulic lift annual maintenance levies added to standard service fees."
    },
    ru: {
      honestVerdict: "Подлинный трофейный актив коллекционного уровня с исключительной брендовой ценностью. Персональные автомобильные лифты и эстетика Французской Ривьеры привлекают мировых коллекционеров и супербогатых автолюбителей. Потенциал роста стоимости и доходность во время крупных событий (F1, World Cup) максимальны, однако операционные затраты отражают наличие сложной гидравлики.",
      strengths: [
        "Беспрецедентная возможность парковать суперкар прямо в гостиной пентхауса.",
        "Первая линия Дубайского водного канала с прямыми панорамами на Burj Khalifa.",
        "Эксклюзивный лимитированный пул всего из 182 резиденций, исключающий перенасыщение рынка."
      ],
      pitfallsAndWeaknesses: [
        "Высокие ежегодные сервисные сборы (~36 AED/кв. фут) из-за обслуживания гидравлических автоподъемников.",
        "В вечерние часы ожидания автомобильного лифта может доходить до 3-4 минут при одновременном заезде нескольких резидентов.",
        "На набережной Marasi Drive в Business Bay возможны заторы в вечерний час пик с 18:00 до 19:30."
      ],
      airbnbHolidayHomesPolicy: "Разрешено через аккредитованные VIP-консьерж сервисы; рекордные суточные ставки в период ключевых выставок и Гран-при.",
      guestParkingReality: "Эксклюзивный валет-паркинг с парадной зоной экспозиции суперкаров в центральном лобби.",
      soundproofingRating: "STC 57 дБ (Тяжелые виброизоляционные демпферы изолируют жилые зоны от шахт автолифтов).",
      elevatorPeakWaitReality: "< 25 сек для пассажирских кабин; около 90 сек цикл подачи автомобильного лифта.",
      hiddenOperatingCosts: "Специальные взносы на сертифицированное обслуживание гидравлических автомобильных подъемников."
    },
    ar: {
      honestVerdict: "أصل استثماري ونخبوي فريد لهواة جمع التحف مع ندرة استثنائية للعلامة التجارية. تجذب مصاعد السيارات الخاصة وجماليات الريفييرا الفرنسية أصحاب الثروات الفائقة. يحقق المبنى عوائد خيالية خلال الفعاليات الكبرى، على الرغم من أن تكاليف التشغيل تعكس البنية التحتية الهيدروليكية المعقدة.",
      strengths: [
        "ميزة غير مسبوقة لعرض السيارات الخارقة داخل كراجات زجاجية مدمجة بالصالات السكنية.",
        "موقع متميز مباشرة على واجهة قناة دبي المائية مع إطلالات بانورامية على برج خليفة.",
        "معروض حصري محدود للغاية يبلغ 182 وحدة سكنية فقط مما يضمن ندرة مستمرة."
      ],
      pitfallsAndWeaknesses: [
        "رسوم خدمات سنوية مرتفعة (~36 درهم/قدم²) نظراً لصيانة مصاعد السيارات التخصصية.",
        "خلال فترات الوصول المسائية المتزامنة، قد يتجاوز وقت انتظار مصعد المركبات 3-4 دقائق.",
        "يشهد شارع مراسي درايف في الخليج التجاري ازدحاماً مرورياً بين 18:00 و 19:30."
      ],
      airbnbHolidayHomesPolicy: "مسموح به عبر خدمات الكونسيرج الفاخرة؛ أسعار إيجار يومية قياسية خلال الفعاليات الكبرى.",
      guestParkingReality: "خدمة صف سيارات VIP مخصصة مع ساحة استعراض للسيارات الفارهة في الردهة الرئيسية.",
      soundproofingRating: "STC 57 ديسيبل (عزل إنشائي متطور يمنع اهتزازات مصاعد السيارات من الوصول لغرف النوم).",
      elevatorPeakWaitReality: "أقل من 25 ثانية لمصاعد الركاب؛ ودورة تقارب 90 ثانية لمصعد السيارات.",
      hiddenOperatingCosts: "رسوم صيانة ميكانيكية إضافية للمصاعد الهيدروليكية وأنظمة المسابح الخاصة."
    },
    zh: {
      honestVerdict: "具备极致品牌稀缺性的全球顶级藏家艺术资产。私人专属超跑入户电梯与法国蔚蓝海岸设计语言深深吸引着全球超级富豪与跑车收藏家。资本增值潜力及重大国际赛事（F1、迪拜赛马世界杯）期间的短租回报极其可观，但高端水利与液压设备维保费用亦高于普通豪宅。",
      strengths: [
        "行业首创将顶级超级跑车作为室内艺术品停放于私享客厅的尊贵体验。",
        "雄踞迪拜水运运河头排正席，拥有哈利法塔与壮丽水系的极致全景天际线。",
        "全球限量仅 182 席奢华定制住宅，严格把控供应上限，保障长久稀缺性。"
      ],
      pitfallsAndWeaknesses: [
        "由于特种汽车高速提升电梯的严苛维保要求，年度物业费较高（约 36 AED/平方英尺）。",
        "傍晚多位住户集中归家高峰时段，车辆垂直升降等待时间可能达 3-4 分钟。",
        "商务湾 Marasi Drive 运河路段在 18:00 至 19:30 晚高峰存在一定车行缓行。"
      ],
      airbnbHolidayHomesPolicy: "支持通过授权的顶级贵宾礼宾机构运营奢华短租，重大国际峰会与赛事期间日租金收益极具爆发力。",
      guestParkingReality: "配备超跑专属迎宾展示落客区的全天候 VIP 代客泊车服务。",
      soundproofingRating: "STC 57 分贝（重型结构减震抗噪阻尼层，杜绝垂直车梯井道震动传入居住区）。",
      elevatorPeakWaitReality: "客用高速电梯等待时间小于 25 秒；车辆垂直升降往返运行周期约为 90 秒。",
      hiddenOperatingCosts: "私属恒温泳池与特种重型液压提升系统的专属年度维保专项提存。"
    },
    de: {
      honestVerdict: "Ein echtes Sammler-Trophy-Asset von immenser Markenseltenheit. Die privaten Autoaufzüge und die Riviera-Ästhetik sprechen weltweite Milliardäre an. Wertsteigerungspotenzial und Event-Mietrenditen (F1, Dubai World Cup) sind überragend, wobei die Betriebskosten die Spezialhydraulik widerspiegeln.",
      strengths: [
        "Spektakuläre private Fahrzeug-Präsentationsgaragen direkt in der Wohnung.",
        "Beste Lage direkt am Dubai-Kanal mit freiem Blick auf den Burj Khalifa.",
        "Strikte Limitierung auf nur 182 Einheiten sichert dauerhafte Exklusivität."
      ],
      pitfallsAndWeaknesses: [
        "Hohe jährliche Servicegebühren (~36 AED/sq.ft) wegen Wartung der Auto-Aufzüge.",
        "Bei gleichzeitigem Eintreffen mehrerer Bewohner abends Wartezeiten von 3-4 Min. am Pkw-Lift.",
        "Der Marasi Drive in Business Bay hat zwischen 18:00 und 19:30 Uhr erhöhtes Verkehrsaufkommen."
      ],
      airbnbHolidayHomesPolicy: "Über VIP-Concierge-Verwalter erlaubt; extreme Spitzenpreise während Großveranstaltungen.",
      guestParkingReality: "VIP-Valet-Service mit Supercar-Showroom-Zone in der Hauptlobby.",
      soundproofingRating: "STC 57 dB (Schwere Schwingungsdämpfung schirmt Aufzugsschächte von Wohnräumen ab).",
      elevatorPeakWaitReality: "< 25 Sek. für Personenlifte; ca. 90 Sek. Umlaufzyklus für den Pkw-Lift.",
      hiddenOperatingCosts: "Sonderumlagen für private Pools und Hydraulikwartung zusätzlich zu Basiskosten."
    },
    fr: {
      honestVerdict: "Un actif patrimonial d'exception pour collectionneurs doté d'une rareté de marque absolue. Les ascenseurs pour supercars et l'esthétique Côte d'Azur séduisent les grandes fortunes mondiales. La plus-value et les rendements locatifs lors des grands événements sont exceptionnels.",
      strengths: [
        "Concept avant-gardiste de garage vitré privé directement intégré au salon.",
        "Position de premier plan en bord de canal avec vues panoramiques sur le Burj Khalifa.",
        "Collection ultra-exclusive de seulement 182 résidences préservant la valeur à long terme."
      ],
      pitfallsAndWeaknesses: [
        "Charges annuelles élevées (~36 AED/pi²) en raison de l'entretien des monte-voitures.",
        "En heure de pointe du soir, l'attente pour l'ascenseur pour véhicules peut atteindre 3-4 minutes.",
        "Le boulevard Marasi Drive à Business Bay subit des ralentissements entre 18h00 et 19h30."
      ],
      airbnbHolidayHomesPolicy: "Autorisé via conciergerie VIP ; tarifs à la nuitée records lors des temps forts dubaïotes.",
      guestParkingReality: "Voiturier VIP avec esplanade d'exposition pour supercars dans le hall d'accueil.",
      soundproofingRating: "STC 57 dB (Amortissement structurel lourd isolant parfaitement les gaines d'ascenseur).",
      elevatorPeakWaitReality: "< 25 s pour les ascenseurs passagers ; rotation de ~90 s pour le monte-charge automobile.",
      hiddenOperatingCosts: "Provisions d'entretien technique dédiées aux piscines et vérins hydrauliques."
    },
    it: {
      honestVerdict: "Un vero trofeo per collezionisti con una straordinaria desiderabilità di marchio. Gli ascensori per auto private e lo stile Riviera attirano miliardari e appassionati di motori. Rivalutazione e rendimenti durante i grandi eventi (F1, World Cup) sono al vertice, con costi operativi adeguati alla sofisticata idraulica.",
      strengths: [
        "Novità esclusiva del garage privato a vista integrato direttamente nel living.",
        "Posizione privilegiata fronte canale con vista aperta su Burj Khalifa e acque di Dubai.",
        "Disponibilità limitata a sole 182 residenze, a tutela dell'esclusività dell'offerta."
      ],
      pitfallsAndWeaknesses: [
        "Spese condominiali elevate (~36 AED/sq.ft) per la manutenzione degli ascensori per veicoli.",
        "Negli orari di rientro serale l'attesa per l'ascensore auto può salire a 3-4 minuti.",
        "Marasi Drive a Business Bay registra traffico intenso tra le 18:00 e le 19:30."
      ],
      airbnbHolidayHomesPolicy: "Consentito tramite concierge di lusso; tariffe notturne record durante gli eventi di gala a Dubai.",
      guestParkingReality: "Servizio car valet VIP dedicato con lounge espositiva per supercar nella hall.",
      soundproofingRating: "STC 57 dB (Isolamento strutturale rinforzato per azzerare le vibrazioni dei vani ascensore).",
      elevatorPeakWaitReality: "< 25 sec per ascensori passeggeri; ciclo di circa 90 sec per l'ascensore auto.",
      hiddenOperatingCosts: "Contributi per la manutenzione periodica di piscine e montacarichi idraulici."
    },
    tr: {
      honestVerdict: "Büyük bir marka prestijine sahip gerçek bir koleksiyonluk simge varlık. Özel araç asansörleri ve Fransız Riviera estetiği, küresel ultra zengin profilini cezbeder. Sermaye artışı ve Formula 1 gibi büyük etkinliklerdeki kısa dönem getirisi olağanüstüdür, ancak işletme giderleri hidrolik altyapıyı yansıtır.",
      strengths: [
        "Süper lüks otomobillerin salonda sergilenmesine olanak tanıyan özel araç asansörleri.",
        "Dubai Su Kanalı kıyısında, Burj Khalifa ve su manzarasına hakim ön cephe konumu.",
        "Yalnızca 182 adet ile sınırlandırılmış son derece seçkin ve arzı kısıtlı portföy."
      ],
      pitfallsAndWeaknesses: [
        "Özel araç asansörlerinin karmaşık bakımı nedeniyle yüksek yıllık aidat (~36 AED/sq.ft).",
        "Akşam aynı anda gelen araç sayısına bağlı olarak araç asansörü bekleme süresi 3-4 dakikayı bulabilir.",
        "Business Bay Marasi Drive üzerinde 18:00-19:30 saatleri arasında trafik yoğunluğu oluşur."
      ],
      airbnbHolidayHomesPolicy: "VIP butik konsiyerj şirketleri üzerinden izin verilir; Dubai'nin büyük etkinliklerinde rekor gecelik fiyatlar.",
      guestParkingReality: "Ana lobide süper otomobil sergileme alanına sahip özel VIP vale servisi.",
      soundproofingRating: "STC 57 dB (Ağır yapısal sönümleyiciler asansör şaft titreşimlerinin yaşam alanına girmesini önler).",
      elevatorPeakWaitReality: "Yolcu asansörlerinde < 25 saniye; araç asansöründe yaklaşık 90 saniyelik çevrim süresi.",
      hiddenOperatingCosts: "Standart aidata eklenen özel havuz ve hidrolik asansör yıllık bakım fonu payı."
    },
    hi: {
      honestVerdict: "अत्यधिक ब्रांड दुर्लभता के साथ एक सच्चा कलेक्टर ट्रॉफी एसेट। निजी कार लिफ्ट और रिवेरा सौंदर्य वैश्विक अति-उच्च-निवल-मूल्य वाले कार उत्साही लोगों को आकर्षित करते हैं। पूंजीगत लाभ और प्रमुख आयोजनों (F1, विश्व कप) के दौरान अल्पकालिक उपज असाधारण है, हालांकि परिचालन व्यय जटिल हाइड्रोलिक सिस्टम को दर्शाते हैं।",
      strengths: [
        "लिविंग रूम के अंदर निजी सुपरकार डिस्प्ले गैरेज की अभूतपूर्व सुविधा।",
        "बुर्ज खलीफा और पानी के मनोरम दृश्यों के साथ मुख्य नहर-सामने की स्थिति।",
        "केवल 182 इकाइयों की सीमित कुल सूची जो दीर्घकालिक विशिष्टता सुनिश्चित करती है।"
      ],
      pitfallsAndWeaknesses: [
        "विशेष वाहन लिफ्ट रखरखाव के कारण उच्च वार्षिक सेवा शुल्क (~36 AED/वर्ग फुट)।",
        "शाम के आगमन के दौरान, वाहन लिफ्ट प्रतीक्षा समय 3-4 मिनट से अधिक हो सकता है।",
        "बिजनेस बे मरासी ड्राइव शाम 18:00 और 19:30 के बीच यातायात धीमापन का अनुभव करता है।"
      ],
      airbnbHolidayHomesPolicy: "वीआईपी कंसीयज सेवाओं के माध्यम से अनुमति; दुबई के प्रमुख आयोजनों के दौरान रिकॉर्ड दैनिक दरें।",
      guestParkingReality: "मुख्य लॉबी में सुपरकार डिस्प्ले कॉनकोर्स के साथ समर्पित वीआईपी वैलेट सेवा।",
      soundproofingRating: "एसटीसी 57 डीबी (भारी संरचनात्मक इन्सुलेशन लिफ्ट शाफ्ट कंपन को रहने वाले क्षेत्रों में प्रवेश करने से रोकता है)।",
      elevatorPeakWaitReality: "यात्री लिफ्ट के लिए < 25 सेकंड; ऑटोमोटिव लिफ्ट के लिए ~90 सेकंड टर्नअराउंड चक्र।",
      hiddenOperatingCosts: "मानक सेवा शुल्क में जोड़े गए निजी पूल और हाइड्रोलिक लिफ्ट रखरखाव शुल्क।"
    },
    ur: {
      honestVerdict: "ایک حقیقی کلیکٹرز ٹرافی اثاثہ جس میں برانڈ کی بے پناہ قدر شامل ہے۔ ذاتی کار لفٹ اور فرانسیسی رویرا کا ڈیزائن بین الاقوامی ارب پتیوں کو اپنی جانب راغب کرتا ہے۔ بڑی تقریبات (F1، ورلڈ کپ) کے دوران کیپٹل ویلیو اور مختصر مدتی کرائے کا منافع غیر معمولی ہے، تاہم آپریشنل اخراجات زیادہ ہیں۔",
      strengths: [
        "اپارٹمنٹ کے اندر سپر کار پارکنگ اور نمائش کی بے مثال جدید سہولت۔",
        "دبئی واٹر کینال کے بالکل سامنے اور برج خلیفہ کے وسیع پینورامک نظارے۔",
        "صرف 182 یونٹس پر مشتمل انتہائی نایاب اور پرتعیش انوینٹری۔"
      ],
      pitfallsAndWeaknesses: [
        "گاڑیوں کی خصوصی لفٹ کی دیکھ بھال کی وجہ سے زیادہ سالانہ سروس چارجز (~36 درہم فی مربع فٹ)۔",
        "شام کے وقت کئی گاڑیوں کی بیک وقت آمد پر کار لفٹ کا انتظار 3 تا 4 منٹ تک بڑھ سکتا ہے۔",
        "بزنس بے مراسی ڈرائیو پر شام 6:00 سے 7:30 بجے کے درمیان ٹریفک جام کا سامنا کرنا پڑتا ہے۔",
      ],
      airbnbHolidayHomesPolicy: "وی آئی پی کنسیرج سروسز کے ذریعے اجازت ہے؛ دبئی کے بڑے ایونٹس کے دوران ریکارڈ یومیہ کرائے وصول ہوتے ہیں۔",
      guestParkingReality: "مین لابی میں سپر کار ڈسپلے ہال کے ساتھ خصوصی وی آئی پی ویلٹ سروس۔",
      soundproofingRating: "STC 57 dB (ساختی وائبریشن پروفنگ کار لفٹ کے ارتعاش کو بیڈ رومز تک نہیں پہنچنے دیتی)۔",
      elevatorPeakWaitReality: "مسافر لفٹ کے لیے 25 سیکنڈ سے کم؛ آٹوموٹو لفٹ کا ایک چکر تقریباً 90 سیکنڈ لیتا ہے۔",
      hiddenOperatingCosts: "ذاتی سوئمنگ پول اور ہائیڈرولک لفٹ کے سالانہ مینٹیننس فنڈ کے چارجز۔"
    }
  },
  "habtoor-tower": {
    en: {
      honestVerdict: "An engineering colossus providing unmatched price-per-square-foot value on Sheikh Zayed Road. The 3-tier amenity decks and canal-side position deliver strong rental liquidity. However, buyers must factor in the sheer density of 1,700+ units, which will generate heavy communal usage and busy peak elevator hours.",
      strengths: [
        "Unrivalled amenity package: multiple infinity pools, padel courts, and direct canal promenade access.",
        "Competitive entry price compared to neighboring Downtown Emaar towers.",
        "Deep 2.2m foundation piles ensure world-class seismic and structural integrity."
      ],
      pitfallsAndWeaknesses: [
        "High density (1,700+ units) creates potential elevator waiting during 8:00-9:00 AM rush.",
        "Western balconies overlook Sheikh Zayed Road; minor ambient traffic hum during open balcony hours.",
        "Al Habtoor City highway ingress ramps experience brief congestion during evening rush."
      ],
      airbnbHolidayHomesPolicy: "Fully permitted with in-house holiday home management; very strong tenant demand.",
      guestParkingReality: "Substantial 6-level podium with 200+ dedicated visitor and valet parking spots.",
      soundproofingRating: "STC 55 dB (High-spec acoustic glass effectively insulates Sheikh Zayed Road noise).",
      elevatorPeakWaitReality: "35-50 seconds with 18 Otis destination-controlled lifts.",
      hiddenOperatingCosts: "Empower capacity fee applies; otherwise very reasonable service charges (~21 AED/sq.ft)."
    },
    ru: {
      honestVerdict: "Инженерный колосс, предлагающий лучшее соотношение цены за квадратный фут на Sheikh Zayed Road. 3-уровневые зоны отдыха и расположение на набережной канала обеспечивают высокую ликвидность аренды. Однако инвесторам важно учитывать плотность в 1,700+ апартаментов, создающую высокую нагрузку на общественные зоны и лифты в часы пик.",
      strengths: [
        "Непревзойденный пул удобств: несколько инфинити-бассейнов, падел-корты и прямой выход на променад канала.",
        "Привлекательная цена входа по сравнению с соседними башнями Emaar в Даунтауне.",
        "Глубокие буронабивные сваи диаметром 2.2 м гарантируют эталонную сейсмическую и конструктивную надежность."
      ],
      pitfallsAndWeaknesses: [
        "Высокая плотность (более 1,700 квартир) может создавать очереди к лифтам в утренний пик (8:00-9:00).",
        "Западные балконы выходят на Sheikh Zayed Road; при открытых дверях слышен фоновый гул шоссе.",
        "Съезды с трассы в Al Habtoor City испытывают локальное затруднение движения в вечерние часы."
      ],
      airbnbHolidayHomesPolicy: "Полностью разрешена; собственная управляющая компания для краткосрочной аренды с высоким круглогодичным спросом.",
      guestParkingReality: "Просторный 6-уровневый подиум с более чем 200 выделенными гостевыми местами и валет-сервисом.",
      soundproofingRating: "STC 55 дБ (Специальное акустическое остекление эффективно глушит шум магистрали E11).",
      elevatorPeakWaitReality: "35-50 секунд благодаря 18 скоростным лифтам Otis с предварительным выбором этажа.",
      hiddenOperatingCosts: "Стандартный сбор за мощность Empower; в остальном умеренные сервисные сборы (~21 AED/кв. фут)."
    },
    ar: {
      honestVerdict: "صرح هندسي عملاق يوفر قيمة تنافسية لا تضاهى لسعر القدم المربع على شارع الشيخ زايد. توفر طوابق المرافق الثلاثة والموقع على القناة المائية سيولة إيجارية قوية. ومع ذلك، يجب على المشترين مراعاة الكثافة العالية (أكثر من 1700 وحدة) وتأثيرها على فترات انتظار المصاعد.",
      strengths: [
        "باقة مرافق استثنائية: مسابح لا متناهية متعددة، وملاعب بادل، ووصول مباشر لممشى القناة.",
        "سعر دخول تنافسي ومجدٍ مقارنة بأبراج إعمار المجاورة في داون تاون دبي.",
        "أوتاد خرسانية ضخمة بعمق وقطر 2.2 م تضمن أعلى معايير السلامة الزلزالية والاستقرار الإنشائي."
      ],
      pitfallsAndWeaknesses: [
        "الكثافة العالية (1700+ شقة) قد تسبب انتظاراً إضافياً للمصاعد خلال ذروة الصباح (8:00-9:00).",
        "تطل الشرفات الغربية على شارع الشيخ زايد؛ مما يسبب هديراً خفيفاً لحركة السير عند فتح النوافذ.",
        "تشهد منافذ الدخول من الطريق السريع إلى الحبتور سيتي ازدحاماً مؤقتاً في المساء."
      ],
      airbnbHolidayHomesPolicy: "مسموح بالكامل مع إدارة مدمجة لبيوت العطلات؛ طلب إيجاري متواصل وقوي.",
      guestParkingReality: "مبنى بوديوم واسع من 6 طوابق يضم أكثر من 200 موقف مخصص للزوار وخدمة صف السيارات.",
      soundproofingRating: "STC 55 ديسيبل (زجاج عازل للصوت عالي الكفاءة يحجب ضوضاء شارع الشيخ زايد بفعالية).",
      elevatorPeakWaitReality: "35-50 ثانية عبر 18 مصعداً ذكياً فائق السرعة من أوتيس.",
      hiddenOperatingCosts: "تُطبق رسوم سعة تبريد إمباور؛ عدا ذلك تعتبر رسوم الصيانة معتدلة (~21 درهم/قدم²)."
    },
    zh: {
      honestVerdict: "谢赫扎耶德路（Sheikh Zayed Road）沿线极具单价性价比的超高层工程巨作。三层全维度奢华度假配套与直面运河的绝佳区位保障了强劲的租赁流动性。但买家需客观考量全楼 1,700 余套住宅的高密度体量在早晚高峰期对公共电梯与设施带来的使用压力。",
      strengths: [
        "无与伦比的综合配套：多个空中无边际泳池、板网球场（Padel）以及直通运河滨水步道的便捷通道。",
        "相较于市中心邻近的伊玛尔（Emaar）同类塔楼，具备极具竞争力的低门槛入市门槛。",
        "直径达 2.2 米的超深桩基工程，确立了全球一流水准的抗震抗风与地基刚度标准。"
      ],
      pitfallsAndWeaknesses: [
        "1,700 多套高密度住宅体量，在早高峰（8:00-9:00）可能导致电梯排队等待。",
        "西向阳台正对谢赫扎耶德主干道，开窗通风时存在一定的背景车流低频噪音。",
        "晚间返程高峰期间，由主干道驶入阿尔哈布图尔城（Al Habtoor City）的匝道容易出现阶段性缓行。"
      ],
      airbnbHolidayHomesPolicy: "完全允许短租民宿经营，大厦配有原厂专业度假屋托管服务，常年维持旺盛承租需求。",
      guestParkingReality: "拥有 6 层宽敞裙楼停车楼，提供超过 200 个专属访客车位及全天候代客泊车服务。",
      soundproofingRating: "STC 55 分贝（高规格特种隔音中空玻璃，关窗状态下深度阻断 E11 主干道行车噪音）。",
      elevatorPeakWaitReality: "配备 18 部 Otis 智能目的楼层控制高速电梯，平均候梯时间 35-50 秒。",
      hiddenOperatingCosts: "需缴纳 Empower 集中供冷基础容量费；除此之外整体基础物业费较为亲民（约 21 AED/平方英尺）。"
    },
    de: {
      honestVerdict: "Ein Ingenieurskoloss mit hervorragendem Preis-pro-Quadratfuß-Verhältnis an der Sheikh Zayed Road. Drei Annehmlichkeitsetagen und die Lage am Kanal bieten starke Mietliquidität. Käufer müssen jedoch die Dichte von über 1.700 Einheiten und die Auslastung in Spitzenzeiten berücksichtigen.",
      strengths: [
        "Umfangreiches Ausstattungspaket: mehrere Infinity-Pools, Padel-Courts und Kanalpromenade.",
        "Sehr wettbewerbsfähiger Einstiegspreis im Vergleich zu Downtown Emaar-Türmen.",
        "Tiefe 2,2-m-Fundamentpfähle gewährleisten erstklassige strukturelle Integrität."
      ],
      pitfallsAndWeaknesses: [
        "Hohe Dichte (1.700+ Einheiten) erzeugt morgens (8:00-9:00 Uhr) Aufzug-Wartezeiten.",
        "Westbalkone blicken auf die Sheikh Zayed Road; hörbares Rauschen bei geöffnetem Fenster.",
        "Zufahrtsrampen von der Autobahn nach Al Habtoor City abends zeitweise stauanfällig."
      ],
      airbnbHolidayHomesPolicy: "Vollständig erlaubt mit hauseigener Ferienwohnungsverwaltung; kontinuierlich hohe Nachfrage.",
      guestParkingReality: "Großes 6-stöckiges Podium mit über 200 Besucher- und Valet-Parkplätzen.",
      soundproofingRating: "STC 55 dB (Hochwertiges Akustikglas dämpft den Verkehrslärm der Sheikh Zayed Road wirksam ab).",
      elevatorPeakWaitReality: "35-50 Sekunden mit 18 zielgesteuerten Hochgeschwindigkeitsaufzügen von Otis.",
      hiddenOperatingCosts: "Empower-Kapazitätsgebühr fällt an; ansonsten sehr moderate Servicegebühren (~21 AED/sq.ft)."
    },
    fr: {
      honestVerdict: "Un colosse d'ingénierie offrant un rapport qualité-prix au pied carré imbattable sur Sheikh Zayed Road. Ses 3 niveaux d'équipements et son accès au canal assurent une forte liquidité locative. Les acquéreurs doivent cependant composer avec la densité de 1 700 unités et ses effets sur les flux d'ascenseurs.",
      strengths: [
        "Ensemble d'équipements d'exception : multiples piscines à débordement, terrains de padel et promenade.",
        "Prix d'acquisition très compétitif comparé aux tours Emaar voisines de Downtown.",
        "Pieux de fondation profonds de 2,2 m garantissant une stabilité structurale de premier plan."
      ],
      pitfallsAndWeaknesses: [
        "La densité importante (1 700+ lots) engendre de l'attente aux ascenseurs le matin (8h-9h).",
        "Les balcons ouest surplombent Sheikh Zayed Road ; léger bruit de fond lorsque les baies sont ouvertes.",
        "Les bretelles d'accès depuis l'autoroute vers Al Habtoor City saturent brièvement le soir."
      ],
      airbnbHolidayHomesPolicy: "Entièrement autorisé avec conciergerie intégrée ; forte demande continue de la part des locataires.",
      guestParkingReality: "Vaste podium de 6 étages comptant plus de 200 places visiteurs et service voiturier.",
      soundproofingRating: "STC 55 dB (Vitrage acoustique haute performance atténuant efficacement les bruits routiers).",
      elevatorPeakWaitReality: "35-50 secondes grâce à 18 ascenseurs rapides Otis à manœuvre prédictive.",
      hiddenOperatingCosts: "Frais de capacité Empower requis ; charges d'exploitation par ailleurs très raisonnables (~21 AED/pi²)."
    },
    it: {
      honestVerdict: "Un colosso ingegneristico con un rapporto qualità-prezzo al metro quadro straordinario lungo Sheikh Zayed Road. I 3 piani dedicati ai servizi e la posizione sul canale assicurano un'eccellente redditività. Tuttavia, l'elevata densità di 1.700+ unità genera un utilizzo intensivo degli ascensori.",
      strengths: [
        "Servizi imbattibili: piscine a sfioro su più livelli, campi da padel e accesso diretto alla passeggiata sul canale.",
        "Prezzo di ingresso competitivo rispetto alle torri Emaar di Downtown.",
        "Pali di fondazione da 2,2 m di diametro che offrono una tenuta sismica e strutturale ai vertici mondiali."
      ],
      pitfallsAndWeaknesses: [
        "L'elevata densità (1.700+ appartamenti) comporta possibili attese agli ascensori tra le 8:00 e le 9:00.",
        "I balconi a ovest affacciano su Sheikh Zayed Road, con lieve rumore di fondo a finestre aperte.",
        "Le rampe di accesso autostradali ad Al Habtoor City subiscono rallentamenti nelle ore serali."
      ],
      airbnbHolidayHomesPolicy: "Totalmente consentito con gestione short-term interna; domanda di locazione molto solida.",
      guestParkingReality: "Ampio podio a 6 livelli con oltre 200 stalli dedicati a visitatori e servizio car valet.",
      soundproofingRating: "STC 55 dB (Vetro acustico ad alte prestazioni che scherma efficacemente il traffico autostradale).",
      elevatorPeakWaitReality: "35-50 secondi con 18 ascensori intelligenti Otis a controllo di destinazione.",
      hiddenOperatingCosts: "Tariffa di capacità Empower applicata; per il resto spese di gestione contenute (~21 AED/sq.ft)."
    },
    tr: {
      honestVerdict: "Sheikh Zayed Road üzerinde metrekare başına rakipsiz bir değer sunan mühendislik devi. 3 katlı sosyal tesis alanı ve kanal cephesi güçlü kira likiditesi sağlar. Ancak yatırımcılar, 1.700'den fazla dairenin yoğun ortak kullanım ve asansör trafiği yaratacağını hesaba katmalıdır.",
      strengths: [
        "Eşsiz sosyal olanaklar: çoklu sonsuzluk havuzları, padel kortları ve doğrudan kanal kordonuna çıkış.",
        "Komşu Downtown Emaar kulelerine kıyasla oldukça rekabetçi giriş fiyatı.",
        "2.2 metrelik derin temel kazıkları dünya standardında sismik ve yapısal bütünlük sağlar."
      ],
      pitfallsAndWeaknesses: [
        "1.700'ü aşkın ünitenin getirdiği yoğunluk, sabah 8:00-9:00 saatlerinde asansör beklemesine yol açabilir.",
        "Batı cepheli balkonlar Sheikh Zayed Road'a bakar; balkon kapısı açıkken hafif trafik uğultusu duyulur.",
        "Al Habtoor City otoyol giriş bağlantılarında akşam saatlerinde kısa süreli yoğunluk yaşanır."
      ],
      airbnbHolidayHomesPolicy: "Bina içi tatil evi yönetim sistemiyle tamamen serbesttir; kesintisiz kiracı talebi vardır.",
      guestParkingReality: "200'den fazla ayrılmış misafir yeri ve vale hizmeti sunan 6 katlı geniş podyum otoparkı.",
      soundproofingRating: "STC 55 dB (Özel akustik cam cephe, Sheikh Zayed Road otoyol gürültüsünü etkili şekilde izole eder).",
      elevatorPeakWaitReality: "18 adet Otis akıllı hedef kontrollü asansör ile 35-50 saniye bekleme süresi.",
      hiddenOperatingCosts: "Empower kapasite ücreti uygulanır; bunun haricinde aidat bedelleri oldukça makuldür (~21 AED/sq.ft)."
    },
    hi: {
      honestVerdict: "शेख जायद रोड पर अद्वितीय मूल्य-प्रति-वर्ग-फुट प्रदान करने वाला एक इंजीनियरिंग चमत्कार। 3-स्तरीय सुविधा डेक और नहर किनारे की स्थिति मजबूत किराये की तरलता प्रदान करती है। हालांकि, खरीदारों को 1,700+ इकाइयों के उच्च घनत्व को ध्यान में रखना चाहिए, जो व्यस्त समय में लिफ्ट उपयोग को बढ़ाता है।",
      strengths: [
        "अतुलनीय सुविधा पैकेज: कई इन्फिनिटी पूल, पैडेल कोर्ट और सीधी नहर सैरगाह पहुंच।",
        "पड़ोसी डाउनटाउन एम्मार टावरों की तुलना में प्रतिस्पर्धी प्रवेश मूल्य।",
        "गहरे 2.2 मीटर नींव के खंभे विश्व स्तरीय भूकंपीय और संरचनात्मक अखंडता सुनिश्चित करते हैं।"
      ],
      pitfallsAndWeaknesses: [
        "उच्च घनत्व (1,700+ इकाइयां) सुबह 8:00-9:00 बजे की भीड़ के दौरान लिफ्ट प्रतीक्षा का कारण बन सकता है।",
        "पश्चिमी बालकनियां शेख जायद रोड की ओर खुलती हैं; बालकनी खुली होने पर हल्का यातायात शोर सुनाई देता है।",
        "अल हबटूर सिटी हाईवे प्रवेश रैंप शाम की भीड़ के दौरान संक्षिप्त भीड़ का अनुभव करते हैं।"
      ],
      airbnbHolidayHomesPolicy: "इन-हाउस हॉलिडे होम प्रबंधन के साथ पूरी तरह से अनुमति; बहुत मजबूत किरायेदार मांग।",
      guestParkingReality: "200+ समर्पित विज़िटर और वैलेट पार्किंग स्पॉट के साथ पर्याप्त 6-स्तरीय पोडियम।",
      soundproofingRating: "एसटीसी 55 डीबी (उच्च-विशिष्ट ध्वनिक ग्लास राजमार्ग के शोर को प्रभावी ढंग से अलग करता है)।",
      elevatorPeakWaitReality: "18 ओटिस गंतव्य-नियंत्रित लिफ्टों के साथ 35-50 सेकंड।",
      hiddenOperatingCosts: "एम्पावर क्षमता शुल्क लागू होता है; अन्यथा बहुत उचित सेवा शुल्क (~21 AED/वर्ग फुट)।"
    },
    ur: {
      honestVerdict: "شیخ زاید روڈ پر فی مربع فٹ بہترین قیمت فراہم کرنے والا ایک انجینئرنگ کا شاہکار۔ 3 منزلہ تفریحی ڈیک اور نہر کے کنارے موجودگی شاندار کرایہ منافع دیتی ہے۔ تاہم خریداروں کو 1700 سے زائد اپارٹمنٹس کے ہجوم اور لفٹ کے رش کو مدنظر رکھنا چاہیے۔",
      strengths: [
        "بے مثال تفریحی سہولیات: متعدد انفینٹی پولز، پیڈل کورٹس اور واٹر کینال پرومینیڈ تک براہ راست رسائی۔",
        "ڈاؤن ٹاؤن کے دیگر اعمار ٹاورز کے مقابلے میں مناسب اور مسابقتی قیمت۔",
        "2.2 میٹر چوڑے گہرے فاؤنڈیشن پائلز بہترین زلزلہ پروف ساختی مضبوطی فراہم کرتے ہیں۔"
      ],
      pitfallsAndWeaknesses: [
        "1,700 سے زائد اپارٹمنٹس کی وجہ سے صبح 8:00 سے 9:00 بجے کے رش میں لفٹ کا انتظار کرنا پڑ سکتا ہے۔",
        "مغربی بالکونیاں شیخ زاید روڈ کے سامنے ہیں؛ بالکونی کا دروازہ کھلا رکھنے پر ٹریفک کا مدہم شور آتا ہے۔",
        "شام کے وقت ہائی وے سے الحبتور سٹی میں داخل ہونے والے راستوں پر عارضی رش ہوتا ہے۔"
      ],
      airbnbHolidayHomesPolicy: "ہالیڈے ہومز مینجمنٹ کے ساتھ شارٹ ٹرم رینٹل کی مکمل اجازت؛ کرایہ داروں کی مستحکم مانگ۔",
      guestParkingReality: "6 منزلہ وسیع پوڈیم جس میں مہمانوں کے لیے 200 سے زائد پارکنگ اور ویلٹ کی سہولت موجود ہے۔",
      soundproofingRating: "STC 55 dB (اعلیٰ معیار کا صوتی شیشہ ہائی وے کے شور کو اندر آنے سے روکتا ہے)۔",
      elevatorPeakWaitReality: "اوٹیس کے 18 تیز رفتار اسمارٹ لفٹوں کے ساتھ 35 تا 50 سیکنڈ۔",
      hiddenOperatingCosts: "ایم پاور کیپیسٹی چارجز لاگو ہوتے ہیں؛ بصورت دیگر سروس فیس معقول ہے (~21 درہم فی مربع فٹ)۔"
    }
  },
  "address-beach-resort": {
    en: {
      honestVerdict: "The undisputed crown of JBR. Generates the highest short-term holiday rental ADRs (Average Daily Rates) in coastal Dubai due to the world-famous rooftop pool and beachfront access. However, JBR weekend traffic is notoriously congested, and rooftop pool access during peak hours requires advance booking.",
      strengths: [
        "Record-holding 294 m rooftop infinity pool with world-renowned photo appeal.",
        "True private beach access with full sun loungers, towel service, and seaside dining.",
        "Address 5-star brand sustains exceptional 80%+ year-round occupancy."
      ],
      pitfallsAndWeaknesses: [
        "JBR The Walk experiences heavy weekend traffic congestion from Thursday to Saturday night.",
        "Strict pool access restrictions: resident guests must register in advance during high season.",
        "Service charges of ~32.5 AED/sq.ft are above standard Dubai Marina averages."
      ],
      airbnbHolidayHomesPolicy: "Fully permitted in residential tower; exceptional short-term holiday yields ($400-$1,200/night in winter).",
      guestParkingReality: "Full 24/7 valet service; visitor self-parking is restricted and requires valet token.",
      soundproofingRating: "STC 56 dB (Exceptional marine-grade acoustic glass; waves are audible, traffic is blocked).",
      elevatorPeakWaitReality: "< 35 seconds with dedicated high-speed shuttles to the skybridge.",
      hiddenOperatingCosts: "Chiller-free billing offsets higher HOA maintenance charges for skybridge pool structure."
    },
    ru: {
      honestVerdict: "Бесспорная жемчужина района JBR. Генерирует самые высокие средние суточные ставки (ADR) в прибрежном Дубае благодаря всемирно известному панорамному бассейну на крыше и собственному пляжу. Однако трафик в JBR по выходным сильно затруднен, а доступ к верхнему бассейну в пиковые часы требует предварительной брони.",
      strengths: [
        "Рекордный инфинити-бассейн на высоте 294 м, внесенный в Книгу рекордов Гиннесса, с колоссальным вирусным фотопотенциалом.",
        "Собственный закрытый пляж с шезлонгами, полотенцами и ресторанным сервисом на берегу.",
        "Премиальный 5-звездочный бренд Address обеспечивает среднегодовую заполняемость свыше 80%."
      ],
      pitfallsAndWeaknesses: [
        "Променад The Walk в JBR испытывает хронические дорожные пробки с вечера четверга по субботу.",
        "Строгий регламент посещения бассейна на крыше: гостей резидентов необходимо регистрировать заранее.",
        "Сервисные сборы (~32.5 AED/кв. фут) превышают средние показатели по Дубай Марине."
      ],
      airbnbHolidayHomesPolicy: "Полностью разрешена в жилой башне; рекордная посуточная доходность ($400-$1,200/ночь в зимний сезон).",
      guestParkingReality: "Круглосуточный валет-паркинг 24/7; самостоятельная парковка гостей ограничена и требует валет-талона.",
      soundproofingRating: "STC 56 дБ (Морской триплекс исключительного качества; слышен мягкий шум прибоя, звуки улицы заблокированы).",
      elevatorPeakWaitReality: "< 35 секунд благодаря скоростным лифтам-экспрессам на скайбридж.",
      hiddenOperatingCosts: "Охлаждение включено в сервисный сбор, что компенсирует повышенный взнос на обслуживание конструкций бассейна."
    },
    ar: {
      honestVerdict: "الدرة المتوجة لمنطقة جميرا بيتش ريزيدنس (JBR). يحقق أعلى متوسط سعر يومي لتأجير العطلات (ADR) في ساحل دبي بفضل المسبح المعلق الأشهر عالمياً والوصول المباشر للشاطئ. ومع ذلك، يعاني الممشى من ازدحام مروري ملحوظ في عطلة نهاية الأسبوع.",
      strengths: [
        "مسبح لا متناهي على ارتفاع 294 متراً مسجل في غينيس للأرقام القياسية بجاذبية تصوير عالمية.",
        "وصول خاص وحصري لشاطئ البحر مع كراسي استرخاء وخدمات ضيافة شاطئية متكاملة.",
        "علامة العنوان (Address) الفندقية من فئة 5 نجوم تحافظ على معدل إشغال يتجاوز 80% طوال العام."
      ],
      pitfallsAndWeaknesses: [
        "يشهد ممشى (The Walk JBR) اختناقات مرورية حادة من مساء الخميس حتى ليل السبت.",
        "شروط صارمة لاستخدام المسبح العلوي: يلزم حجز ضيوف السكان مسبقاً خلال مواسم الذروة.",
        "رسوم الخدمات البالغة ~32.5 درهم/قدم² أعلى من المعدل المعتاد في دبي مارينا."
      ],
      airbnbHolidayHomesPolicy: "مسموح بالكامل في البرج السكني؛ عوائد تأجير عطلات استثنائية (400-1200 دولار لليلة في الشتاء).",
      guestParkingReality: "خدمة صف سيارات (فاليه) على مدار 24 ساعة؛ المواقف الذاتية للزوار مقيدة ببطاقات الفاليه.",
      soundproofingRating: "STC 56 ديسيبل (زجاج عازل بحري فائق؛ أمواج البحر مسموعة بهدوء وضجيج المركبات محجوب).",
      elevatorPeakWaitReality: "أقل من 35 ثانية بمصاعد سريعة مخصصة للربط مع الجسر المعلق.",
      hiddenOperatingCosts: "التبريد مشمول بالخدمات الأساسية مما يعوض تكاليف صيانة المسبح المعلق."
    },
    zh: {
      honestVerdict: "JBR 海滨区无可争议的皇冠明珠。凭借荣获吉尼斯世界纪录的顶层无边际泳池与尊享私属沙滩，常年保持迪拜海滨度假物业最高平均日租金（ADR）。但 JBR 步行街周末交通拥堵常态化，且顶层网红泳池在高峰季须提前预约方可入场。",
      strengths: [
        "高达 294 米的吉尼斯世界纪录全球最高户外无边泳池，具备无与伦比的国际社媒流量溢价。",
        "真正的私属白沙滩直通权益，尊享豪华日光浴躺椅、毛巾服务及海滨露天餐饮礼遇。",
        "伊玛尔（Emaar）旗舰 Address 奢华五星级品牌赋能，常年维持 80% 以上的高位出租率。"
      ],
      pitfallsAndWeaknesses: [
        "JBR The Walk 海滨步道在周四至周六晚间高峰期车辆进出严重拥堵。",
        "高空泳池管理制度严格：旺季期间业主访客必须提前报备预约，限流进入。",
        "年度物业费（约 32.5 AED/平方英尺）明显高于迪拜游艇港普通住宅均价。"
      ],
      airbnbHolidayHomesPolicy: "住宅塔楼全面允许合规民宿运营；冬季旺季日租金可达 400-1,200 美元/晚，现金流回报极佳。",
      guestParkingReality: "24 小时全天候代客泊车（Valet）服务；访客自主地面停车受限，需凭代客泊车凭证入场。",
      soundproofingRating: "STC 56 分贝（顶配海事级特种隔音夹胶中空玻璃；室内仅闻舒缓海浪声，全面隔绝车流嘈杂）。",
      elevatorPeakWaitReality: "配备直通空中连桥的专属高速穿梭梯，候梯时长小于 35 秒。",
      hiddenOperatingCosts: "空调冷气费已全额免除，平衡了天桥高空钢结构泳池所产生的高额公摊维保。"
    },
    de: {
      honestVerdict: "Die unbestrittene Krone von JBR. Erzielt dank des weltberühmten Rooftop-Pools und Strandzugangs die höchsten Ferienvermietungspreise (ADR) an Dubais Küste. Der Wochenendverkehr in JBR ist jedoch berüchtigt, und der Zugang zum Infinity-Pool erfordert zu Spitzenzeiten eine Voranmeldung.",
      strengths: [
        "Rekordverdächtiger 294-m-Rooftop-Infinity-Pool (Guinness-Buch) mit unvergleichlicher Strahlkraft.",
        "Echter privater Strandzugang mit Liegestühlen, Handtuchservice und Strandgastronomie.",
        "Address 5-Sterne-Marke sichert eine ganzjährige Auslastung von über 80%."
      ],
      pitfallsAndWeaknesses: [
        "JBR The Walk leidet von Donnerstag- bis Samstagnacht unter starken Verkehrsstaus.",
        "Strenge Pool-Zutrittsregeln: Gäste von Bewohnern müssen in der Hochsaison vorab registriert werden.",
        "Servicegebühren von ~32,5 AED/sq.ft liegen über dem Durchschnitt der Dubai Marina."
      ],
      airbnbHolidayHomesPolicy: "Im Wohnturm voll erlaubt; exzellente Renditen in der Ferienvermietung ($400-$1.200/Nacht im Winter).",
      guestParkingReality: "24/7 Valet-Service; Selbstparkerplätze für Besucher sind streng reglementiert.",
      soundproofingRating: "STC 56 dB (Hervorragendes Akustikglas in Marinequalität; Meeresrauschen hörbar, Straßenlärm blockiert).",
      elevatorPeakWaitReality: "< 35 Sekunden dank eigener Express-Aufzüge zur Skybridge.",
      hiddenOperatingCosts: "Die inklusive Kühlung federt die höheren Instandhaltungsgebühren für den Skybridge-Pool ab."
    },
    fr: {
      honestVerdict: "Le joyau incontesté de JBR. Il affiche les tarifs journaliers moyens (ADR) les plus élevés du littoral dubaïote grâce à sa piscine à débordement suspendue et son accès direct à la plage. La circulation du week-end à JBR est toutefois dense, et la piscine sur le toit exige une réservation en haute saison.",
      strengths: [
        "Piscine à débordement à 294 m homologuée au Guinness World Records, offrant un attrait visuel mondial.",
        "Accès direct à une plage privée avec transats, service de serviettes et restauration en bord de mer.",
        "La signature 5 étoiles Address maintient un taux d'occupation supérieur à 80% à l'année."
      ],
      pitfallsAndWeaknesses: [
        "L'artère The Walk de JBR subit d'importantes congestions du jeudi au samedi soir.",
        "Accès piscine très encadré : les invités des résidents doivent être pré-enregistrés en période de pointe.",
        "Les charges de ~32,5 AED/pi² sont supérieures à la moyenne de Dubai Marina."
      ],
      airbnbHolidayHomesPolicy: "Totalement autorisé dans la tour résidentielle ; rentabilités saisonnières exceptionnelles (400$-1 200$/nuit en hiver).",
      guestParkingReality: "Service voiturier disponible 24h/24 ; stationnement libre visiteurs restreint.",
      soundproofingRating: "STC 56 dB (Verre acoustique de qualité marine ; bercé par les vagues, circulation bloquée).",
      elevatorPeakWaitReality: "< 35 secondes grâce à des navettes rapides réservées à la passerelle sommitale.",
      hiddenOperatingCosts: "La climatisation incluse compense les frais d'entretien accrus liés au bassin suspendu."
    },
    it: {
      honestVerdict: "La corona indiscussa di JBR. Raggiunge le tariffe giornaliere medie (ADR) più elevate della costa di Dubai grazie alla celebre infinity pool sul tetto e all'accesso diretto alla spiaggia. Il traffico del weekend a JBR è tuttavia intenso, e l'accesso alla piscina panoramica richiede la prenotazione in alta stagione.",
      strengths: [
        "Piscina a sfioro a 294 m da Guinness dei primati con fascino fotografico globale.",
        "Vero accesso alla spiaggia privata con lettini, teli mare e ristorazione sul lungomare.",
        "Il brand Address 5 stelle garantisce un'occupazione media annua superiore all'80%."
      ],
      pitfallsAndWeaknesses: [
        "The Walk a JBR risente di forte traffico da giovedì a sabato sera.",
        "Accesso alla piscina regolamentato: gli ospiti dei residenti devono prenotare nei periodi di punta.",
        "Spese condominiali di ~32,5 AED/sq.ft superiori alla media di Dubai Marina."
      ],
      airbnbHolidayHomesPolicy: "Pienamente consentito nella torre residenziale; eccezionali rendimenti per affitti brevi (400$-1.200$/notte d'inverno).",
      guestParkingReality: "Servizio car valet attivo 24/7; parcheggio visitatori autonomo soggetto a limitazioni.",
      soundproofingRating: "STC 56 dB (Vetro acustico marino; onde del mare percepibili, rumore stradale completamente bloccato).",
      elevatorPeakWaitReality: "< 35 secondi con navette dedicate ad alta velocità verso lo skybridge.",
      hiddenOperatingCosts: "Condizionamento incluso che compensa le maggiori spese per la struttura della piscina."
    },
    tr: {
      honestVerdict: "JBR'ın tartışmasız zirvesi. Dünyaca ünlü çatı katı sonsuzluk havuzu ve özel plaj erişimi sayesinde sahil şeridinde en yüksek ortalama günlük tatil kiralaması (ADR) getirisine sahiptir. Ancak JBR'ın hafta sonu trafiği yoğundur ve çatı havuzu yoğun saatlerde önceden rezervasyon gerektirir.",
      strengths: [
        "294 metre yükseklikte Guinness Rekorlar Kitabı'na giren dünyaca ünlü çatı sonsuzluk havuzu.",
        "Şezlong, havlu servisi ve sahil restoranları ile tam donanımlı özel plaj erişimi.",
        "Address 5 yıldızlı otel markası yıl boyunca %80'in üzerinde yüksek doluluk sağlar."
      ],
      pitfallsAndWeaknesses: [
        "JBR The Walk bölgesi perşembeden cumartesi gecesine kadar yoğun trafik sıkışıklığı yaşar.",
        "Çatı havuzuna sıkı erişim kuralları: Sakinlerin misafirleri yoğun sezonda önceden kaydolmalıdır.",
        "32.5 AED/sq.ft civarındaki aidat bedelleri Dubai Marina standartlarının üzerindedir."
      ],
      airbnbHolidayHomesPolicy: "Konut kulesinde tamamen serbesttir; kış aylarında gecelik 400-1.200 $ arası olağanüstü kısa dönem getirisi.",
      guestParkingReality: "Tam 24/7 vale hizmeti; misafirler için bağımsız otopark kısıtlıdır ve vale fişi gerektirir.",
      soundproofingRating: "STC 56 dB (Üst düzey deniz sınıfı akustik cam; dalgalar duyulabilir, araç gürültüsü tamamen kesilir).",
      elevatorPeakWaitReality: "Skybridge'e çıkan özel hızlı asansörlerle 35 saniyenin altında bekleme.",
      hiddenOperatingCosts: "Klima tüketiminin aidata dahil olması, havuz yapısı bakım masraflarını dengeler."
    },
    hi: {
      honestVerdict: "जेबीआर का निर्विवाद मुकुट। विश्व प्रसिद्ध रूफटॉप पूल और समुद्र तट तक सीधी पहुंच के कारण तटीय दुबई में उच्चतम अल्पकालिक अवकाश किराया (एडीआर) उत्पन्न करता है। हालांकि, जेबीआर सप्ताहांत यातायात भारी होता है, और व्यस्त घंटों के दौरान रूफटॉप पूल तक पहुंच के लिए अग्रिम बुकिंग की आवश्यकता होती है।",
      strengths: [
        "रिकॉर्ड धारक 294 मीटर रूफटॉप इन्फिनिटी पूल जो विश्व प्रसिद्ध फोटो अपील प्रदान करता है।",
        "सन लाउंजर, तौलिया सेवा और समुद्र तटीय भोजन के साथ वास्तविक निजी समुद्र तट पहुंच।",
        "एड्रेस 5-स्टार ब्रांड साल भर 80%+ की असाधारण अधिभोग दर बनाए रखता है।"
      ],
      pitfallsAndWeaknesses: [
        "जेबीआर द वॉक गुरुवार से शनिवार रात तक भारी सप्ताहांत यातायात भीड़ का अनुभव करता है।",
        "सख्त पूल पहुंच प्रतिबंध: चरम मौसम के दौरान निवासी मेहमानों को पहले से पंजीकरण कराना होगा।",
        "~32.5 AED/वर्ग फुट का सेवा शुल्क सामान्य दुबई मरीना औसत से अधिक है।"
      ],
      airbnbHolidayHomesPolicy: "आवासीय टावर में पूरी तरह से अनुमति; सर्दियों में असाधारण अल्पकालिक अवकाश उपज ($400-$1,200/रात)।",
      guestParkingReality: "पूर्ण 24/7 वैलेट सेवा; आगंतुक स्व-पार्किंग प्रतिबंधित है और इसके लिए वैलेट टोकन की आवश्यकता होती है।",
      soundproofingRating: "एसटीसी 56 डीबी (असाधारण समुद्री-ग्रेड ध्वनिक ग्लास; लहरें सुनाई देती हैं, यातायात अवरुद्ध है)।",
      elevatorPeakWaitReality: "स्काईब्रिज के लिए समर्पित हाई-स्पीड शटल के साथ < 35 सेकंड।",
      hiddenOperatingCosts: "चिलर-मुक्त बिलिंग स्काईब्रिज पूल संरचना के लिए उच्च रखरखाव शुल्क की भरपाई करती है।"
    },
    ur: {
      honestVerdict: "جے بی آر کا بے تاج بادشاہ۔ دنیا کے مشہور روف ٹاپ انفینٹی پول اور ساحل سمندر تک براہ راست رسائی کی بدولت ساحلی دبئی میں سب سے زیادہ یومیہ کرایہ حاصل کرتا ہے۔ تاہم اختتام ہفتہ پر جے بی آر میں ٹریفک جام عام ہے اور پول پر جانے کے لیے پیشگی بکنگ ضروری ہے۔",
      strengths: [
        "294 میٹر اونچائی پر گنیز ریکارڈ یافتہ روف ٹاپ انفینٹی پول جو عالمی شہرت کا حامل ہے۔",
        "مکمل سہولیات، لاؤنجرز اور ڈائننگ کے ساتھ پرائیویٹ بیچ تک براہ راست رسائی۔",
        "ایڈریس 5 اسٹار برانڈ سال بھر 80 فیصد سے زیادہ بکنگ کو یقینی بناتا ہے۔"
      ],
      pitfallsAndWeaknesses: [
        "جے بی آر دی واک پر جمعرات سے ہفتے کی رات تک شدید ٹریفک جام رہتا ہے۔",
        "چھت پر موجود پول کے لیے سخت قواعد: رش کے سیزن میں رہائشیوں کے مہمانوں کی پیشگی بکنگ لازمی ہے۔",
        "سروس چارجز (~32.5 درہم فی مربع فٹ) دبئی مرینا کے اوسط سے زیادہ ہیں۔"
      ],
      airbnbHolidayHomesPolicy: "رہائشی ٹاور میں مکمل اجازت؛ سردیوں میں شاندار شارٹ ٹرم منافع (400 تا 1200 ڈالر فی رات)۔",
      guestParkingReality: "24 گھنٹے ویلٹ سروس؛ مہمانوں کے لیے سیلف پارکنگ محدود ہے اور ویلٹ ٹوکن درکار ہوتا ہے۔",
      soundproofingRating: "STC 56 dB (اعلیٰ درجے کا صوتی شیشہ؛ لہروں کی مدہم آواز سنائی دیتی ہے مگر سڑک کا شور مکمل غائب رہتا ہے)۔",
      elevatorPeakWaitReality: "اسکائی برج جانے والی تیز رفتار ایکسپریس لفٹوں کے ساتھ 35 سیکنڈ سے بھی کم۔",
      hiddenOperatingCosts: "چلر فری سسٹم برج پول اسٹرکچر کے اضافی مینٹیننس چارجز کو متوازن کرتا ہے۔"
    }
  },
  "one-palm-omniyat": {
    en: {
      honestVerdict: "The gold standard of boutique ultra-prime living on Palm Jumeirah. With only 94 residences, privacy and white-glove service from Dorchester Collection are unmatched. Ideal for generational wealth preservation, though strictly non-suitable for short-term rental investors as holiday lets are prohibited.",
      strengths: [
        "Uncompromising Dorchester Collection hospitality and private boat jetty.",
        "Private elevator foyer for virtually every residence ensuring total celebrity privacy.",
        "Unrivalled 100 m private beachfront with Dubai Marina skyline views."
      ],
      pitfallsAndWeaknesses: [
        "Extreme capital barrier to entry with resale starting above 24M AED.",
        "High annual service charge (~42 AED/sq.ft) to maintain Dorchester standards.",
        "Short-term Airbnb rentals are strictly prohibited by building bylaws."
      ],
      airbnbHolidayHomesPolicy: "Strictly Prohibited by HOA; pristine residential sanctuary and quietness enforced.",
      guestParkingReality: "Generous private basement parking with dedicated valet and EV fast charging for every residence.",
      soundproofingRating: "STC 60 dB (German Schuco acoustic glass; virtually dead silent living quarters).",
      elevatorPeakWaitReality: "Zero wait (< 15 seconds); private dedicated elevator banks.",
      hiddenOperatingCosts: "Premium Dorchester management surcharge included in service fees; private pool maintenance."
    },
    ru: {
      honestVerdict: "Золотой стандарт ультра-элитной клубной жизни на Palm Jumeirah. Всего 94 резиденции с безупречным консьерж-сервисом от легендарной Dorchester Collection. Идеальный выбор для сохранения семейного капитала, но абсолютно не подходит для краткосрочной аренды — субаренда строго запрещена уставом дома.",
      strengths: [
        "Бескомпромиссный сервис мирового уровня Dorchester Collection и собственный причал для яхт.",
        "Персональный лифтовой холл практически в каждой резиденции для полной конфиденциальности.",
        "100 метров частного песчаного пляжа с панорамами на сверкающие башни Дубай Марины."
      ],
      pitfallsAndWeaknesses: [
        "Чрезвычайно высокий порог входа на вторичном рынке — цены стартуют от 24 млн AED.",
        "Высокие ежегодные эксплуатационные сборы (~42 AED/кв. фут) для поддержания стандартов Dorchester.",
        "Посуточная аренда (Airbnb) категорически запрещена правилами кондоминиума."
      ],
      airbnbHolidayHomesPolicy: "Строго запрещено ТСЖ; соблюдается статус приватного клубного святилища и абсолютной тишины.",
      guestParkingReality: "Просторный подземный паркинг, персональный валет и станции быстрой зарядки для каждого резидента.",
      soundproofingRating: "STC 60 дБ (Немецкие звукоизоляционные системы Schuco; эталонная тишина в апартаментах).",
      elevatorPeakWaitReality: "Нулевое ожидание (< 15 секунд) благодаря индивидуальным лифтовым узлам.",
      hiddenOperatingCosts: "Надбавка за премиальное управление Dorchester заложена в сервисные сборы; обслуживание частных бассейнов."
    },
    ar: {
      honestVerdict: "المعيار الذهبي للحياة فائقة الفخامة في نخلة جميرا. مع 94 وحدة سكنية فقط، توفر خدمات مجموعة دورتشستر كوليكشن العالمية خصوصية مطلقة. يعتبر العقار ملاذاً مثالياً لحفظ الثروات العائلية، ولكنه غير مناسب للتأجير قصير الأجل نظراً لحظر تأجير العطلات في المبنى.",
      strengths: [
        "خدمات ضيافة عالمية المستوى من دورتشستر كوليكشن ومرسى يخوت خاص للمقيمين.",
        "ردهة مصعد خاصة لكل شقة تقريباً مما يوفر خصوصية تامة للشخصيات المرموقة.",
        "شاطئ رملي خاص بطول 100 متر مع إطلالات بانورامية خلابة على أفق دبي مارينا."
      ],
      pitfallsAndWeaknesses: [
        "حاجز مالي مرتفع جداً لدخول السوق حيث تبدأ أسعار إعادة البيع من 24 مليون درهم.",
        "رسوم صيانة سنوية عالية (~42 درهم/قدم²) للحفاظ على معايير دورتشستر العالمية.",
        "يُحظر التأجير اليومي قصير الأجل (Airbnb) حظراً تاماً بموجب اللائحة الداخلية للبناية."
      ],
      airbnbHolidayHomesPolicy: "محظور تماماً من اتحاد الملاك؛ للحفاظ على الهدوء والسكينة والخصوصية النخبوية.",
      guestParkingReality: "مواقف سفلية رحبة مع خدمة صف سيارات متكاملة ومحطات شحن سريع للسيارات الكهربائية.",
      soundproofingRating: "STC 60 ديسيبل (أنظمة زجاج شوكو الألمانية؛ هدوء مطلق في غرف المعيشة والنوم).",
      elevatorPeakWaitReality: "انتظار شبه منعدم (أقل من 15 ثانية) بفضل المصاعد المخصصة لكل شقة.",
      hiddenOperatingCosts: "رسوم إدارة دورتشستر النخبوية مشمولة في الرسوم السنوية؛ صيانة دورية للمسابح الخاصة."
    },
    zh: {
      honestVerdict: "朱美拉棕榈岛（Palm Jumeirah）低密超奢私人府邸的黄金标杆。全楼仅限量规划 94 套大平层府邸，由享誉百年的多切斯特精选酒店集团（Dorchester Collection）提供全天候管家服务。是家族代际财富传承的顶级护城河，但因公约严禁任何短租民宿，完全不适合高周转投资客。",
      strengths: [
        "享誉全球的多切斯特精选顶级私人管家款待礼遇与私属游艇码头停靠泊位。",
        "近乎全户型配备私属专属入户电梯厅，确保名人名流的绝对私密与安全隔离。",
        "长达 100 米的私属纯白沙滩，正对游艇港璀璨壮丽的城市天际线。"
      ],
      pitfallsAndWeaknesses: [
        "极高的资本入市准入门槛，二手转售门槛起点超过 2,400 万迪拉姆。",
        "为维持多切斯特极致水准，年度基础物业费高达约 42 AED/平方英尺。",
        "大厦业主委员会章程明确明令严禁任何形式的短期民宿（Airbnb）分租出租。"
      ],
      airbnbHolidayHomesPolicy: "业主委员会明令严禁短租，坚决捍卫纯粹住宅圣地的至高静谧与圈层纯粹度。",
      guestParkingReality: "奢华地下专属私家车库，为每户配备专属代客泊车与大功率快速充电桩。",
      soundproofingRating: "STC 60 分贝（德国顶级旭格 Schuco 声学隔音系统，室内达到近乎绝对真空的静音表现）。",
      elevatorPeakWaitReality: "零候梯等待（小于 15 秒），尊享专属独立私家入户电梯组。",
      hiddenOperatingCosts: "年度物业费中内含多切斯特奢华品牌管理溢价，另附私人露台温控泳池的专项维护费。"
    },
    de: {
      honestVerdict: "Der Goldstandard für ultra-exklusives Wohnen auf der Palm Jumeirah. Mit nur 94 Residenzen sind Privatsphäre und der White-Glove-Service der Dorchester Collection unübertroffen. Ideal zur Vermögenserhaltung, jedoch ungeeignet für Kurzzeitvermieter, da Ferienvermietung untersagt ist.",
      strengths: [
        "Kompromisslose Gastfreundschaft der Dorchester Collection und privater Bootsanleger.",
        "Privates Aufzugsfoyer für nahezu jede Einheit garantiert absolute Diskretion.",
        "100 m privater Sandstrand mit unverbaubarem Blick auf die Skyline der Dubai Marina."
      ],
      pitfallsAndWeaknesses: [
        "Extrem hohe Einstiegshürde mit Wiederverkaufspreisen ab über 24 Mio. AED.",
        "Hohe jährliche Servicegebühren (~42 AED/sq.ft) zur Wahrung der Dorchester-Standards.",
        "Kurzzeitvermietungen (Airbnb) sind laut Hausordnung strikt verboten."
      ],
      airbnbHolidayHomesPolicy: "Von der HOA strikt untersagt; absolute Ruhe und exklusiver Rückzugsort werden gewährleistet.",
      guestParkingReality: "Großzügige Tiefgaragenplätze mit dediziertem Valet-Service und EV-Schnellladern.",
      soundproofingRating: "STC 60 dB (Deutsches Schüco-Akustikglas; nahezu vollkommene Stille im Wohnbereich).",
      elevatorPeakWaitReality: "Keine Wartezeit (< 15 Sekunden) durch private, separate Aufzugsgruppen.",
      hiddenOperatingCosts: "Premium-Managementaufschlag von Dorchester in den Gebühren enthalten; private Poolwartung."
    },
    fr: {
      honestVerdict: "La référence absolue du très grand luxe résidentiel sur Palm Jumeirah. Avec 94 appartements seulement, l'intimité et le service Dorchester Collection sont inégalés. Idéal pour la préservation patrimoniale, mais inadapté aux investisseurs saisonniers car la sous-location y est bannie.",
      strengths: [
        "Excellence hôtelière Dorchester Collection et ponton d'amarrage privé pour yachts.",
        "Palier d'ascenseur privatif pour presque chaque unité, assurant une discrétion absolue.",
        "Plage de sable blanc privée de 100 mètres face à la skyline de Dubai Marina."
      ],
      pitfallsAndWeaknesses: [
        "Barrière financière très élevée, les reventes débutant au-delà de 24 millions d'AED.",
        "Charges annuelles importantes (~42 AED/pi²) pour financer les prestations Dorchester.",
        "La location courte durée type Airbnb est strictement prohibée par le règlement de copropriété."
      ],
      airbnbHolidayHomesPolicy: "Strictement interdit par le syndicat ; sanctuaire résidentiel et quiétude totale protégés.",
      guestParkingReality: "Sous-sol spacieux avec voiturier attitré et bornes de recharge rapide pour chaque lot.",
      soundproofingRating: "STC 60 dB (Châssis et vitrages allemands Schüco ; insonorisation d'un calme absolu).",
      elevatorPeakWaitReality: "Attente nulle (< 15 secondes) grâce aux batteries d'ascenseurs privatifs.",
      hiddenOperatingCosts: "Surtaxe de gestion hôtelière Dorchester incluse dans les charges ; entretien des bassins privatifs."
    },
    it: {
      honestVerdict: "Il punto di riferimento per l'abitare ultra-prime a Palm Jumeirah. Con appena 94 residenze, la privacy e i servizi Dorchester Collection sono senza pari. Perfetto per la tutela dei patrimoni familiari, ma inadatto a chi punta su affitti brevi poiché vietati dal regolamento.",
      strengths: [
        "Ospitalità Dorchester Collection senza compromessi e pontile privato per imbarcazioni.",
        "Foyer con ascensore privato per quasi ogni residenza a tutela della massima riservatezza.",
        "100 metri di spiaggia privata incontaminata con vista panoramica su Dubai Marina."
      ],
      pitfallsAndWeaknesses: [
        "Soglia di ingresso elevatissima sul mercato secondario, con prezzi sopra i 24 milioni di AED.",
        "Spese di gestione considerevoli (~42 AED/sq.ft) per mantenere gli standard Dorchester.",
        "Gli affitti brevi stile Airbnb sono categoricamente vietati dal regolamento di condominio."
      ],
      airbnbHolidayHomesPolicy: "Rigorosamente vietato dal regolamento; oasi di totale riservatezza e silenzio.",
      guestParkingReality: "Generoso parcheggio sotterraneo con car valet riservato e colonnine veloci per ciascuna dimora.",
      soundproofingRating: "STC 60 dB (Sistemi di vetrata tedeschi Schüco; silenzio assoluto all'interno degli appartamenti).",
      elevatorPeakWaitReality: "Attesa nulla (< 15 secondi) grazie a batterie di ascensori private.",
      hiddenOperatingCosts: "Sovrapprezzo di gestione Dorchester compreso nelle quote ordinarie; manutenzione piscine private."
    },
    tr: {
      honestVerdict: "Palm Jumeirah'da butik ultra-lüks yaşamın altın standardı. Yalnızca 94 rezidansı ile Dorchester Collection'ın sunduğu mahremiyet ve beyaz eldivenli hizmet rakipsizdir. Kuşaklararası servet koruması için idealdir; ancak tatil amaçlı kısa dönem kiralama yasak olduğundan bu yatırımcılara uygun değildir.",
      strengths: [
        "Ödünsüz Dorchester Collection misafirperverliği ve özel yat iskelesi.",
        "Neredeyse her rezidans için tam ünlüler düzeyinde gizlilik sağlayan özel asansör holü.",
        "Dubai Marina manzaralı 100 metrelik eşsiz özel kumsal plaj."
      ],
      pitfallsAndWeaknesses: [
        "İkinci elde 24 milyon AED'nin üzerinde başlayan son derece yüksek sermaye giriş barajı.",
        "Dorchester standartlarını korumak için yüksek yıllık aidat bedeli (~42 AED/sq.ft).",
        "Airbnb ve kısa dönem tatil kiralamaları bina kuralları gereği kesinlikle yasaktır."
      ],
      airbnbHolidayHomesPolicy: "Bina yönetimi tarafından kesinlikle yasaklanmıştır; mutlak huzur ve mahremiyet korunur.",
      guestParkingReality: "Her konut için özel vale ve elektrikli hızlı şarj istasyonlarına sahip geniş kapalı otopark.",
      soundproofingRating: "STC 60 dB (Alman Schüco akustik cam; yaşam alanlarında adeta mutlak sessizlik).",
      elevatorPeakWaitReality: "Sıfır bekleme süresi (< 15 saniye); özel tahsisli asansör şaftları.",
      hiddenOperatingCosts: "Aidatlara dahil Dorchester yönetim bedeli ve özel havuzların periyodik mekanik bakımı."
    },
    hi: {
      honestVerdict: "पाम जुमेराह पर बुटीक अल्ट्रा-प्राइम लिविंग का स्वर्ण मानक। केवल 94 आवासों के साथ, डोरचेस्टर कलेक्शन की गोपनीयता और सफेद दस्ताने वाली सेवा बेजोड़ है। पीढ़ीगत धन संरक्षण के लिए आदर्श, हालांकि अल्पकालिक किराये के निवेशकों के लिए बिल्कुल अनुपयुक्त क्योंकि अवकाश गृह किराए पर देना प्रतिबंधित है।",
      strengths: [
        "डोरचेस्टर कलेक्शन का अद्वितीय आतिथ्य और निजी नाव जेट्टी।",
        "वस्तुतः प्रत्येक निवास के लिए निजी लिफ्ट फ़ोयर जो पूर्ण गोपनीयता सुनिश्चित करता है।",
        "दुबई मरीना स्काईलाइन दृश्यों के साथ 100 मीटर का अद्वितीय निजी समुद्र तट।"
      ],
      pitfallsAndWeaknesses: [
        "24M AED से ऊपर शुरू होने वाले पुनर्विक्रय के साथ अत्यधिक पूंजी बाधा।",
        "डोरचेस्टर मानकों को बनाए रखने के लिए उच्च वार्षिक सेवा शुल्क (~42 AED/वर्ग फुट)।",
        "भवन उप-नियमों द्वारा अल्पकालिक एयरबीएनबी किराए पर पूरी तरह से प्रतिबंध है।"
      ],
      airbnbHolidayHomesPolicy: "एचओए द्वारा सख्त वर्जित; प्राचीन आवासीय शांति और शांति लागू की गई।",
      guestParkingReality: "प्रत्येक निवास के लिए समर्पित वैलेट और ईवी फास्ट चार्जिंग के साथ उदार निजी बेसमेंट पार्किंग।",
      soundproofingRating: "एसटीसी 60 डीबी (जर्मन शुकू ध्वनिक ग्लास; वस्तुतः बिल्कुल शांत रहने का कमरा)।",
      elevatorPeakWaitReality: "शून्य प्रतीक्षा (< 15 सेकंड); निजी समर्पित लिफ्ट बैंक।",
      hiddenOperatingCosts: "सेवा शुल्क में शामिल प्रीमियम डोरचेस्टर प्रबंधन अधिभार; निजी पूल रखरखाव।"
    },
    ur: {
      honestVerdict: "پام جمیرہ پر پرتعیش اور باوقار رہائش کا اعلیٰ ترین معیار۔ صرف 94 پرائیویٹ پینٹ ہاؤسز کے ساتھ ڈورچسٹر کلیکشن کی ذاتی خدمات لاجواب ہیں۔ خاندانی دولت کے محفوظ اثاثے کے لیے بہترین انتخاب ہے، البتہ شارٹ ٹرم رینٹل کے سرمایہ کاروں کے لیے غیر موزوں ہے کیونکہ عارضی کرایہ داری ممنوع ہے۔",
      strengths: [
        "ڈورچسٹر کلیکشن کی شاندار مہمان نوازی اور ذاتی پرائیویٹ یاٹ جیٹی۔",
        "ہر اپارٹمنٹ کے لیے الگ نجی لفٹ ہال جو مکمل رازداری کی ضمانت دیتا ہے۔",
        "دبئی مرینا اسکائی لائن کے دلکش نظاروں کے ساتھ 100 میٹر طویل نجی ساحل سمندر۔"
      ],
      pitfallsAndWeaknesses: [
        "سرمایہ کاری کے لیے بہت بھاری رقم درکار ہے، ری سیل پر قیمتیں 24 ملین درہم سے شروع ہوتی ہیں۔",
        "ڈورچسٹر کے اعلیٰ معیار کو برقرار رکھنے کے لیے سالانہ سروس چارجز (~42 درہم فی مربع فٹ) زیادہ ہیں۔",
        "بلڈنگ کے اصول و ضوابط کے تحت ایئر بی این بی اور شارٹ ٹرم کرایہ داری پر مکمل پابندی عائد ہے۔"
      ],
      airbnbHolidayHomesPolicy: "انتظامیہ کی طرف سے سختی سے ممنوع؛ عمارت میں انتہائی پرسکون اور خاموش ماحول برقرار رکھا جاتا ہے۔",
      guestParkingReality: "ہر رہائش کے لیے وسیع زیر زمین پارکنگ، مخصوص ویلٹ اور الیکٹرک فاسٹ چارجرز۔",
      soundproofingRating: "STC 60 dB (جرمن شوکو صوتی شیشہ؛ اپارٹمنٹ کے اندر مکمل اور لاجواب خاموشی)۔",
      elevatorPeakWaitReality: "انتظار کا وقت صفر (< 15 سیکنڈ)؛ ہر رہائش کے لیے الگ ذاتی لفٹ۔",
      hiddenOperatingCosts: "ڈورچسٹر برانڈ فیس سروس چارجز میں شامل ہے؛ ذاتی پولز کی مینٹیننس کے اضافی اخراجات۔"
    }
  },
  "sobha-hartland-waves": {
    en: {
      honestVerdict: "One of the most rational, defect-free real estate investments in Dubai. Sobha's complete in-house construction eliminates subcontractor flaws, ensuring high durability and low maintenance costs. Heavy tenant demand from international school families guarantees near-zero vacancy.",
      strengths: [
        "Unmatched German-standard build quality with zero contractor subcontracting.",
        "Captive rental pool from parents of students at adjacent North London Collegiate School.",
        "Reasonable service charges (~19.5 AED/sq.ft) yielding healthy 7.6%+ net returns."
      ],
      pitfallsAndWeaknesses: [
        "Surrounding MBR City sectors are still undergoing infrastructure construction.",
        "Metro access requires a 7-minute taxi or feeder bus ride to Creek Metro Station.",
        "Lagoon promenade attracts local families during weekend mornings."
      ],
      airbnbHolidayHomesPolicy: "Permitted; popular with visiting school parents and medical consultants.",
      guestParkingReality: "Dedicated covered resident parking with accessible surface visitor bays.",
      soundproofingRating: "STC 53 dB (Solid acoustic insulation; very peaceful natural surroundings).",
      elevatorPeakWaitReality: "< 25 seconds with 4 Schindler elevators.",
      hiddenOperatingCosts: "Standard Empower district cooling tariffs apply; very predictable operational overheads."
    },
    ru: {
      honestVerdict: "Одна из самых рациональных и надежных инвестиций в недвижимость Дубая. Собственное строительное подразделение Sobha полностью исключает субподрядчиков, обеспечивая образцовое немецкое качество и минимальные затраты на ремонт. Постоянный спрос со стороны семей учеников международных школ гарантирует околонулевой простой.",
      strengths: [
        "Безупречное качество строительства по немецким стандартам без привлечения сторонних субподрядчиков.",
        "Гарантированный платежеспособный арендный пул: родители учеников элитной North London Collegiate School.",
        "Умеренные эксплуатационные сборы (~19.5 AED/кв. фут), обеспечивающие чистую доходность от 7.6% годовых."
      ],
      pitfallsAndWeaknesses: [
        "Соседние кварталы MBR City все еще находятся в стадии активного строительства инфраструктуры.",
        "До ближайшей станции метро (Creek) требуется 7 минут на такси или шаттл-басе.",
        "Набережная лагуны привлекает семьи с детьми по утрам в выходные дни."
      ],
      airbnbHolidayHomesPolicy: "Разрешена; высокий спрос со стороны родителей школьников, экспатов и медицинских специалистов.",
      guestParkingReality: "Выделенный крытый паркинг для резидентов и открытые гостевые парковочные места.",
      soundproofingRating: "STC 53 дБ (Качественная звукоизоляция фасадов; тихий зеленый оазис вдали от магистралей).",
      elevatorPeakWaitReality: "< 25 секунд благодаря 4 скоростным лифтам Schindler.",
      hiddenOperatingCosts: "Стандартные тарифы Empower на районное охлаждение; крайне предсказуемые эксплуатационные расходы."
    },
    ar: {
      honestVerdict: "واحدة من أكثر الاستثمارات العقارية عقلانية وخلوّاً من العيوب في دبي. يضمن البناء الذاتي المتكامل لشركة شوبا دون مقاولين فرعيين جودة متناهية ومصاريف صيانة منخفضة. يضمن الطلب المستمر من عائلات المدارس الدولية المجاورة معدل إشغال شبه كامل.",
      strengths: [
        "جودة بناء لا تضاهى بمعايير ألمانية دون الاستعانة بأي مقاولين من الباطن.",
        "قاعدة مستأجرين مضمونة من أولياء أمور طلبة مدرسة نورث لندن كوليدجيت المجاورة.",
        "رسوم صيانة معتدلة جداً (~19.5 درهم/قدم²) تحقق عوائد صافية ممتازة تتجاوز 7.6%."
      ],
      pitfallsAndWeaknesses: [
        "لا تزال بعض القطاعات المجاورة في مدينة محمد بن راشد تشهد أعمال تطوير للبنية التحتية.",
        "يتطلب الوصول إلى المترو ركوب تاكسي أو حافلة لمدة 7 دقائق إلى محطة مترو الخور.",
        "يجذب ممشى البحيرة العائلات خلال فترات الصباح في عطلات نهاية الأسبوع."
      ],
      airbnbHolidayHomesPolicy: "مسموح به؛ يحظى بإقبال من أولياء الأمور الزائرين والاستشاريين الطبيين.",
      guestParkingReality: "مواقف مغطاة ومخصصة للسكان مع توفر مواقف سطحية رحبة للزوار.",
      soundproofingRating: "STC 53 ديسيبل (عزل صوتي متين وبيئة طبيعية هادئة ومريحة للغاية).",
      elevatorPeakWaitReality: "أقل من 25 ثانية مع 4 مصاعد حديثة وسريعة من شيندلر.",
      hiddenOperatingCosts: "تطبق تعرفة إمباور القياسية لتبريد المناطق؛ وتعتبر التكاليف التشغيلية متوقعة ومستقرة."
    },
    zh: {
      honestVerdict: "迪拜最理性、工程质量口碑最扎实的硬核资产之一。首创（Sobha）坚持由自家产业工人全流程直营建造，杜绝分包转包施工隐患，极大地保障了建筑耐久度并降低了后续维保成本。背靠顶级国际名校庞大的陪读家庭长租客群，常年近乎零空置率。",
      strengths: [
        "严苛对标德国工业标准的超凡建筑品质，全链条自主施工无第三方转包。",
        "紧邻北伦敦大学学院（NLCS）等顶级名校，坐拥高素质高净值家长长租生力军。",
        "物业费适中公道（约 19.5 AED/平方英尺），实际可稳定录得 7.6% 以上的优异净回报率。"
      ],
      pitfallsAndWeaknesses: [
        "美丹（MBR City）周边部分地块的整体市政交通配套目前仍处于逐步施工建设阶段。",
        "搭乘地铁出行需乘坐 7 分钟出租车或社区穿梭接驳巴士前往迪拜河地铁站（Creek）。",
        "人工水系泻湖滨水步道在周末上午会有较多周边家庭在此休闲散步。"
      ],
      airbnbHolidayHomesPolicy: "允许短租；特别受海外探校家长、跨国讲学教授与医疗顾问群体的青睐。",
      guestParkingReality: "配备专属室内业主停车位以及易于寻找的充裕地面访客专用车位。",
      soundproofingRating: "STC 53 分贝（高密闭性声学隔音屏障；环抱绿植公园，整体声环境极为清幽静谧）。",
      elevatorPeakWaitReality: "配置 4 部 Schindler 高速原厂电梯，平均候梯等待时间小于 25 秒。",
      hiddenOperatingCosts: "按标准 Empower 区域供冷资费结算，整体日常运营支出透明且高度可预期。"
    },
    de: {
      honestVerdict: "Eine der rationalsten und mangelfreiesten Immobilieninvestitionen in Dubai. Sobhas vollständiger Verzicht auf Subunternehmer garantiert deutsche Bauqualität und niedrige Instandhaltungskosten. Die hohe Nachfrage von Familien internationaler Schulen sichert nahezu Vollvermietung.",
      strengths: [
        "Unübertroffene deutsche Bauqualität durch vollständige In-House-Errichtung ohne Fremdfirmen.",
        "Gesicherter Mieterpool durch Eltern der benachbarten renommierten North London Collegiate School.",
        "Faire Servicegebühren (~19,5 AED/sq.ft) mit gesunder Nettorendite von über 7,6%."
      ],
      pitfallsAndWeaknesses: [
        "Umliegende MBR City Sektoren befinden sich teilweise noch in der Infrastrukturentwicklung.",
        "Metro-Anbindung erfordert 7 Minuten Taxifahrt zur Creek Metro Station.",
        "Die Lagunenpromenade zieht am Wochenende vormittags Familien an."
      ],
      airbnbHolidayHomesPolicy: "Erlaubt; beliebt bei Gasteltern, Medizinern und internationalen Beratern.",
      guestParkingReality: "Feste überdachte Anwohnerparkplätze und gut zugängliche Besucherparkplätze.",
      soundproofingRating: "STC 53 dB (Solide Schalldämmung; sehr friedliche, grüne Umgebung).",
      elevatorPeakWaitReality: "< 25 Sekunden mit 4 modernen Schindler-Aufzügen.",
      hiddenOperatingCosts: "Standard-Fernkältetarife von Empower; sehr transparente und planbare Betriebskosten."
    },
    fr: {
      honestVerdict: "L'un des investissements immobiliers les plus fiables et rigoureux de Dubaï. La construction 100 % intégrée de Sobha élimine les défauts de sous-traitance, assurant une durabilité remarquable et des charges d'entretien faibles. La forte demande des familles d'écoles internationales garantit une vacance locative minimale.",
      strengths: [
        "Qualité de construction aux normes allemandes sans recours à la sous-traitance.",
        "Bassin locatif captif issu des familles d'élèves de la prestigieuse North London Collegiate School.",
        "Charges modérées (~19,5 AED/pi²) offrant un rendement locatif net supérieur à 7,6 %."
      ],
      pitfallsAndWeaknesses: [
        "Les secteurs voisins de MBR City poursuivent le développement de leurs infrastructures.",
        "L'accès au métro nécessite 7 minutes en taxi ou navette jusqu'à la station Creek.",
        "La promenade du lagon est fréquentée par les familles le week-end en matinée."
      ],
      airbnbHolidayHomesPolicy: "Autorisé ; recherché par les parents d'élèves en visite et consultants.",
      guestParkingReality: "Stationnement résidentiel couvert dédié et places visiteurs en surface pratiques.",
      soundproofingRating: "STC 53 dB (Excellente isolation phonique ; cadre naturel particulièrement calme).",
      elevatorPeakWaitReality: "< 25 secondes grâce à 4 ascenseurs Schindler performants.",
      hiddenOperatingCosts: "Tarification de climatisation Empower standard ; frais d'exploitation très prévisibles."
    },
    it: {
      honestVerdict: "Uno degli investimenti più razionali ed esenti da difetti a Dubai. La costruzione interamente in-house di Sobha azzera le criticità dei subappalti, assicurando massima durabilità e spese di manutenzione minime. La domanda delle famiglie delle scuole internazionali garantisce uno sfitto prossimo allo zero.",
      strengths: [
        "Qualità costruttiva di livello tedesco senza alcun ricorso a subappaltatori terzi.",
        "Bacino di locatari garantito dai genitori degli allievi della North London Collegiate School.",
        "Spese condominiali contenute (~19,5 AED/sq.ft) per una solida redditività netta del 7,6%+."
      ],
      pitfallsAndWeaknesses: [
        "Alcuni settori limitrofi di MBR City sono tuttora interessati da lavori infrastrutturali.",
        "Il collegamento alla metropolitana richiede 7 minuti di taxi verso la stazione Creek Metro.",
        "La passeggiata della laguna attrae famiglie residenti nei fine settimana.",
      ],
      airbnbHolidayHomesPolicy: "Consentito; ideale per genitori in visita, medici e consulenti d'affari.",
      guestParkingReality: "Parcheggio residenti coperto e stalli dedicati agli ospiti in superficie ben accessibili.",
      soundproofingRating: "STC 53 dB (Solido isolamento acustico; contesto verde e rilassante).",
      elevatorPeakWaitReality: "< 25 secondi con 4 moderni ascensori Schindler.",
      hiddenOperatingCosts: "Tariffe standard del teleriscaldamento Empower; costi operativi estremamente prevedibili."
    },
    tr: {
      honestVerdict: "Dubai'deki en rasyonel ve kusursuz gayrimenkul yatırımlarından biri. Sobha'nın hiçbir taşeron kullanmadan tamamen kendi bünyesinde inşa etmesi, Alman standartlarında dayanıklılık ve düşük bakım masrafı sağlar. Bitişikteki uluslararası okul ailelerinin yüksek talebi sıfıra yakın boşluk oranını garanti eder.",
      strengths: [
        "Taşeron kullanılmadan gerçekleştirilen eşsiz Alman standartlarında inşaat kalitesi.",
        "Bitişikteki North London Collegiate School öğrenci velilerinden oluşan hazır kiracı profili.",
        "Yıllık %7.6'nın üzerinde net getiri sağlayan makul aidat bedelleri (~19.5 AED/sq.ft)."
      ],
      pitfallsAndWeaknesses: [
        "MBR City'nin çevre bölgelerinde altyapı geliştirme çalışmaları devam etmektedir.",
        "Metroya ulaşım için Creek Metro İstasyonu'na 7 dakikalık taksi yolculuğu gereklidir.",
        "Lagün kordonu hafta sonu sabah saatlerinde çevre ailelerin uğrak noktasıdır."
      ],
      airbnbHolidayHomesPolicy: "Serbesttir; şehri ziyaret eden okul velileri ve sağlık danışmanları tarafından çok talep görür.",
      guestParkingReality: "Tahsis edilmiş kapalı konut otoparkı ve zemin seviyesinde misafir park alanları.",
      soundproofingRating: "STC 53 dB (Güçlü akustik yalıtım; doğayla iç içe, huzurlu bir çevre).",
      elevatorPeakWaitReality: "4 adet yüksek hızlı Schindler asansör ile 25 saniyenin altında bekleme.",
      hiddenOperatingCosts: "Standart Empower bölge soğutma tarifesi uygulanır; işletme giderleri son derece şeffaf ve öngörülebilirdir."
    },
    hi: {
      honestVerdict: "दुबई में सबसे तर्कसंगत, दोष-मुक्त अचल संपत्ति निवेशों में से एक। सोभा का पूर्ण इन-हाउस निर्माण उप-ठेकेदार की खामियों को समाप्त करता है, जिससे उच्च स्थायित्व और कम रखरखाव लागत सुनिश्चित होती है। अंतरराष्ट्रीय स्कूल के परिवारों से भारी किरायेदार मांग लगभग शून्य रिक्ति की गारंटी देती है।",
      strengths: [
        "शून्य ठेकेदार उप-ठेकेदारी के साथ बेजोड़ जर्मन-मानक निर्माण गुणवत्ता।",
        "निकटवर्ती नॉर्थ लंदन कॉलेजिएट स्कूल के छात्रों के माता-पिता से निश्चित किरायेदार पूल।",
        "उचित सेवा शुल्क (~19.5 AED/वर्ग फुट) जिससे स्वस्थ 7.6%+ शुद्ध रिटर्न मिलता है।"
      ],
      pitfallsAndWeaknesses: [
        "आसपास के एमबीआर सिटी क्षेत्रों में अभी भी बुनियादी ढांचे का निर्माण चल रहा है।",
        "मेट्रो पहुंच के लिए क्रीक मेट्रो स्टेशन तक 7 मिनट की टैक्सी या फीडर बस की आवश्यकता होती है।",
        "लैगून सैरगाह सप्ताहांत की सुबह स्थानीय परिवारों को आकर्षित करता है।"
      ],
      airbnbHolidayHomesPolicy: "अनुमति; स्कूल के माता-पिता और चिकित्सा सलाहकारों के बीच लोकप्रिय।",
      guestParkingReality: "सुलभ सतह आगंतुक बे के साथ समर्पित कवर निवासी पार्किंग।",
      soundproofingRating: "एसटीसी 53 डीबी (ठोस ध्वनिक इन्सुलेशन; बहुत शांतिपूर्ण प्राकृतिक परिवेश)।",
      elevatorPeakWaitReality: "4 शिंडलर लिफ्टों के साथ < 25 सेकंड।",
      hiddenOperatingCosts: "मानक एम्पावर डिस्ट्रिक्ट कूलिंग टैरिफ लागू होते हैं; बहुत अनुमानित परिचालन खर्च।"
    },
    ur: {
      honestVerdict: "دبئی میں سب سے حقیقت پسندانہ اور نقائص سے پاک پراپرٹی سرمایہ کاری۔ شوبھا کی اپنی تعمیراتی ٹیم بغیر کسی سب کنٹریکٹر کے جرمن معیار کی مضبوطی اور کم مینٹیننس اخراجات کو یقینی بناتی ہے۔ قریبی انٹرنیشنل اسکول کے خاندانوں کی جانب سے کرائے کی زبردست مانگ خالی رہنے کے امکان کو ختم کر دیتی ہے۔",
      strengths: [
        "بغیر کسی سب کنٹریکٹر کے مکمل طور پر جرمن معیار کی شاندار تعمیر۔",
        "نارتھ لندن کالجیٹ اسکول کے طلباء کے والدین کی صورت میں مستقل اور قابل اعتماد کرایہ دار۔",
        "انتہائی مناسب سروس چارجز (~19.5 درہم فی مربع فٹ) جو 7.6 فیصد سے زائد خالص منافع دیتے ہیں۔"
      ],
      pitfallsAndWeaknesses: [
        "ایم بی آر سٹی کے قریبی سیکٹرز میں ابھی کچھ بنیادی ڈھانچے کی تعمیر جاری ہے۔",
        "میٹرو تک جانے کے لیے کریک میٹرو اسٹیشن تک 7 منٹ کی ٹیکسی یا شٹل بس درکار ہوتی ہے۔",
        "ہفتے کی صبح جھیل کے کنارے بنے پرومینیڈ پر خاندانوں کی کچھ چہل پہل رہتی ہے۔"
      ],
      airbnbHolidayHomesPolicy: "اجازت ہے؛ اسکول کے وزٹنگ والدین اور کنسلٹنٹس میں کافی مقبول ہے۔",
      guestParkingReality: "رہائشیوں کے لیے مخصوص کورڈ پارکنگ اور مہمانوں کے لیے کھلی پارکنگ کی وافر سہولت۔",
      soundproofingRating: "STC 53 dB (بہترین صوتی تنصیبات؛ قدرتی اور مکمل پرامن ماحول)۔",
      elevatorPeakWaitReality: "شینڈلر کے 4 لفٹوں کے ساتھ 25 سیکنڈ سے بھی کم۔",
      hiddenOperatingCosts: "ایم پاور کے عام ضلعی چارجز لاگو ہوتے ہیں؛ ماہانہ اخراجات مکمل طور پر شفاف اور متوقع ہیں۔"
    }
  },
  "creek-waters": {
    en: {
      honestVerdict: "The architectural peak of Creek Island. Significantly refined floorplans and balcony proportions compared to early Creek developments, with a world-class cantilevered infinity pool. An ideal balance of capital appreciation and blue-chip tenant demand in Dubai's premier car-free island masterplan.",
      strengths: [
        "Unbeatable Creek Island waterfront position with permanent skyline panoramas.",
        "Car-free island urban design: steps from Creek Marina, yacht club, and Central Park.",
        "Emaar masterplan execution with strong liquidity and long-term resale security."
      ],
      pitfallsAndWeaknesses: [
        "Broad Dubai Creek Harbour masterplan remains under ongoing construction through 2028.",
        "Driving to Downtown Dubai requires crossing the Ras Al Khor corridor (12-15 min).",
        "Empower district cooling charges are billed based on consumption plus quarterly capacity tariffs."
      ],
      airbnbHolidayHomesPolicy: "Permitted; high demand from European tourists seeking waterfront living near Downtown.",
      guestParkingReality: "Dedicated podium resident bays with ample Creek Marina public parking garages.",
      soundproofingRating: "STC 54 dB (Peaceful maritime acoustic environment; zero highway noise).",
      elevatorPeakWaitReality: "< 30 seconds with 6 high-speed Otis elevators.",
      hiddenOperatingCosts: "Standard Empower cooling demand charges (~1,400 AED/quarter base charge)."
    },
    ru: {
      honestVerdict: "Архитектурная вершина острова Creek Island. Значительно улучшенные планировки и пропорции балконов по сравнению с первыми очередями Creek, с видовым консольным бассейном мирового уровня. Идеальный баланс роста капитала и спроса со стороны респектабельных арендаторов в флагманском пешеходном районе Дубая.",
      strengths: [
        "Непревзойденное расположение на первой линии набережной острова с вечной панорамой на горизонт Дубая.",
        "Пешеходная урбанистическая концепция острова: в нескольких шагах от марины для яхт, яхт-клуба и Central Park.",
        "Безупречная реализация мастер-плана от Emaar с высокой ликвидностью и защитой капитала."
      ],
      pitfallsAndWeaknesses: [
        "Генеральный план Dubai Creek Harbour продолжает развиваться и застраиваться до 2028 года.",
        "Поездка на автомобиле до Downtown Dubai занимает 12-15 минут через транспортный коридор Ras Al Khor.",
        "Счета за охлаждение Empower формируются из фактического расхода плюс обязательной платы за мощность."
      ],
      airbnbHolidayHomesPolicy: "Разрешена; высокий спрос со стороны европейских туристов, ценящих курортный образ жизни у воды.",
      guestParkingReality: "Выделенные места на паркинге подиума для жильцов и просторные общественные паркинги у Creek Marina.",
      soundproofingRating: "STC 54 дБ (Умиротворяющая морская акустическая среда; полное отсутствие шума автострад).",
      elevatorPeakWaitReality: "< 30 секунд благодаря 6 скоростным лифтам Otis.",
      hiddenOperatingCosts: "Стандартные квартальные платежи за мощность Empower (~1,400 AED/квартал)."
    },
    ar: {
      honestVerdict: "الذروة المعمارية لجزيرة كريك آيلاند. تتميز بمخططات طوابق وشرفات متطورة ومدروسة للغاية مقارنة بالمراحل الأولى، مع مسبح كابولي لا متناهي عالمي المستوى. يمثل توازناً مثالياً بين نمو رأس المال والطلب الإيجاري النخبوي في أرقى بيئة جزرية خالية من السيارات في دبي.",
      strengths: [
        "موقع مائي فريد في جزيرة الخور مع إطلالات أفقية دائمة لا يمكن حجبها على داون تاون دبي.",
        "تصميم حضري للمشاة خالٍ من حركة السيارات: خطوات من مارينا الخور ونادي اليخوت والحديقة المركزية.",
        "تنفيذ استثنائي لمخطط إعمار يضمن سيولة إعادة بيع سريعة وأماناً استثمارياً طويل الأمد."
      ],
      pitfallsAndWeaknesses: [
        "لا يزال المخطط الرئيسي العام لميناء خور دبي يشهد أعمال تطوير مستمرة حتى عام 2028.",
        "تتطلب القيادة إلى وسط مدينة دبي عبور محور رأس الخور (12-15 دقيقة).",
        "تُحتسب فواتير تبريد إمباور بناءً على الاستهلاك الفعلي مضافاً إليها تعرفة السعة الفصلية."
      ],
      airbnbHolidayHomesPolicy: "مسموح به؛ طلب مرتفع من السياح الأوروبيين الراغبين في حياة ساحلية راقية قريبة من الداون تاون.",
      guestParkingReality: "مواقف مخصصة للسكان في البوديوم مع وفرة مواقف السيارات العامة في مارينا الخور.",
      soundproofingRating: "STC 54 ديسيبل (بيئة صوتية بحرية هادئة ومنعزلة تماماً عن ضوضاء الطرق السريعة).",
      elevatorPeakWaitReality: "أقل من 30 ثانية مع 6 مصاعد أوتيس ذكية فائقة السرعة.",
      hiddenOperatingCosts: "رسوم سعة التبريد الربع سنوية لشركة إمباور (~1400 درهم كرسوم أساسية كل ربع سنة)."
    },
    zh: {
      honestVerdict: "迪拜云溪岛（Creek Island）的当代建筑巅峰之作。相较于云溪港早期期房，其户型开间与景观阳台进深比例得到了极大的优化迭代，并配有极富视觉冲击力的悬挑高空无边际泳池。是迪拜无车岛慢行城市规划中兼具长远资本增值与蓝筹租客吸引力的典范资产。",
      strengths: [
        "独享云溪岛一线水运滨水绝佳席位，永久无遮挡纵览哈利法塔璀璨天际线。",
        "绿色低碳无车化岛屿规划：步行数步即达游艇码头（Creek Marina）、游艇俱乐部与中央中央公园绿地。",
        "伊玛尔（Emaar）旗舰级造城执行力，资产二手转售流动性高，财富避险属性突出。"
      ],
      pitfallsAndWeaknesses: [
        "迪拜云溪港（Dubai Creek Harbour）整体宏大宏伟蓝图预计将持续施工扩建至 2028 年前后。",
        "驾车前往市中心哈利法塔商圈需经由 Ras Al Khor 快速走廊（车程约 12-15 分钟）。",
        "Empower 集中供冷系统按实际计量电量外加每季度固定的基础容量备用金双轨计费。"
      ],
      airbnbHolidayHomesPolicy: "完全允许短租民宿；极受青睐于水岸静谧度假同时又贴近市中心商业配套的欧美旅客群体欢迎。",
      guestParkingReality: "群楼裙房专属业主车位，并配有可无缝连通的云溪游艇码头大型公共地下停车楼。",
      soundproofingRating: "STC 54 分贝（舒缓宁谧的水域声学环境；室内零高速干道噪音干扰）。",
      elevatorPeakWaitReality: "配备 6 部 Otis 原厂高速电梯，平均候梯时间小于 30 秒。",
      hiddenOperatingCosts: "常规 Empower 集中供冷容量基本费（每季度约 1,400 迪拉姆固定支出）。"
    },
    de: {
      honestVerdict: "Der architektonische Höhepunkt von Creek Island. Deutlich optimierte Grundrisse und Balkonproportionen im Vergleich zu früheren Creek-Bauten, mit spektakulärem freitragendem Infinity-Pool. Eine perfekte Balance aus Wertsteigerung und erstklassiger Mieter-Nachfrage auf Dubais autofreier Vorzeigeinsel.",
      strengths: [
        "Unschlagbare Wasserlage auf Creek Island mit dauerhaftem Skyline-Blick.",
        "Autofreies Inselkonzept: wenige Schritte zu Creek Marina, Yachtclub und Central Park.",
        "Emaar-Masterplan-Ausführung mit exzellenter Wiederverkaufsliquidität und Sicherheit."
      ],
      pitfallsAndWeaknesses: [
        "Der umfassende Dubai Creek Harbour Masterplan wird bis 2028 weiter ausgebaut.",
        "Die Fahrt nach Downtown Dubai dauert über den Ras Al Khor Korridor ca. 12-15 Minuten.",
        "Empower-Kühlgebühren setzen sich aus Verbrauch und vierteljährlichen Kapazitätstarifen zusammen."
      ],
      airbnbHolidayHomesPolicy: "Erlaubt; sehr gefragt bei europäischen Urlaubern, die maritimes Wohnen nahe Downtown schätzen.",
      guestParkingReality: "Eigene Podiumsparkplätze für Bewohner und ausreichend öffentliche Parkhäuser an der Creek Marina.",
      soundproofingRating: "STC 54 dB (Friedliche maritime Akustik; keinerlei Autobahn- oder Schnellstraßenlärm).",
      elevatorPeakWaitReality: "< 30 Sekunden mit 6 Hochgeschwindigkeitsaufzügen von Otis.",
      hiddenOperatingCosts: "Standardmäßige Empower-Fernkälte-Kapazitätsgebühr (~1.400 AED/Quartal Grundgebühr)."
    },
    fr: {
      honestVerdict: "L'apogée architectural de Creek Island. Des plans et des proportions de terrasses nettement plus aboutis que les premiers développements de Creek, avec une piscine à débordement suspendue d'exception. Un équilibre parfait entre valorisation du capital et demande de locataires premium au cœur d'une île piétonne.",
      strengths: [
        "Emplacement front de mer inégalé sur Creek Island avec vues dégagées sur la skyline.",
        "Conception urbaine sans voiture : à deux pas de la marina de Creek, du yacht-club et de Central Park.",
        "Excellence d'exécution d'Emaar garantissant une forte liquidité à la revente."
      ],
      pitfallsAndWeaknesses: [
        "Le masterplan global de Dubai Creek Harbour demeure en développement actif jusqu'en 2028.",
        "Le trajet en voiture vers Downtown Dubai nécessite de traverser Ras Al Khor (12-15 min).",
        "La climatisation Empower est facturée à la consommation plus une redevance trimestrielle de capacité."
      ],
      airbnbHolidayHomesPolicy: "Autorisé ; plébiscité par les touristes européens en quête d'art de vivre au bord de l'eau.",
      guestParkingReality: "Emplacements résidents en podium et vastes parkings publics à la marina de Creek.",
      soundproofingRating: "STC 54 dB (Ambiance maritime paisible ; absence totale de nuisances routières).",
      elevatorPeakWaitReality: "< 30 secondes grâce à 6 ascenseurs Otis ultra-rapides.",
      hiddenOperatingCosts: "Frais de capacité Empower standards (environ 1 400 AED/trimestre de base)."
    },
    it: {
      honestVerdict: "Il vertice architettonico di Creek Island. Planimetrie e proporzioni dei terrazzi notevolmente perfezionate rispetto alle prime fasi di Creek, arricchite da una spettacolare infinity pool a sbalzo. L'equilibrio perfetto tra rivalutazione del capitale e solidità della domanda locativa.",
      strengths: [
        "Posizione fronte mare impareggiabile a Creek Island con panorama permanente sulla skyline.",
        "Design urbano car-free: a pochi passi dalla Creek Marina, dallo yacht club e dal Central Park.",
        "Realizzazione del masterplan Emaar con alta liquidità e sicurezza di rivendita nel tempo."
      ],
      pitfallsAndWeaknesses: [
        "Il grande piano di sviluppo di Dubai Creek Harbour resterà in espansione fino al 2028.",
        "Raggiungere Downtown Dubai in auto richiede di percorrere il corridoio di Ras Al Khor (12-15 min).",
        "La climatizzazione Empower prevede addebito a consumo oltre alla tariffa trimestrale di capacità."
      ],
      airbnbHolidayHomesPolicy: "Consentito; molto richiesto da turisti internazionali che cercano una residenza marina vicina a Downtown.",
      guestParkingReality: "Posti auto riservati nel podio e ampi garage pubblici nei pressi della Creek Marina.",
      soundproofingRating: "STC 54 dB (Contesto acustico marittimo rilassante; nessun rumore autostradale).",
      elevatorPeakWaitReality: "< 30 secondi con 6 ascensori Otis ad alta velocità.",
      hiddenOperatingCosts: "Costi di capacità fissa Empower (circa 1.400 AED/trimestre di quota base)."
    },
    tr: {
      honestVerdict: "Creek Island'ın mimari zirvesi. Erken dönem Creek projelerine kıyasla belirgin şekilde geliştirilmiş kat planları ve balkon oranları ile dünya standartlarında konsol sonsuzluk havuzuna sahiptir. Dubai'nin araç trafiğinden arındırılmış ada master planında sermaye artışı ve elit kiracı talebinin ideal dengesidir.",
      strengths: [
        "Creek Island su kenarında, kalıcı silüet panoramasına sahip eşsiz ön cephe konumu.",
        "Araçsız ada şehircilik tasarımı: Creek Marina, yat kulübü ve Central Park'a birkaç adım mesafede.",
        "Güçlü yeniden satış likiditesi ve uzun vadeli sermaye güvencesi sunan Emaar kalitesi."
      ],
      pitfallsAndWeaknesses: [
        "Dubai Creek Harbour ana master planı 2028 yılına kadar aktif inşaat ve gelişim sürecindedir.",
        "Downtown Dubai'ye araçla sürüş Ras Al Khor koridoru üzerinden yaklaşık 12-15 dakika sürer.",
        "Empower bölge soğutma bedelleri gerçek tüketime ek olarak üç aylık sabit kapasite tarifesini içerir."
      ],
      airbnbHolidayHomesPolicy: "Serbesttir; Downtown'a yakın sahil yaşamı arayan Avrupalı turistlerden çok yüksek talep görür.",
      guestParkingReality: "Podyumda ayrılmış sakin otopark alanları ve Creek Marina'da geniş halka açık otoparklar.",
      soundproofingRating: "STC 54 dB (Huzurlu deniz kenarı akustik ortamı; otoyol gürültüsü tamamen sıfırdır).",
      elevatorPeakWaitReality: "6 adet yüksek hızlı Otis asansör ile 30 saniyenin altında bekleme.",
      hiddenOperatingCosts: "Standart Empower soğutma kapasite ücretleri (~1.400 AED/çeyrek baz bedeli)."
    },
    hi: {
      honestVerdict: "क्रीक द्वीप का वास्तुशिल्प शिखर। विश्व स्तरीय कैंटिलीवर इन्फिनिटी पूल के साथ शुरुआती क्रीक विकास की तुलना में काफी परिष्कृत फ्लोरप्लान और बालकनी अनुपात। दुबई के प्रमुख कार-मुक्त द्वीप मास्टरप्लान में पूंजीगत प्रशंसा और ब्लू-चिप किरायेदार मांग का एक आदर्श संतुलन।",
      strengths: [
        "स्थायी स्काईलाइन पैनोरमा के साथ अपराजेय क्रीक द्वीप वाटरफ्रंट स्थिति।",
        "कार-मुक्त द्वीप शहरी डिजाइन: क्रीक मरीना, यॉट क्लब और सेंट्रल पार्क से कुछ कदम दूर।",
        "मजबूत तरलता और दीर्घकालिक पुनर्विक्रय सुरक्षा के साथ एम्मार मास्टरप्लान निष्पादन।"
      ],
      pitfallsAndWeaknesses: [
        "व्यापक दुबई क्रीक हार्बर मास्टरप्लान 2028 तक निर्माणाधीन है।",
        "डाउनटाउन दुबई तक गाड़ी चलाने के लिए रास अल खोर गलियारे (12-15 मिनट) को पार करना पड़ता है।",
        "एम्पावर डिस्ट्रिक्ट कूलिंग शुल्क खपत प्लस त्रैमासिक क्षमता टैरिफ के आधार पर बिल किया जाता है।"
      ],
      airbnbHolidayHomesPolicy: "अनुमति; डाउनटाउन के पास वाटरफ्रंट लिविंग की मांग करने वाले पर्यटकों की उच्च मांग।",
      guestParkingReality: "पर्याप्त क्रीक मरीना सार्वजनिक पार्किंग गैरेज के साथ समर्पित पोडियम निवासी बे।",
      soundproofingRating: "एसटीसी 54 डीबी (शांतिपूर्ण समुद्री ध्वनिक वातावरण; शून्य राजमार्ग शोर)।",
      elevatorPeakWaitReality: "6 हाई-स्पीड ओटिस लिफ्ट के साथ < 30 सेकंड।",
      hiddenOperatingCosts: "मानक एम्पावर कूलिंग मांग शुल्क (~1,400 AED/तिमाही आधार शुल्क)।"
    },
    ur: {
      honestVerdict: "کریک آئی لینڈ کا عمارتی شاہکار۔ ابتدائی فیزز کے مقابلے میں کشادہ فلور پلانز اور معیاری بالکونیاں، مع ورلڈ کلاس کینٹی لیورڈ انفینٹی پول۔ دبئی کے کار فری آئی لینڈ ماسٹر پلان میں منافع اور بہترین کرائے داروں کے لیے ایک مثالی سرمایہ کاری۔",
      strengths: [
        "کریک آئی لینڈ پر دلکش واٹر فرنٹ پوزیشن جہاں سے دبئی اسکائی لائن کا کبھی نہ رکنے والا نظارہ ملتا ہے۔",
        "گاڑیوں کے بغیر پرسکون پیدل آئی لینڈ: کریک مرینا، یاٹ کلب اور سینٹرل پارک تک چند قدموں کا فاصلہ۔",
        "اعمار کی شاندار تعمیر جو آسان ری سیل اور طویل مدتی سرمایہ کاری کے تحفظ کی ضامن ہے۔"
      ],
      pitfallsAndWeaknesses: [
        "دبئی کریک ہاربر کا بڑا ماسٹر پلان 2028 تک مرحلہ وار تکمیل کے عمل میں ہے۔",
        "ڈاؤن ٹاؤن دبئی جانے کے لیے راس الخور شاہراہ سے گزرنا پڑتا ہے (تقریباً 12 تا 15 منٹ)۔",
        "ایم پاور کے کولنگ چارجز استعمال اور سہ ماہی کیپیسٹی ٹیرف کی بنیاد پر بل کیے جاتے ہیں۔"
      ],
      airbnbHolidayHomesPolicy: "اجازت ہے؛ ڈاؤن ٹاؤن کے قریب ساحلی رہائش پسند کرنے والے بین الاقوامی سیاحوں میں مقبول۔",
      guestParkingReality: "پوڈیم میں مخصوص رہائشی پارکنگ کے ساتھ کریک مرینا کی کشادہ پبلک پارکنگ۔",
      soundproofingRating: "STC 54 dB (سمندر کی پرسکون فضا؛ ہائی وے اور ٹریفک کا شور بالکل صفر)۔",
      elevatorPeakWaitReality: "اوٹیس کے 6 تیز رفتار لفٹوں کے ساتھ 30 سیکنڈ سے کم۔",
      hiddenOperatingCosts: "ایم پاور کولنگ کے عام چارجز (تقریباً 1,400 درہم فی سہ ماہی بیس چارج)۔"
    }
  },
  "burj-azizi": {
    en: {
      honestVerdict: "At 725 meters, Burj Azizi is the world's second-tallest skyscraper, securing a permanent place in global architectural history. Positioned directly on prime Sheikh Zayed Road, the tower combines an ultra-luxury 7-star hotel, vertical shopping mall, and private residences with the highest observation deck and nightclub on Earth. For investors, the global trophy status and prime DIFC/SZR corridor promise massive sovereign liquidity and capital appreciation. However, buyers must account for supertall service charges (~28 AED/sq.ft) and multi-tier sky lobby elevator transfers for upper residences.",
      strengths: [
        "World's second-tallest building (725m), offering unmatched global landmark status and international resale liquidity.",
        "Prime Sheikh Zayed Road location adjacent to DIFC and World Trade Centre with direct Metro connectivity.",
        "Unrivaled luxury amenities: world's highest observation deck, 7-star vertical mall, and private cantilevered sky pools."
      ],
      pitfallsAndWeaknesses: [
        "Multi-year construction horizon with anticipated completion in 2028, requiring off-plan capital commitment.",
        "High-altitude wind forces require sky lobby transfers for residences located above level 70.",
        "Sheikh Zayed Road ingress ramps experience peak traffic during major exhibitions at Dubai World Trade Centre."
      ],
      airbnbHolidayHomesPolicy: "Permitted through approved 7-star luxury operator program; massive global tourist demand anticipated for observation and trophy residences.",
      guestParkingReality: "Dedicated multi-level subterranean and podium parking with automated VIP valet services.",
      soundproofingRating: "STC 58 dB (Triple-glazed acoustic laminate; zero Sheikh Zayed Road highway intrusion).",
      elevatorPeakWaitReality: "30-45 seconds via ultra-high-speed double-deck destination-controlled lifts (10 m/s).",
      hiddenOperatingCosts: "Empower district cooling capacity charges apply; premium service fees (~28 AED/sq.ft) reflect supertall facade maintenance."
    },
    ru: {
      honestVerdict: "При высоте 725 метров Бурдж Азизи является 2-м по высоте небоскребом в мире после Бурдж-Халифа, вписывая себя в мировую историю архитектуры. Расположенная на первой линии Sheikh Zayed Road, башня объединяет 7-звездочный ультрароскошный отель, вертикальный торговый центр и приватные резиденции с самыми высокими в мире смотровой площадкой и ночным клубом. Для инвесторов статус мирового трофея гарантирует колоссальную ликвидность и высокий рост капитала. Однако следует учитывать эксплуатационные сборы супертолла (~28 AED/кв. фут) и пересадки на лифтовых скай-лобби.",
      strengths: [
        "2-й по высоте небоскреб на планете (725 м), обеспечивающий абсолютный глобальный престиж и международную ликвидность.",
        "Топовая локация на Sheikh Zayed Road рядом с DIFC и World Trade Centre с прямым выходом к метро.",
        "Беспрецедентный набор удобств: самая высокая смотровая площадка, 7-звездочный вертикальный молл и парящие инфинити-бассейны."
      ],
      pitfallsAndWeaknesses: [
        "Срок сдачи запланирован на 2028 год, что требует долгосрочного планирования инвестиционного горизонта.",
        "Особенности супертолла: жителям верхних этажей требуется пересадка в скоростном пересадочном скай-лобби.",
        "В дни крупных международных выставок в DWTC на съездах с шоссе Шейха Заеда возможен плотный трафик."
      ],
      airbnbHolidayHomesPolicy: "Разрешена через сертифицированного отельного оператора 7*; прогнозируется рекордный спрос туристов на трофейные видовые люксы.",
      guestParkingReality: "Многоуровневый подземный паркинг и подиум с автоматизированной службой VIP-валет-паркинга.",
      soundproofingRating: "STC 58 дБ (Трехкамерное акустическое ламинированное остекление; нулевое проникновение шума магистрали).",
      elevatorPeakWaitReality: "30-45 секунд благодаря двухпалубным экспресс-лифтам со скоростью до 10 м/с.",
      hiddenOperatingCosts: "Сборы Empower за мощность охлаждения; эксплуатационный тариф (~28 AED/кв. фут) включает обслуживание супервысотного фасада."
    },
    ar: {
      honestVerdict: "بارتفاعه البالغ 725 متراً، يعد برج عزيزي ثاني أطول ناطحة سحاب في العالم، مما يمنحه مكانة تاريخية في سجل العمارة العالمية. يتميز بموقع استراتيجي مباشر على شارع الشيخ زايد، ويجمع بين فندق فائق الفخامة من فئة 7 نجوم، ومركز تسوق عمودي، ومساكن استثنائية، بالإضافة إلى أعلى منصة مراقبة ونادٍ ليلي على وجه الأرض. يضمن هذا المعلم سيولة هائلة ونمواً استثمارياً كبيراً.",
      strengths: [
        "ثاني أطول مبنى في العالم (725 متراً) مما يوفر شهرة عالمية منقطعة النظير وسيولة إعادة بيع فائقة.",
        "موقع لا مثيل له على شارع الشيخ زايد بجوار مركز دبي المالي العالمي (DIFC) مع ربط مباشر بالمترو.",
        "مرافق حصرية لا تضاهى: أعلى منصة مشاهدة ومطعم في العالم ومركز تسوق عمودي متكامل."
      ],
      pitfallsAndWeaknesses: [
        "أفق البناء يمتد حتى عام 2028 مما يتطلب التزاماً استثمارياً على المخطط.",
        "الارتفاع الشاهق يتطلب التبديل في ردهات السكاي لوبي للوصول إلى الطوابق السكنية العليا.",
        "ازدحام مروري محتمل عند مداخل شارع الشيخ زايد خلال المعارض الكبرى في مركز دبي التجاري العالمي."
      ],
      airbnbHolidayHomesPolicy: "مسموح عبر برنامج إدارة الشقق الفندقية المعتمد من فئة 7 نجوم مع طلب سياحي عالمي متوقع.",
      guestParkingReality: "مواقف مخصصة متعددة الطوابق تحت الأرض وفي البوديوم مع خدمة صف السيارات VIP.",
      soundproofingRating: "STC 58 dB (زجاج مصفح ثلاثي عازل للصوت يعزل ضجيج شارع الشيخ زايد بالكامل).",
      elevatorPeakWaitReality: "30 إلى 45 ثانية بفضل مصاعد دبل-ديك فائقة السرعة بسرعة 10 م/ث.",
      hiddenOperatingCosts: "تطبق رسوم سعة تبريد إمباور؛ ورسوم صيانة البرج الشاهق (~28 درهم/قدم مربع)."
    },
    zh: {
      honestVerdict: "阿齐兹塔（Burj Azizi）以725米的绝世高度傲视全球，稳居全球第二高摩天大楼之位。项目矗立于谢赫扎耶德路核心门户，汇聚七星级超奢酒店、跨多层垂直购物中心、传世顶奢住宅以及全球最高的观景台与高空夜总会。对于投资者而言，无可替代的世界地标光环带来极强的国际资本流动性与资产溢价，但需考量超高层物业维护费（约28 AED/平方英尺）及高区空中大堂换乘机制。",
      strengths: [
        "725米全球第二高楼，赋予资产独一无二的全球知名度与国际超级富豪转售流动性。",
        "雄踞谢赫扎耶德路黄金封面，紧邻DIFC金融中心与世贸中心，地铁无缝直达。",
        "全球顶级奢华配套：世界最高观景台、七星级垂直商场及私人高空无边际泳池。"
      ],
      pitfallsAndWeaknesses: [
        "预计于2028年竣工交付，属于中长期期房资金沉淀投资范畴。",
        "受超高层风阻与垂直交通规划限制，70层以上住户需经由空中大堂（Sky Lobby）换乘转换梯。",
        "迪拜世贸中心举办大型国际展会高峰期，谢赫扎耶德路沿线出入辅道车流量较大。"
      ],
      airbnbHolidayHomesPolicy: "允许通过七星级官方托管运营商开展短租；全球顶级游客对地标高空套房需求极其旺盛。",
      guestParkingReality: "配备多层地下及裙楼专属车库，全天候提供VIP自动化代客泊车服务。",
      soundproofingRating: "STC 58 dB（三玻两腔声学夹胶幕墙，完全隔绝谢赫扎耶德路车流噪音）。",
      elevatorPeakWaitReality: "配备速度高达10米/秒的双层轿厢高速电梯，高峰期平均候梯时间仅30-45秒。",
      hiddenOperatingCosts: "需缴纳Empower集中供冷季度基础容量备用金；超高层外立面清洗及高空维护费用相应计入服务费。"
    },
    de: {
      honestVerdict: "Mit einer Höhe von 725 Metern ist der Burj Azizi der zweithöchste Wolkenkratzer der Erde und sichert sich einen festen Platz in der Architekturgeschichte. Direkt an der repräsentativen Sheikh Zayed Road gelegen, vereint die Landmarke ein 7-Sterne-Luxushotel, eine vertikale Luxus-Mall und High-End-Residenzen mit der weltweit höchsten Aussichtsplattform. Für Investoren bietet der globale Trophäenstatus unvergleichliche Exit-Liquidität und Wertsteigerungspotenzial.",
      strengths: [
        "Zweithöchster Wolkenkratzer der Welt (725 m) mit unübertroffener internationaler Strahlkraft.",
        "Beste Lage an der Sheikh Zayed Road nahe DIFC und World Trade Centre mit direktem Metroanschluss.",
        "Exklusive Rekord-Annehmlichkeiten: Welthöchste Aussichtsplattform, 7-Sterne-Mall und private Sky-Pools."
      ],
      pitfallsAndWeaknesses: [
        "Geplante Fertigstellung 2028 erfordert eine mittelfristige Off-Plan-Kapitalbindung.",
        "Für Residenzen ab Etage 70 ist baubedingt ein Aufzugwechsel an den Sky-Lobbies erforderlich.",
        "Bei internationalen Messen im DWTC kann es auf den Zufahrtsrampen der Sheikh Zayed Road zu Verzögerungen kommen."
      ],
      airbnbHolidayHomesPolicy: "Zulässig über das zertifizierte 7-Sterne-Betreiberprogramm; enorme globale Nachfrage nach Suiten mit Rekordblick.",
      guestParkingReality: "Großzügiges Tiefgaragen- und Podium-Parkhaus mit exklusivem VIP-Valet-Service.",
      soundproofingRating: "STC 58 dB (Dreifach verglastes Akustiklaminat; vollständige Abschirmung des Autobahnlärms).",
      elevatorPeakWaitReality: "30-45 Sekunden durch Doppelstock-Hochgeschwindigkeitsaufzüge (10 m/s).",
      hiddenOperatingCosts: "Empower-Fernkältekosten fallen an; Servicegebühr (~28 AED/sq.ft) spiegelt den Megatall-Unterhalt wider."
    },
    fr: {
      honestVerdict: "Culminant à 725 mètres, Burj Azizi s'impose comme le deuxième plus haut gratte-ciel de la planète. Situé en première ligne sur Sheikh Zayed Road, ce repère architectural abrite un hôtel 7 étoiles d'ultra-luxe, un centre commercial vertical et des résidences de prestige avec la plus haute terrasse panoramique du monde. Ce trophée mondial garantit une liquidité d'arbitrage exceptionnelle auprès d'investisseurs institutionnels.",
      strengths: [
        "Deuxième plus haut gratte-ciel du monde (725 m), conférant un statut d'actif emblématique mondial.",
        "Position stratégique sur Sheikh Zayed Road à deux pas du DIFC et du World Trade Centre avec accès direct au métro.",
        "Prestations inégalées : plus haute terrasse d'observation au monde, centre commercial vertical et piscines en porte-à-faux."
      ],
      pitfallsAndWeaknesses: [
        "Horizon de livraison prévu en 2028 nécessitant un engagement financier sur plan.",
        "La gestion aérodynamique impose un transfert d'ascenseur en sky lobby pour les étages supérieurs (70+).",
        "Trafic ponctuel sur les bretelles d'accès de Sheikh Zayed Road lors des grands salons du DWTC."
      ],
      airbnbHolidayHomesPolicy: "Autorisé via l'opérateur hôtelier 7 étoiles dédié ; immense attractivité touristique mondiale.",
      guestParkingReality: "Vaste stationnement en sous-sol et podium avec service de voiturier VIP automatisé.",
      soundproofingRating: "STC 58 dB (Triple vitrage acoustique laminé ; zéro intrusion sonore de l'autoroute E11).",
      elevatorPeakWaitReality: "30 à 45 secondes grâce aux ascenseurs double-pont ultra-rapides (10 m/s).",
      hiddenOperatingCosts: "Frais de capacité Empower applicables ; charges (~28 AED/pi²) adaptées aux exigences d'un mégatall."
    },
    it: {
      honestVerdict: "Con i suoi 725 metri, Burj Azizi si colloca come il secondo grattacielo più alto al mondo. Posizionato sul prestigioso asse di Sheikh Zayed Road, l'edificio fonde un hotel 7 stelle ultra-lusso, un centro commerciale verticale e dimore private con la piattaforma d'osservazione e il locale più alti della Terra. Per gli investitori, lo status di icona globale garantisce massima liquidità di rivendita e costante rivalutazione patrimoniale.",
      strengths: [
        "Secondo edificio più alto del pianeta (725 m) con visibilità e prestigio internazionali senza pari.",
        "Ubicazione di prim'ordine su Sheikh Zayed Road adiacente a DIFC e World Trade Centre con metropolitana diretta.",
        "Dotazioni record: terrazza panoramica e ristorante più alti del mondo, mall verticale e piscine a sbalzo."
      ],
      pitfallsAndWeaknesses: [
        "Orizzonte di completamento fissato al 2028, con schema d'investimento off-plan.",
        "Le altezze estreme richiedono l'interscambio di ascensori presso le sky lobby per le unità oltre il 70° piano.",
        "Possibili rallentamenti sulle rampe d'ingresso durante i vertici internazionali al DWTC."
      ],
      airbnbHolidayHomesPolicy: "Consentito tramite gestione alberghiera ufficiale 7 stelle; altissima domanda per le suite panoramiche.",
      guestParkingReality: "Parcheggio dedicato sotterraneo e a podio con servizio di car valet VIP automatizzato.",
      soundproofingRating: "STC 58 dB (Triplo vetro acustico laminato; isolamento totale dalla Sheikh Zayed Road).",
      elevatorPeakWaitReality: "30-45 secondi grazie a navette double-deck ad altissima velocità (10 m/s).",
      hiddenOperatingCosts: "Tariffe di capacità per il teleriscaldamento Empower; spese (~28 AED/sq.ft) commisurate a una megatorre."
    },
    tr: {
      honestVerdict: "725 metre yüksekliğe sahip Burj Azizi, dünyanın en yüksek 2. gökdeleni olarak küresel mimarlık tarihine adını yazdırmaktadır. Şeyh Zayed Yolu üzerinde yükselen kule; 7 yıldızlı ultra lüks otel, dikey alışveriş merkezi, özel konutlar ve yeryüzünün en yüksek seyir terası ile gece kulübünü bir araya getirmektedir. Yatırımcılar için küresel anıt statüsü ve DIFC aksındaki merkezi konum, olağanüstü sermaye likiditesi vadetmektedir.",
      strengths: [
        "Dünyanın en yüksek 2. binası (725m) olmasıyla rakipsiz küresel prestij ve yeniden satış likiditesi.",
        "DIFC ve World Trade Centre'a komşu Şeyh Zayed Yolu üzerinde doğrudan metro bağlantılı konum.",
        "Dünyanın en yüksek seyir terası, 7 yıldızlı dikey AVM ve özel konsol gökyüzü havuzları."
      ],
      pitfallsAndWeaknesses: [
        "2028 teslim hedefi, orta vadeli bir proje bazlı sermaye taahhüdü gerektirir.",
        "Aşırı irtifadaki rüzgar dinamikleri nedeniyle 70. katın üzerindeki konutlarda gökyüzü lobisi aktarması gerekir.",
        "DWTC'deki büyük fuar günlerinde Şeyh Zayed Yolu bağlantı rampalarında yoğunluk yaşanabilir."
      ],
      airbnbHolidayHomesPolicy: "Onaylı 7 yıldızlı işletmeci programıyla serbesttir; rekor manzaralı süitlere küresel turist talebi çok yüksektir.",
      guestParkingReality: "Otomatik VIP vale hizmetine sahip çok katlı yer altı ve podyum otoparkı.",
      soundproofingRating: "STC 58 dB (Üç katmanlı lamine akustik cam; otoyol gürültüsü tamamen engellenir).",
      elevatorPeakWaitReality: "10 m/s hızındaki çift katlı akıllı asansörlerle 30-45 saniye bekleme süresi.",
      hiddenOperatingCosts: "Empower bölge soğutma kapasite bedelleri uygulanır; aidat (~28 AED/sq.ft) megatall bakımını kapsar."
    },
    hi: {
      honestVerdict: "725 मीटर की ऊंचाई पर, बुर्ज अज़ीज़ी बुर्ज खलीफा के बाद दुनिया की दूसरी सबसे ऊंची गगनचुंबी इमारत है। प्रमुख शेख जायद रोड पर स्थित, यह टॉवर 7-सितारा अल्ट्रा-लक्जरी होटल, वर्टिकल शॉपिंग मॉल और पृथ्वी पर सबसे ऊंचे अवलोकन डेक और नाइटक्लब के साथ निजी आवासों को जोड़ता है। निवेशकों के लिए, वैश्विक ट्रॉफी का दर्जा और प्रमुख डीआईएफसी/एसजेडआर गलियारा भारी संप्रभु तरलता और पूंजी प्रशंसा का वादा करता है।",
      strengths: [
        "दुनिया की दूसरी सबसे ऊंची इमारत (725 मीटर), बेजोड़ वैश्विक प्रतिष्ठा और पुनर्विक्रय तरलता प्रदान करती है।",
        "सीधे मेट्रो कनेक्टिविटी के साथ डीआईएफसी और वर्ल्ड ट्रेड सेंटर के निकट प्रमुख शेख जायद रोड स्थान।",
        "अद्वितीय लक्जरी सुविधाएं: दुनिया का सबसे ऊंचा अवलोकन डेक, 7-सितारा वर्टिकल मॉल और निजी स्काई पूल।"
      ],
      pitfallsAndWeaknesses: [
        "2028 में अनुमानित समापन के साथ बहु-वर्षीय निर्माण क्षितिज, ऑफ-प्लान पूंजी प्रतिबद्धता की आवश्यकता।",
        "अत्यधिक ऊंचाई के कारण 70वीं मंजिल से ऊपर के आवासों के लिए स्काई लॉबी लिफ्ट स्थानांतरण की आवश्यकता होती है।",
        "दुबई वर्ल्ड ट्रेड सेंटर में प्रमुख प्रदर्शनियों के दौरान शेख जायद रोड प्रवेश रैंप पर भारी यातायात होता है।"
      ],
      airbnbHolidayHomesPolicy: "अनुमोदित 7-सितारा लक्जरी ऑपरेटर कार्यक्रम के माध्यम से अनुमति; ट्रॉफी आवासों के लिए भारी वैश्विक मांग।",
      guestParkingReality: "स्वचालित वीआईपी वैलेट सेवाओं के साथ समर्पित बहु-स्तरीय भूमिगत और पोडियम पार्किंग।",
      soundproofingRating: "एसटीसी 58 डीबी (ट्रिपल-ग्लेज़्ड ध्वनिक लेमिनेट; शून्य राजमार्ग शोर)।",
      elevatorPeakWaitReality: "अल्ट्रा-हाई-स्पीड डबल-डेक लिफ्ट (10 मीटर/सेकंड) के माध्यम से 30-45 सेकंड।",
      hiddenOperatingCosts: "एम्पावर डिस्ट्रिक्ट कूलिंग क्षमता शुल्क लागू; प्रीमियम सेवा शुल्क (~28 AED/वर्ग फुट) सुपरटॉल रखरखाव को दर्शाता है।"
    },
    ur: {
      honestVerdict: "725 میٹر کی بلندی کے ساتھ برج عزیزی دنیا کی دوسری سب سے اونچی فلک بوس عمارت ہے، جو عالمی تاریخ میں ایک مستقل سنگ میل کی حیثیت رکھتی ہے۔ شیخ زاید روڈ پر واقع یہ ٹاور 7 ستارہ پرتعیش ہوٹل، عمودی شاپنگ مال اور دنیا کے سب سے اونچے آبزرویشن ڈیک اور نائٹ کلب کو یکجا کرتا ہے۔ سرمایہ کاروں کے لیے اس کی عالمی شناخت اور ڈی آئی ایف سی راہداری شاندار ری سیل اور سرمایہ کی قدر میں زبردست اضافے کی ضمانت دیتی ہے۔",
      strengths: [
        "دنیا کی دوسری بلند ترین عمارت (725 میٹر) جو بین الاقوامی سطح پر انتہائی تیز اور آسان ری سیل فراہم کرتی ہے۔",
        "ڈی آئی ایف سی اور ورلڈ ٹریڈ سینٹر کے ساتھ براہ راست میٹرو کنکشن والی بہترین لوکیشن۔",
        "بے مثال مراعات: دنیا کا سب سے اونچا ویونگ ڈیک، 7 ستارہ ورٹیکل مال اور پرائیویٹ اسکائی پولز۔"
      ],
      pitfallsAndWeaknesses: [
        "2028 میں متوقع تکمیل کی طویل مدتی تعمیر، جو آف پلان سرمایہ کاری کا تقاضا کرتی ہے۔",
        "بلند ترین منزلوں (70 سے اوپر) کے لیے اسکائی لابی میں لفٹ بدلنے کی ضرورت ہوتی ہے۔",
        "ورلڈ ٹریڈ سینٹر میں بین الاقوامی نمائشوں کے دنوں میں شیخ زاید روڈ پر ٹریفک کا زیادہ دباؤ۔"
      ],
      airbnbHolidayHomesPolicy: "منظور شدہ 7 ستارہ ہوٹل آپریٹر کے ذریعے مختصر مدتی کرائے کی اجازت؛ عالمی سیاحوں میں ریکارڈ ڈیمانڈ۔",
      guestParkingReality: "پوڈیم اور زیر زمین مخصوص پارکنگ مع خودکار VIP والیٹ سروس۔",
      soundproofingRating: "STC 58 dB (ٹرپل گلیزڈ شیشہ جو شیخ زاید روڈ کے شور کو مکمل طور پر روکتا ہے)۔",
      elevatorPeakWaitReality: "10 میٹر فی سیکنڈ تیز رفتار ڈبل ڈیک لفٹوں کے ذریعے 30 سے 45 سیکنڈ۔",
      hiddenOperatingCosts: "ایم پاور کولنگ کے بنیادی فیس لاگو؛ سروس چارجز (~28 درہم فی مربع فٹ) سپر ٹال کی دیکھ بھال کے مطابق۔"
    }
  },
  "tiger-sky-tower": {
    en: {
      honestVerdict: "At 532 meters, Tiger Sky Tower is not just another supertall—it is a vertical biome and lifestyle destination that breaks multiple Guinness World Records with its 447m rainforest and 431m infinity pool. Located in prime Business Bay overlooking the Canal, the project offers unprecedented investor appeal, particularly for short-term luxury rental yields and international capital appreciation. The entry ticket from 2.2M AED ($599K) is remarkably competitive for a record-breaking supertall. Investors should note the 2029 handover timeline and factor in supertall service fees (~24 AED/sq.ft).",
      strengths: [
        "Iconic 532-meter supertall holding world records for highest rainforest, infinity pool, and sky restaurant.",
        "Highly attractive pricing (from 2.2M AED) and flexible 7-year payment plans directly from Tier-1 developer Tiger Group.",
        "Prime Dubai Canal frontage in Business Bay with panoramic Downtown and Burj Khalifa views."
      ],
      pitfallsAndWeaknesses: [
        "Long-term construction cycle with anticipated handover in Q4 2029.",
        "Business Bay arterial traffic during evening peak hours along Financial Centre Road exits.",
        "High-altitude living requires multi-stage elevator transfers to reach upper residential penthouses."
      ],
      airbnbHolidayHomesPolicy: "Full holiday home permissions with dedicated concierge services; anticipated high premium ADR for world-record amenities.",
      guestParkingReality: "Multi-level podium parking with automated valet parking systems for residents and visitors.",
      soundproofingRating: "STC 56 dB (Advanced acoustic glazing dampening urban Business Bay sound).",
      elevatorPeakWaitReality: "< 30 seconds via high-speed double-deck destination dispatch system.",
      hiddenOperatingCosts: "District cooling capacity charges (Empower); premium service fee of 24 AED/sq.ft to sustain the vertical rainforest biome."
    },
    ru: {
      honestVerdict: "При высоте 532 метра Tiger Sky Tower — это не просто супертолл, а уникальный вертикальный эко-биом, бьющий мировые рекорды Гиннесса благодаря тропическому лесу на высоте 447 м и инфинити-бассейну на 431 м. Расположенный на первой линии Дубайского канала в Business Bay, проект обладает высочайшей инвестиционной привлекательностью для краткосрочной аренды и капитализации. Входной порог от 2,2 млн AED ($599K) крайне конкурентен для здания такого масштаба. Следует учитывать горизонт сдачи в 2029 году и эксплуатационные сборы супертолла (~24 AED/кв. фут).",
      strengths: [
        "Знаковый 532-метровый супертолл с мировыми рекордами высоты тропического сада, бассейна и панорамного ресторана.",
        "Привлекательная цена входа (от 2,2 млн AED) и гибкие планы рассрочки от опытного девелопера Tiger Group.",
        "Престижная локация на набережной Дубайского канала с прямым панорамным видом на Бурдж-Халифа."
      ],
      pitfallsAndWeaknesses: [
        "Длительный цикл строительства со сдачей объекта в 4 квартале 2029 года.",
        "Плотный вечерний трафик на съездах из Business Bay на Financial Centre Road и Al Khail.",
        "Проживание на верхних этажах требует двухступенчатой пересадки через скай-лобби."
      ],
      airbnbHolidayHomesPolicy: "Полное разрешение на посуточную аренду (Holiday Homes); ожидается высокий ADR за счет уникальных мировых рекордов здания.",
      guestParkingReality: "Многоуровневый паркинг в стилобате с автоматизированным сервисом valet-парковки.",
      soundproofingRating: "STC 56 dB (двойной контур шумоизоляции и премиальные стеклопакеты, отсекающие городской шум).",
      elevatorPeakWaitReality: "< 30 секунд благодаря скоростным двухэтажным лифтам с интеллектуальным распределением.",
      hiddenOperatingCosts: "Базовая плата за мощность охлаждения Empower; сервисный сбор 24 AED/кв. фут на обслуживание высотного биома."
    }
  },
  "baccarat-residences": {
    en: {
      honestVerdict: "Baccarat Residences Dubai is one of the most elite branded residential offerings in Downtown Dubai. Rising 237 meters with signature Daniel Libeskind architecture and 1508 London interiors, it targets ultra-high-net-worth trophy collectors prioritizing global brand prestige and direct Burj Khalifa sightlines over rental yield. The entry threshold exceeding 18M AED reflects unprecedented exclusivity with only 49 private residences. Handover in 2026 and service fees around 28 AED/sq.ft are appropriate for white-glove 5-star Baccarat hotel services and private residential amenities.",
      strengths: [
        "Prestigous global heritage: first Baccarat-branded residences in the Middle East with authentic French crystal artistry.",
        "Crystalline signature architecture by world-acclaimed architect Daniel Libeskind (Studio Libeskind).",
        "Ultra-low density with just 49 private residences, ensuring peerless privacy, security, and white-glove concierge services.",
        "Unbeatable Downtown location walking distance to Dubai Mall, Burj Khalifa, and Dubai Opera."
      ],
      pitfallsAndWeaknesses: [
        "Extremely high entry ticket (from 18M AED / $4.9M USD), catering exclusively to UHNW trophy buyers.",
        "Handover timeline slated for 2026, requiring staged milestone capital allocation.",
        "Downtown Boulevard traffic during peak events and New Year's Eve fireworks requires route planning."
      ],
      airbnbHolidayHomesPolicy: "Strictly regulated residential bylaws; rental management available via Baccarat luxury hotel program for certified suites.",
      guestParkingReality: "Dedicated multi-level subterranean bays with 24/7 white-glove VIP valet and private chauffeur lounge.",
      soundproofingRating: "STC 57 dB (Acoustic facade isolation dampening Downtown traffic and boulevard events).",
      elevatorPeakWaitReality: "< 25 seconds via dedicated residential high-speed lifts with private elevator lobbies on select tiers.",
      hiddenOperatingCosts: "Empower district cooling demand charges; 28 AED/sq.ft luxury service charge maintaining five-star Baccarat amenities."
    },
    ru: {
      honestVerdict: "Baccarat Residences Dubai — один из самых эксклюзивных брендовых проектов в Downtown Dubai. 237-метровая кристаллическая башня от Даниэля Либескинда с авторскими интерьерами от 1508 London создана для ультрасостоятельных покупателей, ценящих мировой престиж и прямой вид на Бурдж-Халифу. Порог входа от 18 млн AED ($4,9 млн) подчеркивает абсолютную клубность — в комплексе всего 49 приватных резиденций. Срок сдачи в 2026 году и сервисные сборы около 28 AED/кв. фут полностью оправданы пятизвездочным сервисом отеля Baccarat и закрытым доступом.",
      strengths: [
        "Мировой легендарный бренд: первые на Ближнем Востоке резиденции легендарного 260-летнего хрустального дома Baccarat.",
        "Авторская граненая архитектура от мэтра мировой деконструкции Даниэля Либескинда (Studio Libeskind).",
        "Клубный формат — всего 49 приватных резиденций, гарантирующий максимальную безопасность и индивидуальный сервис.",
        "Престижная локация в сердце Downtown Dubai в нескольких минутах пешком от Dubai Mall и Дубайской оперы."
      ],
      pitfallsAndWeaknesses: [
        "Высокий порог входа (от 18 млн AED / $4,9M), ориентированный исключительно на коллекционеров трофейной недвижимости.",
        "Срок сдачи в 2026 году требует графика поэтапных инвестиционных траншей.",
        "Плотное движение по бульвару Mohammed Bin Rashid в дни праздников и новогоднего фейерверка Бурдж-Халифа."
      ],
      airbnbHolidayHomesPolicy: "Строгий внутренний регламент; возможность сдачи через премиальную программу отельного пула Baccarat Hotel.",
      guestParkingReality: "Многоуровневый подземный паркинг с круглосуточным VIP-валет-сервисом и лаунжем для личных водителей.",
      soundproofingRating: "STC 57 дБ (Премиальная звукоизоляция фасада, полностью отсекающая шум центрального бульвара).",
      elevatorPeakWaitReality: "< 25 секунд благодаря скоростным лифтам с индивидуальным доступом в приватные холлы.",
      hiddenOperatingCosts: "Базовые тарифы Empower за мощность; сервисный сбор 28 AED/кв. фут на обслуживание инфраструктуры Baccarat."
    },
    ar: {
      honestVerdict: "تعد باكارا ريزيدنسز دبي واحدة من أكثر الوجهات السكنية الفندقية نخبوية في قلب داون تاون دبي. بارتفاع يبلغ 237 متراً وتصميم معماري مميز من دانيال ليبسكيند، يستهدف المشروع نخبة المستثمرين العالميين الباحثين عن علامة تجارية عالمية وإطلالات مباشرة لا تُحجب على برج خليفة. يعكس سعر البداية الذي يتجاوز 18 مليون درهم الحصرية القصوى للمشروع الذي يضم 49 شقة سكنية خاصة فقط مع خدمات فندقية راقية بإدارة علامة باكارا العالمية.",
      strengths: [
        "علامة تجارية عالمية مرموقة: أول شقق سكنية تحمل علامة باكارا في الشرق الأوسط بتراث فرنسي يمتد لـ 260 عاماً.",
        "عمارة بلورية مذهلة ومبتكرة من تصميم المعماري العالمي دانيال ليبسكيند.",
        "كثافة منخفضة للغاية مع 49 مسكناً فقط لضمان أقصى درجات الخصوصية والأمان والخدمة الحصرية.",
        "موقع لا يُضاهى في داون تاون دبي على مسافة قصيرة سيراً على الأقدام من دبي مول وبرج خليفة وأوبرا دبي."
      ],
      pitfallsAndWeaknesses: [
        "حاجز دخول مالي مرتفع للغاية (من 18 مليون درهم)، موجه للمشترين المتميزين وأصحاب الثروات الفائقة.",
        "تاريخ التسليم في عام 2026 يتطلب الالتزام بجدول سداد استثماري مرحلي.",
        "ازدحام مروري على بوليفارد محمد بن راشد خلال الفعاليات الكبرى واحتفالات رأس السنة."
      ],
      airbnbHolidayHomesPolicy: "لوائح صارمة ومقننة؛ إدارة التأجير متاحة من خلال البرنامج الفندقي الفاخر التابع لفندق باكارا.",
      guestParkingReality: "مواقف سيارات خاصة تحت الأرض مع خدمة صف سيارات VIP واستراحة خاصة للسائقين على مدار الساعة.",
      soundproofingRating: "STC 57 dB (عزل صوتي فائق للواجهة الزجاجية يعزل ضجيج فعاليات البوليفارد تماماً).",
      elevatorPeakWaitReality: "أقل من 25 ثانية عبر مصاعد سكنية سريعة مخصصة مع مصاعد خاصة لبعض الطوابق.",
      hiddenOperatingCosts: "رسوم سعة تبريد إمباور؛ رسوم صيانة تبلغ 28 درهم/قدم مربع للحفاظ على معايير فندق باكارا 5 نجوم."
    },
    zh: {
      honestVerdict: "迪拜巴卡拉官邸（Baccarat Residences Dubai）是迪拜市中心最具标杆意义的传奇品牌豪宅之一。项目高237米，由大师丹尼尔·里伯斯金担纲水晶切面建筑构想，室内由伦敦1508倾力雕琢，专为追求世界顶级品牌底蕴与哈利法塔正席风光的全球超高净值藏家打造。起售价超1800万迪拉姆（约490万美元），整栋仅限量49席私属府邸，尊享法国巴卡拉奢华酒店的全套白手套服务。2026年竣工预期及约28 AED/平方英尺的物业维护费完全匹配其传世顶级资产定位。",
      strengths: [
        "260年法国皇家水晶传奇：巴卡拉首次在中东打造品牌奢华酒店与传世私邸。",
        "解构主义建筑巨匠丹尼尔·里伯斯金（Studio Libeskind）操刀的标志性水晶切面立面。",
        "极致私密与尊贵：全栋仅49席独家私宅，配备顶级安防与24小时专属私人管家服务。",
        "市中心绝版核心地段，步行可达迪拜购物中心、哈利法塔喷泉湖及迪拜歌剧院。"
      ],
      pitfallsAndWeaknesses: [
        "极高的准入门槛（1800万迪拉姆起），定位专属于全球顶级家族与超高净值投资者。",
        "预计2026年交付，需按工程节点安排中长期期房资金规划。",
        "大型节庆与跨年烟花秀期间，市中心林荫大道车流量密集需提前规划出行。"
      ],
      airbnbHolidayHomesPolicy: "受豪宅业主公约严格监管；部分认证套房可通过巴卡拉奢华酒店官方托管计划进行高品质出租运营。",
      guestParkingReality: "配有多层地下私属停车区，提供24小时全天候白手套代客泊车及专职司机休息室。",
      soundproofingRating: "STC 57 dB（高规格声学夹胶幕墙，彻底阻隔市中心林荫大道与繁华车流声）。",
      elevatorPeakWaitReality: "配备专属高速直达电梯，高区户型享有私家独立电梯厅，平均候梯时间少于25秒。",
      hiddenOperatingCosts: "需缴纳Empower集中供冷备用金；28 AED/平方英尺的物业费涵盖巴卡拉五星级奢华配套的高标准维保。"
    }
  },
  "six-senses-residences-dubai-marina": {
    en: {
      honestVerdict: "Standing at a monumental 517 meters, Six Senses Residences Dubai Marina is poised to be the world's tallest residential tower upon completion in 2028. Developed by Select Group on the former Pentominium site, the project combines supertall architectural prominence with the world-renowned Six Senses longevity and wellness philosophy. With starting prices from 5.8M AED ($1.58M USD), entry valuations are remarkably compelling for a record-breaking supertall in Dubai Marina. Buyers should note the 2028 delivery horizon and factor in supertall service fees (~26 AED/sq.ft) that fund the extensive 6-tier wellness ecosystem.",
      strengths: [
        "World's tallest residential skyscraper at 517 meters, securing instant global trophy status and international liquidity.",
        "Renowned Six Senses brand integration offering 61,250 sq.ft of world-class wellness, longevity, and spa facilities.",
        "Unobstructed panoramic vistas over Palm Jumeirah, Dubai Marina yacht canal, and the open Arabian Gulf.",
        "Tier-1 delivery team: developed by Select Group, designed by Woods Bagot, engineered by WSP, and built by ACC."
      ],
      pitfallsAndWeaknesses: [
        "Extended construction timeline with handover projected for Q4 2028.",
        "Supertall living requires sky lobby elevator transfers to reach upper-tier residences above Level 60.",
        "Marina arterial exit traffic on Al Emreef Street during peak weekend leisure hours."
      ],
      airbnbHolidayHomesPolicy: "Strictly regulated residential bylaws; short-term leases permitted exclusively through certified Six Senses hospitality management.",
      guestParkingReality: "Dedicated multi-level podium and subterranean parking with automated 24/7 VIP valet and EV supercharging bays.",
      soundproofingRating: "STC 58 dB (Triple-glazed acoustic curtain wall completely eliminating urban Marina and high-altitude wind noise).",
      elevatorPeakWaitReality: "< 28 seconds via double-deck high-speed elevators traveling at up to 9 m/s.",
      hiddenOperatingCosts: "Empower district cooling demand charges; 26 AED/sq.ft service fee maintaining the 6-level wellness ecosystem."
    },
    ru: {
      honestVerdict: "При монументальной высоте 517 метров Six Senses Residences Dubai Marina станет самым высоким жилым небоскребом в мире после завершения строительства в 2028 году. Проект от Select Group на легендарной площадке Pentominium объединяет рекордный супертолл с мировой философией долголетия и велнеса Six Senses. Входной порог от 5,8 млн AED ($1,58 млн) делает объект исключительно привлекательным для инвестиций в мировой рекорд в локации Dubai Marina. Инвесторам следует учитывать срок сдачи в 2028 году и сервисный сбор (~26 AED/кв. фут) на содержание 6-уровневого велнес-комплекса.",
      strengths: [
        "Самый высокий жилой небоскреб на планете (517 м), обеспечивающий абсолютный статус мирового трофея и высшую международную ликвидность.",
        "Интеграция глобального люкс-бренда Six Senses: 5700 кв. м спа, криотерапии, долголетия и панорамный бассейн на 109 этаже.",
        "Панорамные вечные виды на остров Palm Jumeirah, гавань Dubai Marina и открытый Персидский залив.",
        "Команда высшей лиги: девелопер Select Group, архитекторы Woods Bagot, инженеры WSP и генподрядчик ACC."
      ],
      pitfallsAndWeaknesses: [
        "Длительный горизонт строительства со сдачей объекта в конце 2028 года.",
        "Особенности сверхвысотного проживания: для этажей выше 60-го требуется пересадка в скоростном скай-лобби.",
        "Плотное движение на выезде с Al Emreef Street в вечерние часы пик выходных дней."
      ],
      airbnbHolidayHomesPolicy: "Строгий внутренний устав кондоминиума; сдача в краткосрочную аренду только через программу премиального гостиничного пула Six Senses.",
      guestParkingReality: "Многоуровневый подиумный и подземный паркинг с автоматизированным VIP-валет-сервисом и станциями быстрой зарядки электромобилей.",
      soundproofingRating: "STC 58 дБ (Трехкамерное ламинированное остекление, полностью гасящее шум ветра на полукилометровой высоте).",
      elevatorPeakWaitReality: "< 28 секунд благодаря двухпалубным экспресс-лифтам со скоростью до 9 м/с.",
      hiddenOperatingCosts: "Базовый тариф мощности охлаждения Empower; сервисный сбор 26 AED/кв. фут на обслуживание 6-уровневой велнес-инфраструктуры."
    },
    ar: {
      honestVerdict: "بارتفاعه الأسطوري البالغ 517 متراً، يستعد برج سيكس سينسز ريزيدنسز دبي مارينا ليكون أطول ناطحة سحاب سكنية في العالم عند اكتماله عام 2028. يجمع المشروع الذي تطوره مجموعة سيلكت على موقع بينتومينيوم الشهير بين هيبة الأبراج الشاهقة وفلسفة سيكس سينسز العالمية للاستشفاء وجودة الحياة. وبأسعار تبدأ من 5.8 مليون درهم، يوفر المشروع فرصة استثمارية استثنائية في دبي مارينا مع تسليم في 2028 ورسوم صيانة تبلغ نحو 26 درهماً/قدم مربع.",
      strengths: [
        "أطول برج سكني في العالم (517 متراً) مما يمنحه مكانة أسطورية وسيولة إعادة بيع فائقة بين أثرياء العالم.",
        "شراكة مع علامة سيكس سينسز الفاخرة لتوفير 61,250 قدماً مربعاً من مرافق السبا وطول العمر ومسبح في الطابق 109.",
        "إطلالات بانورامية مفتوحة لا تُحجب على نخلة جميرا وقناة دبي مارينا والخليج العربي.",
        "تحالف نخبة المطورين والمعماريين: سيلكت جروب، وودز باجوت، دبليو إس بي، والإنشاءات العربية (ACC)."
      ],
      pitfallsAndWeaknesses: [
        "أفق بناء ممتد مع توقع التسليم في الربع الأخير من عام 2028.",
        "الارتفاع الفائق يتطلب التبديل في ردهة السكاي لوبي للوصول إلى الطوابق السكنية العليا فوق الطابق 60.",
        "كثافة مرورية على مخارج شارع العريف في أوقات ذروة العطلات الأسبوعية."
      ],
      airbnbHolidayHomesPolicy: "لوائح سكنية مقننة بدقة؛ يُسمح بالتأجير قصير الأجل حصرياً عبر برنامج إدارة الضيافة المعتمد من سيكس سينسز.",
      guestParkingReality: "مواقف متعددة الطوابق تحت الأرض وفي البوديوم مع خدمة صف سيارات VIP ومحطات شحن فائقة للسيارات الكهربائية.",
      soundproofingRating: "STC 58 dB (واجهة زجاجية ثلاثية الطبقات عازلة تماماً لأصوات الرياح العاتية وضوضاء المارينا).",
      elevatorPeakWaitReality: "أقل من 28 ثانية بفضل مصاعد دبل-ديك فائقة السرعة تصل سرعتها إلى 9 م/ث.",
      hiddenOperatingCosts: "رسوم سعة تبريد إمباور؛ ورسوم صيانة تبلغ 26 درهم/قدم مربع لتشغيل منظومة الرفاهية الممتدة على 6 طوابق."
    },
    zh: {
      honestVerdict: "迪拜游艇港六善水疗官邸（Six Senses Residences Dubai Marina）高达517米，将于2028年竣工并正式加冕全球最高纯住宅摩天大楼。Select Group在昔日传奇Pentominium地块上重新构想这一建筑奇迹，将超级地标高度与享誉全球的六善长寿与身心健康哲学深度融合。起售价580万迪拉姆（约158万美元），对于一座打破世界纪录的超高层豪宅而言极具全球竞争优势。买家需规划2028年交付期，并考量约26 AED/平方英尺的超奢养生物业维保支出。",
      strengths: [
        "517米全球最高纯住宅摩天大楼，奠定不可撼动的传世地标地位与全球超级富豪流动性。",
        "六善全球顶级品牌入驻，倾力构筑61,250平方英尺超大规模健康养生水疗中心及109层高空天际泳池。",
        "坐拥朱美拉棕榈岛全景、迪拜游艇港奢华运河及波斯湾浩瀚日落一线永久开阔视野。",
        "全明星开发阵容：Select Group联手Woods Bagot大师设计、WSP工程顾问及ACC建筑总包。"
      ],
      pitfallsAndWeaknesses: [
        "建设周期较长，官方预计竣工交付时间为2028年第四季度。",
        "超高层居住体验：60层以上的高区住户需通过空中大堂（Sky Lobby）进行电梯转换。",
        "周末及节假日游艇港休闲高峰期，Al Emreef街出入干道车流量较为集中。"
      ],
      airbnbHolidayHomesPolicy: "受豪宅业主委员会公约严格监管；短租仅限通过六善官方奢华托管服务开展合规运营。",
      guestParkingReality: "配备多层地下及裙楼专属车库，全天候提供VIP自动化代客泊车与新能源超级充电车位。",
      soundproofingRating: "STC 58 dB（三玻两腔高规格声学幕墙，完全消除500米高空风噪及游艇港地面噪音）。",
      elevatorPeakWaitReality: "配备运行速度达9米/秒的双层轿厢高速电梯，智能派梯高峰期候梯时间小于28秒。",
      hiddenOperatingCosts: "需缴纳Empower集中供冷备用金；26 AED/平方英尺的物业费用于支持全栋6层六善养生生态系统的顶奢运转。"
    }
  },
  "bulgari-lighthouse": {
    en: {
      honestVerdict: "Bulgari Lighthouse represents the undisputed zenith of ultra-prime branded real estate in the Middle East. Positioned on the ultra-exclusive Jumeira Bay Island ('Billionaires' Island'), the tower offers complete seclusion, private yacht berthing, and unmatched global prestige under the Roman high jewelry brand Bulgari. Designed by ACPV Architects (Antonio Citterio Patricia Viel), each of the 31 penthouses functions as an independent mansion in the sky, validated by the record-breaking 410M AED ($112M USD) Sky Villa sale. While starting prices (>65M AED) and annual service charges (~38 AED/sq.ft) filter out all but the ultra-high-net-worth elite, capital preservation and long-term liquidity on this finite private island are virtually unassailable.",
      strengths: [
        "Ultra-exclusive location on Jumeira Bay Island ('Billionaires' Island') with finite beachfront land and extreme security gatekeeping.",
        "Record-setting brand pedigree: Bulgari hospitality management, ACPV Italian design, and the historic 410M AED penthouse benchmark.",
        "Bespoke private island amenities: 50-meter lap pool, Bulgari Yacht Club marina berths, private cabanas, and dedicated butler service.",
        "Spectacular 360-degree unobstructed panoramas over the Arabian Gulf horizon and the complete Downtown Dubai skyline."
      ],
      pitfallsAndWeaknesses: [
        "Extreme capital barrier to entry with initial tickets starting at 65M AED ($17.7M USD).",
        "Single bridge access to the mainland across Jumeira Bay Bridge during Jumeirah Beach Road peak event traffic.",
        "Handover slated for 2027 requires off-plan staging and luxury fit-out oversight."
      ],
      airbnbHolidayHomesPolicy: "Strictly forbidden by island residential bylaws; short-term holiday letting is completely prohibited to preserve resident privacy and island tranquility.",
      guestParkingReality: "Secure subterranean private garages with dedicated multi-car bays per penthouse, 24/7 white-glove VIP valet, and guest superyacht berth parking.",
      soundproofingRating: "STC 60 dB (Marine acoustic insulated double-glazed curtain wall delivering library-grade quietness).",
      elevatorPeakWaitReality: "< 15 seconds via private high-speed elevators opening directly into private residence foyers.",
      hiddenOperatingCosts: "High service charges (~38 AED/sq.ft) funding private island security, 50m pool, landscape irrigation, and five-star Bulgari concierge service."
    },
    ru: {
      honestVerdict: "Bulgari Lighthouse — непревзойденная вершина ультрароскошной брендовой недвижимости на Ближнем Востоке. Расположенная на закрытом Jumeira Bay Island («Острове миллиардеров»), башня гарантирует абсолютную приватность, яхтенную стоянку и колоссальный мировой статус римского ювелирного дома Bulgari. Спроектированный бюро ACPV Architects (Antonio Citterio Patricia Viel), каждый из 31 пентхауса представляет собой обособленный особняк в небе, что подтверждено историческим рекордом Дубая — продажей пентхауса Sky Villa за 410 млн AED ($112 млн USD). Порог входа от 65 млн AED и сервисный сбор (~38 AED/кв. фут) ориентированы строго на сверхбогатую мировую элиту, обеспечивая исключительную ликвидность на острове с нулевым предложением новой земли.",
      strengths: [
        "Эксклюзивная локация на Jumeira Bay Island («Острове миллиардеров») с закрытым доступом и охраной 24/7.",
        "Исторический бренд-рекорд: сервис отелей Bulgari, итальянский дизайн ACPV и рекордная сделка в истории Дубая на 410 млн AED.",
        "Инфраструктура частного острова: 50-метровый бассейн, яхтенный клуб Bulgari Marina, приватные кабаны и персональные батлеры.",
        "Панорамные 360-градусные виды на открытый Персидский залив и полный скайлайн Downtown Dubai."
      ],
      pitfallsAndWeaknesses: [
        "Колоссальный ценовой ценз для входа: стоимость стартует от 65 млн AED ($17.7 млн USD).",
        "Единственный автомобильный мост связывает остров с материком, где возможны заторы на Jumeirah Beach Road в праздничные дни.",
        "Срок сдачи в 2027 году требует контроля промежуточных этапов строительства и премиальной чистовой отделки."
      ],
      airbnbHolidayHomesPolicy: "Категорически запрещено уставом острова; посуточная туристическая аренда полностью исключена для сохранения статуса и покоя резидентов.",
      guestParkingReality: "Подземные охраняемые гаражи с мульти-парковочными местами для каждой резиденции, круглосуточный VIP-валетом и гостевые яхтенные причалы.",
      soundproofingRating: "STC 60 dB (Премиальные шумоизоляционные морские стеклопакеты, гарантирующие абсолютную тишину).",
      elevatorPeakWaitReality: "< 15 секунд благодаря выделенным скоростным лифтам с прямым доступом в персональный холл пентхауса.",
      hiddenOperatingCosts: "Сервисный сбор около 38 AED/кв. фут покрывает круглосуточную охрану острова, 50-метровый бассейн и консьерж-сервис отеля Bulgari."
    },
    ar: {
      honestVerdict: "يمثل بولغري لايتهاوس (Bulgari Lighthouse) قمة العقارات السكنية الفاخرة ذات العلامات التجارية العالمية في الشرق الأوسط. يتميز البرج بموقعه الاستثنائي في جزيرة جميرا باي الحصرية ('جزيرة المليارديرات')، موفراً أقصى درجات الخصوصية ومراسي اليخوت الخاصة مع الهيبة التاريخية لدار بولغري الإيطالية العريقة. تم تصميم البرج بواسطة المعماري العالمي أنطونيو سيتيريو، حيث تمثل كل شقة من الشقق الـ 31 قصراً معلقاً في السماء، وتأكد ذلك ببيعه أغلى بنتهاوس في تاريخ دبي بمبلغ قياسي بلغ 410 ملايين درهم (112 مليون دولار). على الرغم من أن أسعار البدء تتجاوز 65 مليون درهم ورسوم الصيانة (~38 درهم/قدم²)، فإن الحفاظ على رأس المال والسيولة العالمية على هذه الجزيرة المحدودة أمر مضمون للمستثمرين النخبة.",
      strengths: [
        "موقع فائق الخصوصية في جزيرة جميرا باي ('جزيرة المليارديرات') مع أمن وحراسة مشددة على مدار الساعة.",
        "سجل تاريخي عالمي لعلامة بولغري وتصميم أنطونيو سيتيريو، مع تسجيل الرقم القياسي لأغلى بنتهاوس في دبي (410 مليون درهم).",
        "مرافق حصرية تشمل مسبحاً بطول 50 متراً، ونادي بولغري لليخوت، وخدمة الخادم الشخصي (البتلر) والكونسيرج.",
        "إطلالات بانورامية مفتوحة 360 درجة تجمع بين مياه الخليج العربي وأفق داون تاون دبي وبرج خليفة."
      ],
      pitfallsAndWeaknesses: [
        "حاجز مالي استثنائي لدخول المشروع مع بدء الأسعار من 65 مليون درهم (17.7 مليون دولار).",
        "مدخل وحيد عبر جسر جميرا باي يربط الجزيرة بالبر الرئيسي مع حركة مرورية متوقعة في شارع شاطئ جميرا أوقات الذروة.",
        "موعد التسليم المتوقع في 2027 يتطلب متابعة دقيقة لمراحل الإنشاءات والتشطيبات الفاخرة."
      ],
      airbnbHolidayHomesPolicy: "محظور تماماً بموجب اللائحة الداخلية للجزيرة؛ يُمنع التأجير السياحي قصير الأجل للحفاظ على راحة الملاك والسكينة.",
      guestParkingReality: "مواقف سيارات خاصة تحت الأرض مخصصة لكل بنتهاوس، وخدمة ركن السيارات VIP البيضاء، ومراسي لليخوت الفاخرة.",
      soundproofingRating: "STC 60 dB (واجهات زجاجية بحرية عازلة للصوت تضمن هدوءاً مطلقاً بمستوى المكتبات الخاصة).",
      elevatorPeakWaitReality: "أقل من 15 ثانية عبر مصاعد خاصة فائقة السرعة تفتح مباشرة داخل بهو كل بنتهاوس.",
      hiddenOperatingCosts: "رسوم صيانة تبلغ حوالي 38 درهم/قدم² لتغطية الأمن المشدد على الجزيرة وصيانة المسبح الأولمبي وخدمات ضيافة فنادق بولغري."
    },
    zh: {
      honestVerdict: "宝格丽灯塔（Bulgari Lighthouse）是中东顶级高定奢华品牌住宅的巅峰之作。坐落于迪拜极致私密的朱美拉湾岛（Jumeira Bay Island，俗称'亿万富翁之岛'），该塔楼依托罗马殿堂级珠宝腕表品牌宝格丽的百年奢华底蕴，提供纯粹的私密隐逸生活与私人游艇码头。由米兰著名建筑大师安东尼奥·奇特里奥（Antonio Citterio Patricia Viel）操刀设计，全楼仅限量规划31套超豪华顶层复式平层与天空别墅。顶层Sky Villa曾以4.1亿迪拉姆（约1.12亿美元）的成交天价打破迪拜全历史最昂贵顶层公寓成交纪录。6500万迪拉姆起的极高准入门槛与每年约38迪拉姆/平方英尺的物业维护费，筑牢了全球顶尖家族资产传承的绝对护城河。",
      strengths: [
        "尊踞朱美拉湾岛（亿万富豪之岛）黄金绝版地段，全封闭海岛极致安保与顶级私密性。",
        "宝格丽与ACPV建筑大师联袂背书，曾以4.1亿迪拉姆创下迪拜住宅历史最高单套成交纪录。",
        "尊享海岛高定专属配套：50米无边际奥林匹克泳池、宝格丽游艇俱乐部专属泊位与24小时意式白手套管家服务。",
        "独享阿拉伯湾浩瀚海平线与哈利法塔天际线360度永无遮挡的双重震撼全景。"
      ],
      pitfallsAndWeaknesses: [
        "极高的资本进入门槛，起步总价不低于6500万迪拉姆（约1770万美元）。",
        "出入主陆仅依托一条专属跨海桥梁，周末及节假日朱美拉海滩路周边交通偶尔较为繁忙。",
        "工程计划于2027年完工交付，期房阶段需关注工程交付节点与高标准精装落地。"
      ],
      airbnbHolidayHomesPolicy: "岛屿业主公约严格明令禁止；杜绝任何形式的短租民宿，确保海岛纯粹顶豪的尊贵安宁。",
      guestParkingReality: "配备多层封闭式私家地下车库（每套公寓享有多车位配置）、24小时VIP代客泊车与访客游艇泊位。",
      soundproofingRating: "STC 60 dB（海洋级特制双层夹胶隔音幕墙，完全隔绝海风波涛与外界声响）。",
      elevatorPeakWaitReality: "候梯时间少于15秒，配备直达入户的私人专属超高速电梯。",
      hiddenOperatingCosts: "约38 AED/平方英尺的物业管理费用于保障全天候海岛特勤安保、50米泳池、地中海园林养护及宝格丽酒店级私享服务。"
    }
  },
  "como-residences": {
    en: {
      honestVerdict: "Como Residences is Nakheel's definitive ultra-prime triumph on Palm Jumeirah. Rising 300 meters with an organic water droplet form by Shaun Killa, it stands as the tallest residential tower on the entire island. With only 76 homes across 71 storeys and a world-record 500M AED ($136M USD) penthouse sale, the project rivals the most elite branded residences on Earth. The combination of private elevators, cantilevered pools on private terraces, and an open-air 360-degree infinity pool at Level 71 creates unparalleled owner-occupier prestige. Prospective buyers should consider the substantial capital commitment (entry >21M AED), delivery horizon in Q3 2027, and peak weekend traffic at the base of the Palm Jumeirah trunk.",
      strengths: [
        "Tallest residential skyscraper on Palm Jumeirah at 300 meters, securing unassailable skyline dominance.",
        "Visionary water droplet architecture by Shaun Killa (architect of the Museum of the Future).",
        "World-record pedigree: site of Dubai's all-time record 500M AED ($136M) Sky Penthouse transaction.",
        "Ultra-low density with just 76 residences, private elevators, and private cantilevered pools on expansive wrap-around terraces."
      ],
      pitfallsAndWeaknesses: [
        "High capital barrier with entry valuations starting from 21M AED ($5.72M USD).",
        "Handover slated for Q3 2027 requiring off-plan milestone monitoring.",
        "Trunk entry congestion during weekend evenings and holiday tourist peak hours."
      ],
      airbnbHolidayHomesPolicy: "Strictly controlled; short-term holiday rentals prohibited under residential bylaws to protect resident privacy, with exclusive long-term leases and managed luxury tenancies only.",
      guestParkingReality: "Multi-level subterranean private bays with dedicated multi-vehicle allocations per residence, 24/7 VIP valet, and private chauffeur lounge.",
      soundproofingRating: "STC 58 dB (Marine-grade acoustic curtain wall eliminating marine wind and Palm traffic noise).",
      elevatorPeakWaitReality: "< 20 seconds via dedicated private elevators opening directly into private residential foyers.",
      hiddenOperatingCosts: "Empower district cooling charges; 32 AED/sq.ft luxury service charge maintaining private cantilevered pools, 71st-floor sky pool, and private sandy beach."
    },
    ru: {
      honestVerdict: "Como Residences — триумфальный флагман ультрароскоши от Nakheel на острове Palm Jumeirah. 300-метровый супертолл органической формы капли воды от Шона Киллы (Killa Design) является самым высоким жилым зданием на всем острове. Всего 76 резиденций на 71 этаже и рекордная для всего Дубая продажа пентхауса за 500 млн AED ($136 млн USD) ставят проект в один ряд с лучшими частными резиденциями планеты. Приватные лифты, консольные бассейны на террасах и парящий инфинити-бассейн с 360-градусным обзором на 71 этаже создают статус высшей пробы. Инвесторам важно учитывать высокий порог входа (от 21 млн AED), сдачу в 3 кв. 2027 года и плотный трафик на въезде на ствол Пальмы в выходные дни.",
      strengths: [
        "Самый высокий жилой небоскреб на Palm Jumeirah (300 метров), абсолютная доминанта скайлайна Пальмы.",
        "Скульптурная биофильная архитектура «капли воды» от Шона Киллы (автора Музея Будущего).",
        "Мировой рекорд стоимости: рекордная сделка в истории Дубая на 500 млн AED ($136 млн) за пентхаус Sky Penthouse.",
        "Клубная низкая плотность: всего 76 квартир, персональные лифты и консольные инфинити-бассейны на балконах."
      ],
      pitfallsAndWeaknesses: [
        "Высокий инвестиционный порог: стартовая стоимость от 21 млн AED ($5.72 млн USD).",
        "Сдача объекта запланирована на Q3 2027 года (off-plan контроль платежей и стройки).",
        "Периодические пробки на стволе Пальмы Джумейра в пятничные вечера и праздники."
      ],
      airbnbHolidayHomesPolicy: "Строго регламентировано уставом резиденции; краткосрочная посуточная аренда запрещена ради приватности владельцев.",
      guestParkingReality: "Подземный охраняемый паркинг с мульти-парковочными местами для каждого владельца, 24/7 VIP-валет и лаундж для личных водителей.",
      soundproofingRating: "STC 58 dB (Морской энергоэффективный акустический стеклопакет, полностью отсекающий шум волн и транспорта).",
      elevatorPeakWaitReality: "< 20 секунд благодаря скоростным лифтам с прямым доступом в персональный холл резиденции.",
      hiddenOperatingCosts: "Оплата охлаждения Empower; сервисный сбор 32 AED/кв. фут на обслуживание частных бассейнов, 71-го этажа и пляжной полосы."
    },
    ar: {
      honestVerdict: "يمثل كومو ريزيدنسز (Como Residences) قمة الفخامة الاستثنائية التي طورتها شركة نخيل في نخلة جميرا. يرتفع هذا الصرح المعماري الفريد 300 متر بتصميم عضوي على شكل قطرة ماء صممه المعماري شون كيلا (مبتكر متحف المستقبل)، ليصبح أطول برج سكني على كامل نخلة جميرا. يضم 76 مسكناً فقط موزعة على 71 طابقاً، وحقق بيع بنتهاوس تاريخي بقيمة 500 مليون درهم (136 مليون دولار) كأغلى صفقة بنتهاوس في تاريخ دبي. تشمل المزايا مصاعد خاصة، وأحواض سباحة خاصة على التراسات الكابولية، ومسبحاً لا متناهياً بإطلالة 360 درجة في الطابق 71.",
      strengths: [
        "أطول ناطحة سحاب سكنية في نخلة جميرا بارتفاع 300 متر، مع هيمنة معمارية مطلقة على الأفق.",
        "تصميم استثنائي مستوحى من قطرات الماء وأمواج البحر بتوقيع المعماري شون كيلا (Killa Design).",
        "سجل تاريخي عالمي لصفقة بيع بنتهاوس الأغلى في دبي بقيمة 500 مليون درهم (136 مليون دولار).",
        "كثافة سكنية شديدة الانخفاض تقتصر على 76 مسكناً فقط مع مصاعد خاصة ومسابح معلقة على الشرفات."
      ],
      pitfallsAndWeaknesses: [
        "حاجز مالي مرتفع للغاية لدخول المشروع بأسعار تبدأ من 21 مليون درهم (5.72 مليون دولار).",
        "موعد التسليم المقرر في الربع الثالث من 2027 يتطلب متابعة مراحل الإنشاء للمشاريع قيد الإنجاز.",
        "ازدحام مروري عند مدخل جذع نخلة جميرا خلال عطلات نهاية الأسبوع والمواسم السياحية."
      ],
      airbnbHolidayHomesPolicy: "ممنوع تماماً بموجب لائحة المبنى؛ يُحظر التأجير السياحي قصير الأجل لحماية خصوصية الملاك والهدوء.",
      guestParkingReality: "مواقف سيارات خاصة تحت الأرض متعددة الحصص لكل شقة، وخدمة ركن السيارات VIP البيضاء، وصالة انتظار للسائقين.",
      soundproofingRating: "STC 58 dB (واجهات زجاجية بحرية عازلة للصوت تمنح هدوءاً فائقاً بمستوى المنتجعات الخاصة).",
      elevatorPeakWaitReality: "أقل من 20 ثانية عبر مصاعد خاصة تفتح مباشرة داخل البهو الخاص بكل شقة.",
      hiddenOperatingCosts: "رسوم تبريد إمباور؛ ورسوم صيانة تبلغ 32 درهماً/قدم² لتغطية صيانة المسابح المعلقة ومسبح الطابق 71 والشاطئ الخاص."
    },
    zh: {
      honestVerdict: "科莫官邸（Como Residences）是开发商Nakheel在朱美拉棕榈岛打造的终极传世地标。这座高300米的摩天大楼由未来博物馆的主创建筑师Shaun Killa担纲设计，以水滴和海洋波浪的有机流体为形态，是整座棕榈岛上最高的纯住宅大楼。全栋71层仅规划76席限量奢华大宅，其顶层复式空中别墅更以5亿迪拉姆（约1.36亿美元）创下迪拜住宅单套成交的全新历史最高纪录。户户配备私家直达电梯、空中悬挑私属泳池与环幕露台，71层顶峰更拥有360度全景无边际天际泳池。准买家需注意2100万迪拉姆起的极高门槛、2027年第三季度的期房交付期，以及棕榈岛主干道周末出行的高峰车流。",
      strengths: [
        "朱美拉棕榈岛第一高度纯住宅（300米），拥有不可替代的海岛视觉制空权。",
        "未来博物馆主创建筑大师Shaun Killa打造的仿生水滴流线型传世雕塑立面。",
        "曾以5亿迪拉姆成交顶层豪宅，刷新迪拜房地产历史最高成交天花板。",
        "全栋仅限量76户极致纯粹低密，专享私家入户电梯与悬挑私属无边泳池。"
      ],
      pitfallsAndWeaknesses: [
        "门槛极高，起步总价从2100万迪拉姆（约572万美元）起。",
        "预计交付时间为2027年第三季度，期房阶段需关注工程节点。",
        "周末及节假日棕榈岛主干道（Trunk）出入口交通流量较为集中。"
      ],
      airbnbHolidayHomesPolicy: "业主公约严格禁止短租民宿经营，仅支持高端自住与符合资质的长期租赁，保障私密性。",
      guestParkingReality: "配备多层封闭式私家地下车库（每户多车位配比）、全天候VIP代客泊车及专属司机休息厅。",
      soundproofingRating: "STC 58 dB（海洋级特制双层夹胶隔音幕墙，完全隔绝海潮波浪与城市交通杂音）。",
      elevatorPeakWaitReality: "候梯时间少于20秒，尊享直达入户的私人高速专属电梯。",
      hiddenOperatingCosts: "Empower集中供冷账单；约32 AED/平方英尺的物业维护费用于支撑空中悬挑泳池群、71层天际泳池及私属沙滩。"
    }
  },
  "armani-beach-residences": {
    en: {
      honestVerdict: "Armani Beach Residences stands apart from Dubai's glass supertowers as a genuine collectible work of architectural art. Pairing Pritzker laureate Tadao Ando's serene, meditative fair-face concrete geometry with Giorgio Armani's restrained couture interiors gives the project true global pedigree. With only 57 residences on the quieter East Crescent of Palm Jumeirah, privacy and architectural permanence are exceptional. Investors should weigh the bespoke collector pricing (starting from ~21.5M AED), the Q4 2027 delivery timeline, and the higher coastal facade maintenance needed to keep exposed architectural concrete and beachfront terraces pristine in humid Gulf air.",
      strengths: [
        "Irreplaceable architectural pedigree: Tadao Ando's signature fair-face concrete minimalism combined with Armani/Casa bespoke interiors.",
        "Boutique 57-residence low-density format directly on the East Crescent beachfront with private beach access.",
        "Deep structural overhangs provide genuine passive solar shading alongside calm reflecting water courts and seafront infinity pool.",
        "High collector scarcity among international architecture patrons, limiting supply-side competition."
      ],
      pitfallsAndWeaknesses: [
        "High entry ticket (~21.5M AED+) and elevated ~35 AED/sq.ft service charges for boutique coastal hospitality.",
        "Completion scheduled for Q4 2027; requires monitoring fair-face concrete formwork execution quality.",
        "East Crescent location entails a 15–20 minute drive via the Palm tunnel and Trunk to reach mainland Sheikh Zayed Road."
      ],
      airbnbHolidayHomesPolicy: "Strictly private residential enclave; short-term holiday lets are prohibited by community bylaws to maintain resort-grade calm and owner privacy.",
      guestParkingReality: "Two dedicated subterranean basement levels with climate-controlled supercar bays, EV chargers, private valet drop-off, and discreet porte-cochère.",
      soundproofingRating: "STC 57 dB (Thick monolithic cast concrete partitions inherently outperform standard drywall high-rises).",
      elevatorPeakWaitReality: "< 18 seconds; private express elevators open straight into private residential entry foyers.",
      hiddenOperatingCosts: "Empower district cooling consumption charges plus ~35 AED/sq.ft luxury service fees covering beachfront upkeep, cigar lounge, private cinema, spa, and Armani hospitality concierge."
    },
    ru: {
      honestVerdict: "Armani Beach Residences резко выделяется среди стеклянных небоскрёбов Дубая как настоящее коллекционное произведение архитектурного искусства. Сочетание медитативного архитектурного бетона лауреата Притцкеровской премии Тадао Андо и сдержанных интерьеров Джорджио Армани (Armani/Casa) даёт проекту редкий мировой статус. Всего 57 резиденций на спокойном Восточном полумесяце Пальмы Джумейра гарантируют высочайшую приватность и выход на собственный пляж. Инвесторам стоит учитывать коллекционный чек входа (от 21,5 млн AED), срок сдачи в 4 кв. 2027 года и повышенные требования к уходу за открытым фасадным бетоном в морском климате.",
      strengths: [
        "Неповторимый архитектурный статус: дебют Тадао Андо на побережье Дубая в союзе с интерьерами от Armani/Casa.",
        "Бутиковый малоквартирный формат — всего 57 резиденций прямо на первой линии пляжа Восточного полумесяца.",
        "Глубокие консольные свесы из монолитного бетона обеспечивают естественное затенение, отражающие водные дворики и панорамный инфинити-бассейн.",
        "Высокая коллекционная редкость среди мировых ценителей современной архитектуры ограничивает ценовую конкуренцию."
      ],
      pitfallsAndWeaknesses: [
        "Высокий порог входа (от 21,5 млн AED) и сервисный сбор около 35 AED/кв. фут за обслуживание частного пляжа и сервиса Armani.",
        "Сдача запланирована на 4 квартал 2027 года, что требует контроля качества чистовой бетонной опалубки в процессе стройки.",
        "Расположение на внешнем полумесяце означает 15–20 минут пути через подводный туннель и ствол Пальмы до Sheikh Zayed Road."
      ],
      airbnbHolidayHomesPolicy: "Закрытая частная резиденция: краткосрочная посуточная сдача запрещена уставом сообщества ради тишины и приватности владельцев.",
      guestParkingReality: "Два подземных уровня с климат-контролируемыми паркингами для суперкаров, зарядками EV, круглосуточным VIP-валет-сервисом и приватным подъездом.",
      soundproofingRating: "STC 57 дБ (Массивные монолитные бетонные перегородки превосходят стандартные гипсокартонные системы высоток).",
      elevatorPeakWaitReality: "Менее 18 секунд: приватные лифты открываются напрямую в личные лифтовые холлы резиденций.",
      hiddenOperatingCosts: "Счета Empower за центральное охлаждение и ~35 AED/кв. фут на поддержание частного пляжа, сигарного лаунжа, кинотеатра, спа и консьерж-сервиса Armani."
    },
    ar: {
      honestVerdict: "يتميز Armani Beach Residences عن ناطحات السحاب الزجاجية في دبي بكونه تحفة معمارية فنية مقتناة. يجمع المشروع بين هندسة الخرسانة المكشوفة الهادئة للمعماري العالمي تاداو أندو والتصاميم الداخلية الراقية من أرماني كاسا. مع 57 مسكناً فقط على الهلال الشرقي الهادئ لنخلة جميرا، يوفر المشروع خصوصية مطلقة وشاطئاً خاصاً، مع مراعاة سعر الدخول (من 21.5 مليون درهم)، وموعد التسليم في الربع الرابع 2027، ومتطلبات الصيانة البحرية للخرسانة المعمارية.",
      strengths: [
        "قيمة معمارية استثنائية: أول عمل ساحلي لتاداو أندو في الشرق الأوسط بالتعاون مع أرماني كاسا.",
        "مجمع بوتيكي منخفض الكثافة يضم 57 مسكناً فقط على الشاطئ المباشر للهلال الشرقي.",
        "بروزات خرسانية عميقة توفر تظليلاً طبيعياً مع أحواض مائية عاكسة ومسبح إنفينيتي معلق.",
        "ندرة عالية تجذب جامعي التحف المعمارية العالميين."
      ],
      pitfallsAndWeaknesses: [
        "تكلفة دخول مرتفعة (تبدأ من ~21.5 مليون درهم) ورسوم خدمات نحو 35 درهماً/قدم مربع.",
        "التسليم في الربع الرابع من عام 2027 يتطلب متابعة جودة تنفيذ الخرسانة المعمارية.",
        "الموقع على الهلال الخارجي يستغرق 15–20 دقيقة للوصول إلى شارع الشيخ زايد."
      ],
      airbnbHolidayHomesPolicy: "مجمع سكني خاص بالكامل؛ يُحظر التأجير السياحي قصير الأجل للحفاظ على هدوء وخصوصية الملاك.",
      guestParkingReality: "طابقان تحت الأرض بمواقف مكيفة للسيارات الخارقة، وشواحن كهربائية، وخدمة صف سيارات VIP.",
      soundproofingRating: "STC 57 ديسيبل (جدران خرسانية متجانسة توفر عزلاً صوتياً فائقاً).",
      elevatorPeakWaitReality: "أقل من 18 ثانية عبر مصاعد سريعة خاصة تفتح مباشرة داخل المساكن.",
      hiddenOperatingCosts: "فواتير التبريد من إمباور بالإضافة إلى ~35 درهماً/قدم مربع لصيانة الشاطئ الخاص، والسبا، وخدمات الضيافة من أرماني."
    },
    zh: {
      honestVerdict: "位于朱美拉棕榈岛东新月的阿玛尼海滨公馆 (Armani Beach Residences) 宛如一件可供收藏的当代建筑艺术品，与迪拜常规玻璃摩天楼截然不同。普利兹克奖得主安藤忠雄标志性的清水混凝土几何美学与乔治·阿玛尼 (Armani/Casa) 内饰相得益彰，全盘仅57套私邸。投资者需考量2150万迪拉姆起的收藏级门槛、2027年第四季度交付节点及滨海清水混凝土的防盐雾养护成本。",
      strengths: [
        "稀缺大师双璧：安藤忠雄中东海滨住宅首秀携手阿玛尼/卡萨 (Armani/Casa) 高定内饰。",
        "仅57户低密奢华海滨组团，坐落于更静谧的棕榈岛东新月，私享洁白沙滩。",
        "大尺度悬挑混凝土遮阳屋檐与镜面水庭院营造天然被动式降温与禅意光影。",
        "极具全球建筑收藏价值，几乎不受同质化供应竞争影响。"
      ],
      pitfallsAndWeaknesses: [
        "起步总价约2150万迪拉姆起，精品海滨酒店式物业费约35 AED/平方英尺。",
        "预计2027年Q4交付，期房阶段需关注高难度清水混凝土支模施工精度。",
        "位于东新月外环，经海底隧道和棕榈树干通往谢赫扎耶德路需15至20分钟。"
      ],
      airbnbHolidayHomesPolicy: "严格私密社区；业主规约明令禁止短租民宿运营，保障度假级静谧与私密性。",
      guestParkingReality: "两层恒温地下车库配备超跑专属车位、电动车充电桩及24小时VIP代客泊车。",
      soundproofingRating: "STC 57 dB（现浇厚重混凝土墙体天然具备优于常规高层轻质隔墙的隔音表现）。",
      elevatorPeakWaitReality: "候梯时间少于18秒；私家高速电梯直接入户。",
      hiddenOperatingCosts: "Empower集中供冷费用及约35 AED/平方英尺的奢华物业费（涵盖私属沙滩、雪茄吧、私人影院、水疗中心及阿玛尼礼宾服务）。"
    }
  },
  "the-alba-by-omniyat": {
    en: {
      honestVerdict: "The Alba by Omniyat is one of the most architecturally ambitious resort-residential destinations launched on Palm Jumeirah. Combining Zaha Hadid Architects' unmistakable parametric fluidity with Dorchester Collection hospitality and Omniyat's relentless build quality creates an unmistakable trophy asset. Having both furnished resort residences and private residences gives investors flexibility depending on whether they seek managed luxury rental income or ultra-private residency. Key trade-offs include a longer delivery horizon (late 2028), premium ~36 AED/sq.ft Dorchester Collection service charges, and higher gross-to-terrace proportions driven by sweeping outdoor decks.",
      strengths: [
        "Iconic architectural pairing of Zaha Hadid Architects, Omniyat, and Dorchester Collection management on the East Crescent.",
        "Dual-appeal mixed-use format offering both furnished hotel suites and private luxury residences with bespoke Gilles & Boissier interiors.",
        "Expansive biophilic outdoor living with Vladimir Djurovic waterfall gardens and private plunge pools on wide cantilevered terraces.",
        "Direct private white-sand beachfront and unobstructed vistas across the Arabian Gulf toward Burj Al Arab and Dubai Marina."
      ],
      pitfallsAndWeaknesses: [
        "Handover scheduled for late 2028 (Q3–Q4 2028), requiring a 3+ year capital lock-up horizon.",
        "Curvilinear ZHA floorplates and deep terraces mean total saleable area relies heavily on outdoor deck valuations.",
        "High ~36 AED/sq.ft operating fees covering five-star Dorchester Collection resort amenities and extensive botanical greenery."
      ],
      airbnbHolidayHomesPolicy: "Third-party Airbnb/holiday homes are prohibited; short-term hospitality stays are permitted solely within designated furnished resort residences via official Dorchester Collection management.",
      guestParkingReality: "Subterranean climate-controlled luxury garage with VIP valet concierge, dedicated owner bays, EV superchargers, and separated hotel/resident porte-cochère drop-offs.",
      soundproofingRating: "STC 56 dB (Acoustic curved Low-E glazing shielding suites from resort pool decks and coastal surf).",
      elevatorPeakWaitReality: "< 20 seconds via dedicated private residential lifts completely isolated from hotel guest circulation.",
      hiddenOperatingCosts: "Empower district cooling consumption charges plus ~36 AED/sq.ft Dorchester Collection service charge maintaining private beach cabanas, vitality pools, longevity clinic/spa, and lush Vladimir Djurovic gardens."
    },
    ru: {
      honestVerdict: "The Alba by Omniyat — один из самых амбициозных курортно-жилых комплексов на острове Palm Jumeirah. Тандем параметрической архитектуры Zaha Hadid Architects, девелопера Omniyat и гостиничного оператора Dorchester Collection формирует трофейный актив мирового уровня. Наличие как меблированных курортных резиденций, так и приватных апартаментов даёт инвесторам выбор между управляемой доходностью и закрытым проживанием. Инвестору следует учитывать горизонт сдачи (конец 2028 года), высокий сервисный сбор (~36 AED/кв. фут) и значительную долю открытых террас в общей площади лотов.",
      strengths: [
        "Звёздный союз Zaha Hadid Architects, Omniyat и Dorchester Collection на первой линии Восточного полумесяца.",
        "Гибкий курортно-жилой формат: меблированные сьюты и приватные резиденции с интерьерами от парижской студии Gilles & Boissier.",
        "Богатая биофильная среда: каскадные сады Владимира Джуровича и приватные мини-бассейны на широких консольных террасах.",
        "Собственный белый пляж и открытые панорамы залива в сторону Бурдж-Аль-Араб и Дубай Марины."
      ],
      pitfallsAndWeaknesses: [
        "Срок сдачи — конец 2028 года (Q3–Q4 2028), что предполагает длительный цикл заморозки капитала.",
        "Криволинейная геометрия ZHA и огромные террасы увеличивают долю внешней площади в общей цене квадратного фута.",
        "Высокие эксплуатационные сборы (~36 AED/кв. фут) на содержание спа-клиники, каскадных садов и сервиса Dorchester Collection."
      ],
      airbnbHolidayHomesPolicy: "Сторонняя посуточная аренда (Airbnb) запрещена; краткосрочная сдача возможна исключительно для курортных апартаментов через официальную программу управления Dorchester Collection.",
      guestParkingReality: "Подземный климат-контролируемый паркинг с VIP-валет-сервисом, зарядками EV и разделёнными подъездными зонами для гостей отеля и резидентов.",
      soundproofingRating: "STC 56 дБ (Моллированные двойные акустические стеклопакеты Low-E изолируют шум морского прибоя и бассейнов).",
      elevatorPeakWaitReality: "Менее 20 секунд: приватные лифтовые шахты резидентов полностью отделены от отельного трафика.",
      hiddenOperatingCosts: "Счета Empower за охлаждение + ~36 AED/кв. фут на обслуживание пляжных кабан, велнес-спа, бассейнов и ландшафта Владимира Джуровича."
    },
    ar: {
      honestVerdict: "يعد مشروع The Alba by Omniyat من أكثر المنتجعات السكنية طموحاً على الهلال الشرقي لنخلة جميرا. يجمع المشروع بين العمارة الانسيابية لمكتب زها حديد، وجودة أمنيات، وإدارة مجموعة دورتشستر كوليكشن الفندقية. يتيح التنوع بين المساكن الفندقية المفروشة والشقق الخاصة مرونة استثمارية عالية، مع مراعاة موعد التسليم في أواخر 2028 ورسوم الخدمة التي تقارب 36 درهماً للقدم المربع.",
      strengths: [
        "شراكة معمارية وتشغيلية فريدة تجمع زها حديد وأمنيات ودورتشستر كوليكشن على شاطئ الهلال الشرقي.",
        "تصاميم داخلية فاخرة من جيل وبواسييه تضم نحو 137 وحدة سكنية وفندقية.",
        "حدائق معلقة من تصميم فلاديمير دجوروفيتش مع مسابح خاصة على التراسات الواسعة.",
        "شاطئ رملي خاص وإطلالات مباشرة على برج العرب وأفق دبي مارينا."
      ],
      pitfallsAndWeaknesses: [
        "موعد التسليم المتوقع في أواخر عام 2028 يتطلب أفقاً استثمارياً طويل الأجل.",
        "الأشكال المنحنية والتراسات الكبيرة ترفع نسبة المساحات الخارجية في التكلفة الإجمالية.",
        "رسوم خدمات مرتفعة (~36 درهماً/قدم مربع) لتشغيل المرافق الصحية والفندقية الخمس نجوم."
      ],
      airbnbHolidayHomesPolicy: "يُمنع التأجير السياحي الفردي عبر Airbnb؛ وتُدار الإقامات القصيرة حصرياً عبر برنامج دورتشستر كوليكشن للشقق الفندقية.",
      guestParkingReality: "مواقف سفلية مكيفة مع خدمة صف السيارات VIP ومداخل منفصلة تماماً لنزلاء الفندق والملاك.",
      soundproofingRating: "STC 56 ديسيبل (زجاج منحنٍ مزدوج عازل للصوت والحرارة).",
      elevatorPeakWaitReality: "أقل من 20 ثانية عبر مصاعد مخصصة للملاك معزولة كلياً عن حركة الفندق.",
      hiddenOperatingCosts: "فواتير التبريد من إمباور إضافة إلى ~36 درهماً/قدم مربع لصيانة الشاطئ الخاص والحدائق ومرافق العافية."
    },
    zh: {
      honestVerdict: "由 Omniyat 开发、扎哈·哈迪德建筑事务所 (ZHA) 操刀设计的 The Alba，是朱美拉棕榈岛东新月上最具野心的度假型超奢华综合体之一。ZHA 标志性的流体参数化造型、多切斯特精选酒店 (Dorchester Collection) 奢华托管以及 Gilles & Boissier 内饰强强联合，提供了精装度假公寓与私属住宅两种置业选择。投资者需重点评估2028年末的交付周期、约36 AED/平方英尺的高端酒店物业费，以及流线型大露台在总建筑面积中的占比。",
      strengths: [
        "扎哈·哈迪德建筑事务所 + Omniyat + 多切斯特精选酒店三大顶级品牌于东新月海岸联袂巨献。",
        "复合型度假住宅定位，同时囊括托管度假套房与私属住宅，室内由巴黎名师 Gilles & Boissier 定制。",
        "景观大师 Vladimir Djurovic 打造的阶梯式瀑布花园与悬挑露台私家戏水池，生态沉浸感极佳。",
        "私享洁白沙滩，直面阿拉伯湾、帆船酒店与迪拜码头海岸天际线。"
      ],
      pitfallsAndWeaknesses: [
        "预计2028年Q3至Q4交付，资金占用周期需在3年以上。",
        "扎哈流线型平面与超大户外露台使户外面积在总估值中占据较高比例。",
        "物业管理费约36 AED/平方英尺，用于维持五星级酒店水疗、私人沙滩及热带景观系统。"
      ],
      airbnbHolidayHomesPolicy: "严禁第三方民宿/Airbnb短租；仅限指定度假公寓通过多切斯特精选酒店官方托管计划进行合规短租运营。",
      guestParkingReality: "恒温地下车库提供VIP代客泊车及新能源超充桩，酒店宾客与业主落客区完全物理分流。",
      soundproofingRating: "STC 56 dB（曲面双层夹胶Low-E隔音玻璃有效隔绝海浪及度假区泳池噪音）。",
      elevatorPeakWaitReality: "候梯时间少于20秒；私属住宅电梯核与酒店客流电梯完全独立隔离。",
      hiddenOperatingCosts: "Empower集中供冷账单及约36 AED/平方英尺物业费（涵盖私属沙滩凉亭、活力理疗泳池、长寿水疗中心及垂直园林维护）。"
    }
  },
  "palm-flower": {
    en: {
      honestVerdict: "Palm Flower is one of the rarest residential trophies ever conceived in Dubai: just 11 full-floor mega-penthouses designed by Norman Foster's Foster + Partners right on Palm West Beach. Unlike dense 500-unit waterfront towers, every resident owns an entire floorplate with private elevator access, private infinity pool, and uninterrupted 360-degree vistas over the Arabian Gulf and Dubai Marina. Prospective buyers must weigh the monumental capital entry (60M to 250M+ AED), elevated maintenance for cantilevered pools and curved structural glass, and lively evening pedestrian/beach club energy along West Beach.",
      strengths: [
        "Blue-chip architectural pedigree: designed by Norman Foster (Foster + Partners), guaranteeing timeless collector appeal.",
        "Extreme 11-unit scarcity: full-floor privacy with zero shared corridor neighbors and private biometric lift foyers.",
        "Direct Palm West Beach frontage combining walkable fine dining with private beachfront and infinity sky pools.",
        "Unobstructed panoramic sightlines toward Ain Dubai, Bluewaters, Dubai Marina, and the Arabian Gulf."
      ],
      pitfallsAndWeaknesses: [
        "Ultra-high capital threshold (60M – 250M AED) restricts buyer liquidity to global centi-millionaires.",
        "Lively West Beach promenade atmosphere below can bring evening ambient sound on lower levels despite STC 58 glazing.",
        "Trunk gateway traffic bottlenecks on weekend evenings entering and exiting Palm Jumeirah."
      ],
      airbnbHolidayHomesPolicy: "Strictly private ultra-prime residential enclave; short-term holiday lets are prohibited by building bylaws.",
      guestParkingReality: "Subterranean climate-controlled private gallery garages accommodating multiple supercars per penthouse with private lift access and 24/7 VIP valet.",
      soundproofingRating: "STC 58 dB (Triple-laminated acoustic marine curtain wall engineered to mute beach club and coastal wind noise).",
      elevatorPeakWaitReality: "< 15 seconds via private biometric express elevators opening directly into each full-floor residence.",
      hiddenOperatingCosts: "Empower district cooling consumption charges plus ~34 AED/sq.ft luxury service fees maintaining private cantilevered terrace pools, curved facade glass, and 24/7 private security."
    },
    ru: {
      honestVerdict: "Palm Flower — один из самых редких коллекционных активов Дубая: всего 11 полноэтажных мега-пентхаусов от бюро Нормана Фостера (Foster + Partners) прямо на первой линии Palm West Beach. В отличие от плотных высоток на 500 квартир, каждый владелец здесь получает целый этаж с личным биометрическим лифтом, приватным инфинити-бассейном на консольной террасе и 360-градусным обзором на залив и Дубай Марину. Инвестору важно учитывать высокий порог входа (60–250+ млн AED), затраты на обслуживание консольных бассейнов и оживлённую вечернюю атмосферу променада West Beach.",
      strengths: [
        "Архитектурный бренд высшей пробы: проект лорда Нормана Фостера (Foster + Partners) с высокой коллекционной ценностью.",
        "Экстремальная редкость: всего 11 мега-пентхаусов на всю башню — по одной резиденции на этаж без соседей по коридору.",
        "Первая линия Palm West Beach: сочетание приватного пляжа, террасных бассейнов и шаговой доступности лучших ресторанов.",
        "Открытая 360-градусная панорама на Ain Dubai, остров Bluewaters, скайлайн Дубай Марины и Персидский залив."
      ],
      pitfallsAndWeaknesses: [
        "Колоссальный чек входа (от 60 млн до 250+ млн AED) сужает круг покупателей при перепродаже до центимиллионеров.",
        "Вечерний трафик и пляжные клубы на променаде West Beach создают фоновый шум на нижних уровнях, несмотря на остекление STC 58 дБ.",
        "Пробки на въезде и выезде со ствола Пальмы Джумейра в выходные вечера."
      ],
      airbnbHolidayHomesPolicy: "Строго закрытая частная резиденция; краткосрочная посуточная сдача полностью запрещена уставом дома.",
      guestParkingReality: "Подземные климат-контролируемые частные гаражи-галереи для нескольких суперкаров на каждый пентхаус с прямым выходом к личному лифту и 24/7 валет-сервисом.",
      soundproofingRating: "STC 58 дБ (Трёхслойный ламинированный акустический стеклопакет морского класса).",
      elevatorPeakWaitReality: "Менее 15 секунд: приватные скоростные лифты с биометрией открываются прямо в личный холл пентхауса.",
      hiddenOperatingCosts: "Счета Empower за охлаждение + ~34 AED/кв. фут на обслуживание консольных террасных бассейнов, моллированного фасада и круглосуточной охраны."
    },
    ar: {
      honestVerdict: "يعد برج Palm Flower من أندر الأصول العقارية في دبي، حيث يضم 11 ميجا بنتهاوس فقط من تصميم مكتب نورمان فوستر (Foster + Partners) على واجهة ويست بيتش في نخلة جميرا. يمتلك كل مالك طابقاً كاملاً مع مصعد خاص ومسبح إنفينيتي معلق وإطلالات 360 درجة، مع مراعاة سعر الدخول المرتفع (60 إلى 250+ مليون درهم) وحيوية ممشى ويست بيتش مساءً.",
      strengths: [
        "توقيع معماري عالمي من نورمان فوستر (Foster + Partners) يضمن قيمة مقتناة طويلة الأمد.",
        "ندرة قصوى بوجود 11 ميجا بنتهاوس فقط على كامل البرج بخصوصية طابق كامل.",
        "موقع مباشر على شاطئ ويست بيتش يجمع بين الشاطئ الخاص والمطاعم الراقية.",
        "إطلالات بانورامية مفتوحة على عين دبي وأفق دبي مارينا والخليج العربي."
      ],
      pitfallsAndWeaknesses: [
        "حاجز سعري مرتفع للغاية (60 – 250 مليون درهم) يحصر السيولة في شريحة المليارديرات.",
        "الأجواء الحيوية لممشى ويست بيتش مساءً قد تؤثر على الطوابق المنخفضة رغم العزل الصوتي.",
        "ازدحام مدخل جذع نخلة جميرا في عطلات نهاية الأسبوع."
      ],
      airbnbHolidayHomesPolicy: "مبنى سكني خاص بالكامل؛ يُمنع التأجير السياحي قصير الأجل بموجب لوائح المجمع.",
      guestParkingReality: "مواقف سفلية خاصة مكيفة تتسع لعدة سيارات فاخرة لكل بنتهاوس مع وصول مباشر للمصعد الخاص.",
      soundproofingRating: "STC 58 ديسيبل (زجاج بحري ثلاثي الطبقات عازل للصوت).",
      elevatorPeakWaitReality: "أقل من 15 ثانية عبر مصاعد سريعة بيومترية تفتح مباشرة داخل كل بنتهاوس.",
      hiddenOperatingCosts: "فواتير التبريد من إمباور ورسوم خدمة ~34 درهماً/قدم مربع لصيانة المسابح المعلقة والواجهة الزجاجية."
    },
    zh: {
      honestVerdict: "由诺曼·福斯特 (Foster + Partners) 设计的 Palm Flower 是迪拜极其稀缺的收藏级住宅地标，整栋仅设11套全层超级顶层复式/平层豪宅，雄踞棕榈岛 West Beach 一线海滨。每户独享整层空间、私人电梯厅与悬挑无边泳池，可360度饱览迪拜眼与码头天际线，适合全球顶级收藏级买家（起步约6000万至2.5亿+迪拉姆）。",
      strengths: [
        "诺曼·福斯特爵士 (Foster + Partners) 亲自操刀，具备全球顶级的建筑艺术收藏价值。",
        "极致11户稀缺配比，真正实现整层独户与零邻里干扰的绝对私密。",
        "直面棕榈岛 West Beach 黄金海岸，兼得私属沙滩与高端滨海餐饮步行动线。",
        "毫无遮挡的迪拜眼 (Ain Dubai)、蓝水岛及迪拜码头天际线全景视野。"
      ],
      pitfallsAndWeaknesses: [
        "6000万至2.5亿迪拉姆的超高门槛将买家圈层严格限定在全球亿万富豪级别。",
        "楼下 West Beach 滨海步道夜间较为热闹，低区可能受轻微氛围声影响。",
        "周末晚间进出棕榈岛主干道 (Trunk) 易出现车流缓行。"
      ],
      airbnbHolidayHomesPolicy: "严格私密住宅；业主公约明确禁止一切短租与民宿经营。",
      guestParkingReality: "配备恒温地下私人豪车展厅式车库，直通私家电梯及24小时VIP代客泊车。",
      soundproofingRating: "STC 58 dB（海洋级三层夹胶隔音幕墙，强效隔绝海滨步道与海风声）。",
      elevatorPeakWaitReality: "候梯时间少于15秒；生物识别私家高速电梯直接入户。",
      hiddenOperatingCosts: "Empower集中供冷账单及约34 AED/平方英尺物业费（维护悬挑露台泳池、曲面玻璃幕墙及24小时特勤安保）。"
    }
  },
  "orla-by-omniyat": {
    "en": {
      "honestVerdict": "Orla by Omniyat combines three of the strongest value drivers in Dubai ultra-prime real estate: Foster + Partners architecture, Dorchester Collection management, and an unmatched peninsula plot at the very tip of Palm Jumeirah's West Crescent. Unlike crowded mid-trunk towers, Orla offers ~86–89 residences on 29,000 sq.m of private beachfront—making its private beach arguably one of the finest on the entire island. Prospective buyers should factor in the high entry price (from ~26M AED), ~35 AED/sq.ft Dorchester Collection service fees, and a 20–25 minute drive via the Crescent and sub-sea tunnel to mainland Sheikh Zayed Road.",
      "strengths": [
        "Irreplaceable West Crescent apex peninsula plot (29,000 sq.m) delivering private beachfront and 270-degree Gulf vistas.",
        "Blue-chip triad: Omniyat build quality, Foster + Partners architecture, and Dorchester Collection five-star management.",
        "Ultra-low density (~86–89 residences) with private elevator foyers, private terrace plunge pools, and YODEZEEN interiors.",
        "Exceptional lifestyle ecosystem: private residents-only beach club, bowling alley, cinema, equestrian/yacht concierge, and spa."
      ],
      "pitfallsAndWeaknesses": [
        "High capital entry starting around 26M AED ($7.08M USD), with sky palaces exceeding 150M+ AED.",
        "Elevated service charges (~35 AED/sq.ft) required to sustain Dorchester Collection hospitality and private beachfront upkeep.",
        "West Crescent tip location adds 20–25 minutes transit time to Downtown Dubai or DIFC."
      ],
      "airbnbHolidayHomesPolicy": "Strictly private ultra-luxury residential building; short-term holiday rentals (Airbnb) are prohibited by community bylaws to preserve privacy.",
      "guestParkingReality": "Two-level subterranean climate-controlled garage with private air-conditioned supercar boxes, EV chargers, and 24/7 Dorchester VIP valet.",
      "soundproofingRating": "STC 58 dB (Triple-laminated marine acoustic curtain wall insulating suites from coastal wind).",
      "elevatorPeakWaitReality": "< 18 seconds via private express lifts opening directly into private foyers.",
      "hiddenOperatingCosts": "Empower district cooling charges plus ~35 AED/sq.ft Dorchester Collection service fees maintaining private beach, infinity pools, cinema, spa, and 24/7 concierge."
    },
    "ru": {
      "honestVerdict": "Orla by Omniyat соединяет три главных драйвера капитализации ультрапрайма Дубая: архитектуру Foster + Partners, управление Dorchester Collection и уникальный полуостровной участок 29 000 кв. м на оконечности Западного полумесяца Пальмы. В отличие от плотной застройки ствола острова, здесь около 86–89 резиденций и один из лучших приватных пляжей всей Пальмы Джумейра. Покупателю стоит учитывать высокий входной чек (от ~26 млн AED), сервисный сбор ~35 AED/кв. фут за стандарты Dorchester и 20–25 минут пути через туннель до Sheikh Zayed Road.",
      "strengths": [
        "Уникальный полуостровной участок 29 000 кв. м на пике Западного полумесяца с обзором 270° и частным пляжем.",
        "Высшая лига брендов: качество Omniyat, архитектура Foster + Partners и сервис Dorchester Collection.",
        "Клубная плотность (~86–89 лотов), личные лифтовые холлы, бассейны на террасах и интерьеры YODEZEEN.",
        "Закрытый пляжный клуб, спа, кинотеатр, сигарный лаунж, боулинг и собственный причал для яхт."
      ],
      "pitfallsAndWeaknesses": [
        "Высокий порог входа (от ~26 млн AED / $7.08M), а стоимость Sky Palaces превышает 150 млн AED.",
        "Повышенный сервисный сбор (~35 AED/кв. фут) на содержание пляжа, кабан и сервиса Dorchester Collection.",
        "Удалённость оконечности Западного полумесяца добавляет 20–25 минут до Даунтауна и DIFC."
      ],
      "airbnbHolidayHomesPolicy": "Закрытая частная резиденция: краткосрочная аренда (Airbnb) запрещена уставом для сохранения приватности владельцев.",
      "guestParkingReality": "Двухуровневый подземный климат-контролируемый паркинг с боксами для суперкаров, зарядками EV и круглосуточным валет-сервисом Dorchester.",
      "soundproofingRating": "STC 58 дБ (Трёхслойный ламинированный морской стеклопакет от ветра и прибоя).",
      "elevatorPeakWaitReality": "Менее 18 секунд: приватные скоростные лифты с выходом прямо в личный холл квартиры.",
      "hiddenOperatingCosts": "Счета Empower за охлаждение и ~35 AED/кв. фут на уход за пляжем, бассейнами, кинотеатром, спа и круглосуточный консьерж-сервис."
    },
    "ar": {
      "honestVerdict": "يجمع مشروع Orla by Omniyat ثلاثة من أقوى عوامل القيمة في عقارات دبي الفاخرة: هندسة فوستر أند بارتنرز، وإدارة دورتشستر كوليكشن، وموقعاً استثنائياً على شبه جزيرة بمساحة 29,000 متر مربع في قمة الهلال الغربي لنخلة جميرا مع واحد من أجمل الشواطئ الخاصة على الجزيرة، مع مراعاة سعر الدخول (~26 مليون درهم فأكثر) ورسوم الخدمة (~35 درهماً/قدم مربع).",
      "strengths": [
        "موقع فريد على قمة الهلال الغربي بمساحة 29,000 م² وإطلالة بحرية 270 درجة وشاطئ خاص.",
        "تحالف نخبة يضم أمنيات وفوستر أند بارتنرز وإدارة دورتشستر كوليكشن.",
        "كثافة منخفضة (~86–89 وحدة) مع مصاعد خاصة ومسابح على التراسات وتصاميم YODEZEEN.",
        "مرافق حصرية للملاك: نادٍ شاطئي خاص، سبا، سينما، صالة بولينغ، ومرسى لليخوت."
      ],
      "pitfallsAndWeaknesses": [
        "عتبة استثمارية مرتفعة تبدأ من نحو 26 مليون درهم.",
        "رسوم خدمات مرتفعة (~35 درهماً/قدم مربع) لتشغيل خدمات دورتشستر والشاطئ الخاص.",
        "الموقع في طرف الهلال الغربي يستغرق 20–25 دقيقة للوصول إلى وسط مدينة دبي."
      ],
      "airbnbHolidayHomesPolicy": "مبنى سكني خاص بالكامل؛ يُحظر التأجير السياحي قصير الأجل عبر Airbnb.",
      "guestParkingReality": "مواقف سفلية مكيفة من طابقين مع صناديق خاصة للسيارات الخارقة وخدمة صف السيارات من دورتشستر.",
      "soundproofingRating": "STC 58 ديسيبل (زجاج بحري ثلاثي الطبقات عازل للصوت).",
      "elevatorPeakWaitReality": "أقل من 18 ثانية عبر مصاعد سريعة تفتح مباشرة داخل المساكن.",
      "hiddenOperatingCosts": "فواتير التبريد من إمباور بالإضافة إلى ~35 درهماً/قدم مربع لخدمات دورتشستر وصيانة الشاطئ الخاص."
    },
    "zh": {
      "honestVerdict": "Orla by Omniyat 集齐了迪拜顶豪三大核心护城河：福斯特建筑事务所 (Foster + Partners) 设计、多切斯特精选酒店 (Dorchester Collection) 托管，以及棕榈岛西新月顶端29,000平方米半岛私属白沙滩。整盘仅约86–89套住宅，海滩品质堪称全岛翘楚。买家需考量约2600万迪拉姆起的门槛、约35 AED/平方英尺的高端物业费，以及经西新月与海底隧道前往市中心约20–25分钟的车程。",
      "strengths": [
        "西新月顶端29,000平方米绝版半岛地块，坐拥270度无遮挡海景与私人沙滩。",
        "Omniyat + Foster + Partners + 多切斯特精选酒店顶级铁三角组合。",
        "约86–89套极低密度配置，配私家电梯厅、露台泳池与 YODEZEEN 室内设计。",
        "业主专享私密沙滩俱乐部、保龄球馆、私人影院、水疗中心及游艇礼宾服务。"
      ],
      "pitfallsAndWeaknesses": [
        "起步门槛约2600万迪拉姆起，空中宫殿级产品超1.5亿迪拉姆。",
        "物业费约35 AED/平方英尺，用于支撑多切斯特五星级酒店式服务与私人海滩养护。",
        "位于西新月最顶端，前往市中心或 DIFC 需约20–25分钟车程。"
      ],
      "airbnbHolidayHomesPolicy": "严格私密住宅；业主公约明确禁止短租及 Airbnb 运营。",
      "guestParkingReality": "两层恒温地下车库，配备独立恒温超跑车位箱、充电桩及多切斯特24小时VIP代客泊车。",
      "soundproofingRating": "STC 58 dB（三层夹胶海洋级隔音幕墙，静谧阻隔海风声）。",
      "elevatorPeakWaitReality": "候梯时间少于18秒，私家高速电梯直达入户。",
      "hiddenOperatingCosts": "Empower集中供冷费用及约35 AED/平方英尺的多切斯特物业费（含私属沙滩、无边泳池、影院、水疗及24小时礼宾）。"
    },
    "de": {
      "honestVerdict": "Orla by Omniyat vereint drei der stärksten Werttreiber im Dubais Ultra-Prime-Segment: Architektur von Foster + Partners, Service der Dorchester Collection und eine 29.000 m² große Halbinsel an der Spitze des West-Halbmonds von Palm Jumeirah mit einem der besten Privatstrände der Insel. Käufer sollten den Einstiegspreis ab ~26 Mio. AED, ~35 AED/sq.ft Servicegebühr und rund 20–25 Minuten Fahrt bis zur Sheikh Zayed Road einkalkulieren.",
      "strengths": [
        "Unwiederbringliche 29.000 m² Halbinsel am West-Halbmond mit 270°-Golfblick und Privatstrand.",
        "Top-Allianz aus Omniyat, Foster + Partners und Dorchester Collection.",
        "Geringe Dichte (~86–89 Einheiten) mit Privataufzügen, Terrassenpools und YODEZEEN-Interieurs.",
        "Privater Beach Club, Spa, Kino, Bowlingbahn und eigener Yachtservice."
      ],
      "pitfallsAndWeaknesses": [
        "Hoher Kapitaleinsatz ab ca. 26 Mio. AED (Sky Palaces über 150 Mio. AED).",
        "Servicegebühren von ~35 AED/sq.ft für Dorchester-Hospitality und Strandpflege.",
        "20–25 Minuten Fahrzeit von der äußeren Halbmondspitze nach Downtown Dubai."
      ],
      "airbnbHolidayHomesPolicy": "Streng private Wohnanlage; kurzfristige Ferienvermietung (Airbnb) ist laut Hausordnung untersagt.",
      "guestParkingReality": "Zweigeschossige klimatisierte Tiefgarage mit privaten Supercar-Boxen, E-Ladestationen und 24/7 Dorchester VIP-Valet.",
      "soundproofingRating": "STC 58 dB (Dreifach-Verbundverglasung in Marinequalität gegen Küstenwind).",
      "elevatorPeakWaitReality": "< 18 Sekunden über private Expressaufzüge direkt ins Apartmentfoyer.",
      "hiddenOperatingCosts": "Empower-Fernkälte sowie ~35 AED/sq.ft Dorchester-Gebühr für Privatstrand, Pools, Kino, Spa und 24/7-Concierge."
    },
    "fr": {
      "honestVerdict": "Orla by Omniyat réunit trois leviers majeurs du très haut de gamme à Dubaï : l'architecture Foster + Partners, la gestion Dorchester Collection et une péninsule de 29 000 m² à la pointe du croissant Ouest de Palm Jumeirah dotée de l'une des plus belles plages privées de l'île. À prévoir : un ticket d'entrée dès ~26M AED, ~35 AED/sq.ft de charges et 20–25 min de trajet vers Sheikh Zayed Road.",
      "strengths": [
        "Péninsule unique de 29 000 m² offrant une plage privée d'exception et des vues à 270°.",
        "Trio d'excellence : Omniyat, Foster + Partners et Dorchester Collection.",
        "Faible densité (~86–89 résidences) avec ascenseurs privés, bassins en terrasse et intérieurs YODEZEEN.",
        "Beach club privé, spa, cinéma, bowling et conciergerie yachting."
      ],
      "pitfallsAndWeaknesses": [
        "Seuil d'investissement élevé dès ~26M AED (Sky Palaces à plus de 150M AED).",
        "Charges de ~35 AED/sq.ft pour maintenir les prestations hôtelières Dorchester et la plage.",
        "Temps d'accès de 20–25 minutes vers Downtown Dubai depuis l'extrémité du croissant."
      ],
      "airbnbHolidayHomesPolicy": "Résidence strictement privée ; les locations touristiques de courte durée (Airbnb) sont interdites.",
      "guestParkingReality": "Garage souterrain climatisé sur deux niveaux avec boxes privés pour supercars, bornes EV et voiturier VIP Dorchester 24h/24.",
      "soundproofingRating": "STC 58 dB (Triple vitrage acoustique marin isolant des vents côtiers).",
      "elevatorPeakWaitReality": "< 18 secondes via des ascenseurs express ouvrant directement dans chaque foyer privé.",
      "hiddenOperatingCosts": "Facturation Empower plus ~35 AED/sq.ft de charges Dorchester pour plage privée, piscines, cinéma, spa et conciergerie."
    },
    "it": {
      "honestVerdict": "Orla by Omniyat unisce tre pilastri dell'ultra-lusso a Dubai: Foster + Partners, gestione Dorchester Collection e una penisola di 29.000 mq sulla punta del West Crescent di Palm Jumeirah con una delle migliori spiagge private dell'isola. Da considerare: ingresso da ~26M AED, spese di servizio ~35 AED/sq.ft e 20–25 minuti d'auto verso Sheikh Zayed Road.",
      "strengths": [
        "Penisola esclusiva di 29.000 mq sul West Crescent con spiaggia privata e vista mare a 270°.",
        "Triade d'eccellenza: qualità Omniyat, architettura Foster + Partners e gestione Dorchester Collection.",
        "Bassa densità (~86–89 residenze) con ascensori privati, piscine su terrazza e interni YODEZEEN.",
        "Beach club privato per soli residenti, spa, cinema, bowling e servizio yacht."
      ],
      "pitfallsAndWeaknesses": [
        "Soglia d'ingresso elevata da ~26M AED (oltre 150M AED per gli Sky Palace).",
        "Spese condominiali di ~35 AED/sq.ft per i servizi Dorchester e la manutenzione della spiaggia.",
        "La punta del West Crescent richiede 20–25 minuti d'auto per Downtown Dubai."
      ],
      "airbnbHolidayHomesPolicy": "Edificio residenziale strettamente privato; gli affitti brevi (Airbnb) sono vietati dal regolamento.",
      "guestParkingReality": "Garage sotterraneo climatizzato su due livelli con box privati per supercar, ricarica EV e valet VIP Dorchester h24.",
      "soundproofingRating": "STC 58 dB (Tripli vetri acustici marini contro vento e mare).",
      "elevatorPeakWaitReality": "< 18 secondi tramite ascensori espressi con sbarco diretto nell'atrio privato.",
      "hiddenOperatingCosts": "Consumi Empower più ~35 AED/sq.ft di oneri Dorchester per spiaggia privata, piscine, cinema, spa e concierge h24."
    },
    "tr": {
      "honestVerdict": "Orla by Omniyat, Dubai ultra lüks gayrimenkulünün üç güçlü unsurunu birleştiriyor: Foster + Partners mimarisi, Dorchester Collection yönetimi ve Palm Jumeirah Batı Hilali ucundaki 29.000 m² özel yarımada üzerindeki seçkin özel plaj. Alıcıların ~26M AED başlangıç fiyatını, ~35 AED/sq.ft aidatı ve Sheikh Zayed Road'a 20–25 dakikalık sürüşü dikkate alması gerekir.",
      "strengths": [
        "Batı Hilal ucunda 29.000 m² eşsiz yarımada arsası, özel plaj ve 270° Körfez manzarası.",
        "Omniyat inşaat kalitesi, Foster + Partners mimarisi ve Dorchester Collection beş yıldızlı yönetimi.",
        "~86–89 konutluk düşük yoğunluk, özel asansör holü, teras havuzu ve YODEZEEN iç tasarım.",
        "Özel plaj kulübü, spa, sinema, bowling salonu ve yat konsiyerj hizmetleri."
      ],
      "pitfallsAndWeaknesses": [
        "~26 milyon AED'den başlayan yüksek giriş sermayesi (Sky Palace'lar 150M+ AED).",
        "Dorchester Collection hizmetleri ve özel plaj bakımı için ~35 AED/sq.ft yüksek aidat.",
        "Batı Hilal ucu konumu Downtown Dubai'ye 20–25 dakikalık ulaşım süresi ekler."
      ],
      "airbnbHolidayHomesPolicy": "Tamamen özel konut projesi; site kuralları gereği Airbnb ve kısa dönem kiralama yasaktır.",
      "guestParkingReality": "Özel klimalı süper otomobil bölmeleri, EV şarj istasyonları ve 7/24 Dorchester VIP valeli iki katlı yeraltı garajı.",
      "soundproofingRating": "STC 58 dB (Kıyı rüzgarını izole eden üç katmanlı marine akustik cam cephe).",
      "elevatorPeakWaitReality": "< 18 saniye; özel hızlı asansörler doğrudan daire antresine açılır.",
      "hiddenOperatingCosts": "Empower soğutma giderleri artı özel plaj, havuzlar, sinema, spa ve 7/24 konsiyerj için ~35 AED/sq.ft Dorchester aidatı."
    },
    "hi": {
      "honestVerdict": "ओरला बाय ओमनियात दुबई अल्ट्रा-प्राइम रियल एस्टेट के तीन सबसे मजबूत स्तंभों को जोड़ता है: Foster + Partners की वास्तुकला, Dorchester Collection प्रबंधन, और पाम जुमेराह के वेस्ट क्रिसेंट के सिरे पर 29,000 वर्ग मीटर का प्रायद्वीप प्लॉट और बेहतरीन निजी समुद्र तट। खरीदारों को ~26M AED से शुरुआती कीमत, ~35 AED/sq.ft सेवा शुल्क और मुख्य भूमि तक 20-25 मिनट की ड्राइव को ध्यान में रखना चाहिए।",
      "strengths": [
        "वेस्ट क्रिसेंट शीर्ष पर 29,000 वर्ग मीटर प्रायद्वीप प्लॉट, निजी बीच और 270° खाड़ी दृश्य।",
        "ओमनियात गुणवत्ता, फोस्टर + पार्टनर्स आर्किटेक्चर और डॉर्चेस्टर कलेक्शन प्रबंधन।",
        "कम घनत्व (~86–89 निवास), निजी लिफ्ट फ़ोयर, टेरेस पूल और YODEZEEN इंटीरियर।",
        "निजी बीच क्लब, स्पा, सिनेमा, बॉलिंग एली और यॉट कंसीर्ज।"
      ],
      "pitfallsAndWeaknesses": [
        "~26M AED ($7.08M) से उच्च प्रारंभिक निवेश (स्काई पैलेस 150M+ AED)।",
        "Dorchester सेवा और निजी समुद्र तट के रखरखाव के लिए ~35 AED/sq.ft शुल्क।",
        "वेस्ट क्रिसेंट के सिरे से डाउनटाउन दुबई पहुंचने में 20–25 मिनट का समय।"
      ],
      "airbnbHolidayHomesPolicy": "पूर्णतः निजी आवासीय भवन; निजता बनाए रखने के लिए Airbnb और अल्पकालिक किराया प्रतिबंधित है।",
      "guestParkingReality": "दो-स्तरीय वातानुकूलित भूमिगत गैरेज, निजी सुपरकार बॉक्स, EV चार्जर और 24/7 VIP वैले।",
      "soundproofingRating": "STC 58 dB (तटीय हवा को रोकने वाली ट्रिपल-लैमिनेटेड मरीन एकॉस्टिक ग्लेज़िंग)।",
      "elevatorPeakWaitReality": "< 18 सेकंड; निजी एक्सप्रेस लिफ्ट सीधे अपार्टमेंट फ़ोयर में खुलती हैं।",
      "hiddenOperatingCosts": "Empower कूलिंग शुल्क और निजी बीच, पूल, सिनेमा, स्पा व 24/7 कंसीर्ज के लिए ~35 AED/sq.ft शुल्क।"
    },
    "ur": {
      "honestVerdict": "اورلا از امنیات دبئی کی الٹرا پرائم رئیل اسٹیٹ کے تین مضبوط ترین ستونوں کو یکجا کرتا ہے: Foster + Partners کا فن تعمیر، Dorchester Collection کا انتظام، اور پام جمیرہ کے ویسٹ کریسنٹ کے سرے پر 29,000 مربع میٹر کا جزیرہ نما اور بہترین نجی ساحل۔ خریداروں کو ~26 ملین درہم سے شروعاتی قیمت، ~35 درہم/مربع فٹ سروس چارجز اور شیخ زاید روڈ تک 20-25 منٹ کی ڈرائیو مدنظر رکھنی چاہیے۔",
      "strengths": [
        "ویسٹ کریسنٹ کے سرے پر 29,000 مربع میٹر کا نایاب پلاٹ، نجی ساحل اور 270 ڈگری سمندری نظارہ۔",
        "امنیات کا معیار، فوسٹر + پارٹنرز کا ڈیزائن اور ڈورچیسٹر کلیکشن کا انتظام۔",
        "کم گنجان آباد (~86–89 رہائش گاہیں)، نجی لفٹ، ٹیرس پولز اور YODEZEEN انٹیریئرز۔",
        "نجی بیچ کلب، سپا، سنیما، بولنگ ایلی اور یاٹ کنسیئرج۔"
      ],
      "pitfallsAndWeaknesses": [
        "~26 ملین درہم ($7.08M) سے زیادہ ابتدائی قیمت (اسکائی پیلس 150M+ درہم)۔",
        "ڈورچیسٹر خدمات اور نجی ساحل کے لیے ~35 درہم/مربع فٹ سالانہ سروس چارجز۔",
        "ویسٹ کریسنٹ کے سرے سے ڈاؤن ٹاؤن دبئی تک 20–25 منٹ کی ڈرائیو۔"
      ],
      "airbnbHolidayHomesPolicy": "مکمل طور پر نجی رہائشی عمارت؛ پرائیویسی کے لیے مختصر مدتی کرایہ (Airbnb) ممنوع ہے۔",
      "guestParkingReality": "دو منزلہ ایئر کنڈیشنڈ زیر زمین گیراج، سپر کار باکسز، EV چارجرز اور 24/7 ڈورچیسٹر VIP ویلے۔",
      "soundproofingRating": "STC 58 dB (ساحلی ہوا سے بچاؤ کے لیے ٹرپل لیمینیٹڈ میرین گلیزنگ)۔",
      "elevatorPeakWaitReality": "< 18 سیکنڈ؛ نجی ایکسپریس لفٹ براہ راست اپارٹمنٹ فویئر میں کھلتی ہے۔",
      "hiddenOperatingCosts": "Empower کولنگ بلز اور نجی ساحل، پولز، سنیما، سپا و 24/7 کنسیئرج کے لیے ~35 درہم/مربع فٹ فیس۔"
    }
  },
  "ellington-beach-house": {
    "en": {
      "honestVerdict": "Ellington Beach House delivers one of the strongest risk-adjusted rental yields on Palm Jumeirah's Crescent. Unlike ultra-prime towers requiring 25M–60M AED tickets, EBH offers ready-to-rent 1-to-4-bedroom residences from ~4.7M AED with Ellington's signature gallery-grade interior finishes, private beach access, and a 40m infinity pool. Because handover is already complete, buyers eliminate off-plan construction risk and immediately tap into Palm Jumeirah's premium corporate and seasonal tenant demand. Trade-offs include slightly lower ceiling heights (~3.15 m clear) compared to 50M+ AED super-prime neighbours and ~15–20 minutes driving time from the East Crescent back to Sheikh Zayed Road.",
      "strengths": [
        "Completed ready asset: immediate rental cash flow and zero off-plan delivery risk.",
        "Benchmark Ellington Properties interior craftsmanship (travertine, custom cabinetry, integrated European appliances) commanding top-quartile rents.",
        "Accessible Palm Crescent entry point (~4.7M+ AED) driving high net rental yields (7.4%–9.1%) and strong resale liquidity.",
        "Resort-grade beachfront amenities: 40m infinity pool, private beach, padel court, steam/sauna spa, and kids club."
      ],
      "pitfallsAndWeaknesses": [
        "3.15 m clear ceiling height is refined for mid-rise luxury but lower than 3.6–4.0 m ultra-prime Crescent mansions.",
        "East Crescent location entails a 15–20 minute drive via the Palm sub-sea tunnel and Trunk to mainland Dubai.",
        "Evening and weekend traffic bottlenecks at the Palm Trunk gateway."
      ],
      "airbnbHolidayHomesPolicy": "Permitted selectively under DET holiday-home licensing and HOA guidelines, making 1–2 BR units highly lucrative for seasonal winter short-term rentals.",
      "guestParkingReality": "Subterranean basement podium parking with dedicated resident bays, EV chargers, and 24/7 valet drop-off at the sculptural porte-cochère.",
      "soundproofingRating": "STC 55 dB (Acoustic laminated sliding doors and solid masonry partitions).",
      "elevatorPeakWaitReality": "< 18 seconds across 8 low-density levels.",
      "hiddenOperatingCosts": "Empower district cooling consumption charges plus ~24.5 AED/sq.ft service charges—noticeably leaner than 35+ AED/sq.ft branded hotel residences on the Crescent."
    },
    "ru": {
      "honestVerdict": "Ellington Beach House обеспечивает одну из лучших доходностей на полумесяце Palm Jumeirah по соотношению риска и прибыли. В отличие от суперпрайм-башен с порогом 25–60 млн AED, здесь можно войти в готовый объект от ~4.7 млн AED, получая фирменную дизайнерскую отделку Ellington, приватный пляж и 40-метровый инфинити-бассейн. Поскольку дом уже сдан, инвестор сразу запускает аренду без строительных рисков. Из компромиссов — высота потолков в чистоте ~3.15 м и 15–20 минут езды от Восточного полумесяца до Sheikh Zayed Road.",
      "strengths": [
        "Готовый сданный объект: мгновенный арендный поток и полное отсутствие рисков долгостроя.",
        "Эталонное качество отделки Ellington (травертин, авторская мебель, встроенная техника) позволяет сдавать лоты по верхней планке рынка.",
        "Доступный вход на полумесяц Пальмы (от ~4.7 млн AED) обеспечивает высокую доходность (7.4%–9.1%) и быструю ликвидность.",
        "Развитая курортная база: 40-метровый инфинити-бассейн, частный пляж, падел-корт, спа и детский клуб."
      ],
      "pitfallsAndWeaknesses": [
        "Чистая высота потолков 3.15 м уступает 3.6–4.0 м в соседних ультрапрайм-особняках стоимостью 50+ млн AED.",
        "Дорога с Восточного полумесяца через подводный туннель и ствол Пальмы занимает 15–20 минут до материка.",
        "Заторы на выезде со ствола Palm Jumeirah в вечерние часы и выходные."
      ],
      "airbnbHolidayHomesPolicy": "Краткосрочная аренда допускается по лицензии DET и регламенту HOA, что делает 1–2-спальные квартиры сверхдоходными в зимний сезон.",
      "guestParkingReality": "Подземный паркинг подиума с закреплёнными местами, зарядками EV и круглосуточным валет-сервисом у главного въезда.",
      "soundproofingRating": "STC 55 дБ (Акустические раздвижные стеклопакеты и массивные межапартаментные перегородки).",
      "elevatorPeakWaitReality": "Менее 18 секунд на 8 малоэтажных уровнях.",
      "hiddenOperatingCosts": "Счета Empower за охлаждение + ~24.5 AED/кв. фут сервисного сбора — заметно экономнее, чем 35+ AED/кв. фут в отельных брендах полумесяца."
    },
    "ar": {
      "honestVerdict": "يقدم مشروع Ellington Beach House واحداً من أفضل العوائد الإيجارية المعدلة بالمخاطر على هلال نخلة جميرا. على عكس الأبراج التي تتطلب 25–60 مليون درهم، يوفر المشروع وحدات جاهزة للإيجار تبدأ من ~4.7 مليون درهم بتشطيبات إلينغتون المميزة وشاطئ خاص ومسبح 40 متراً، مع ارتفاع أسقف ~3.15 م ومسافة 15–20 دقيقة إلى شارع الشيخ زايد.",
      "strengths": [
        "أصل عقاري مكتمل وجاهز يدر دخلاً فورياً دون مخاطر قيد الإنشاء.",
        "جودة تشطيبات إلينغتون المرجعية التي تجذب أعلى شريحة من المستأجرين.",
        "سعر دخول مناسب لهلال النخلة (~4.7+ مليون درهم) يعزز العائد الإيجاري (7.4%–9.1%).",
        "مرافق منتجعية متكاملة: مسبح إنفينيتي 40 م، شاطئ خاص، ملعب بادل، وسبا."
      ],
      "pitfallsAndWeaknesses": [
        "ارتفاع السقف الصافي 3.15 م أقل مقارنة بالقصور المجاورة التي تتجاوز 3.6–4.0 م.",
        "الموقع على الهلال الشرقي يتطلب 15–20 دقيقة للوصول إلى البر الرئيسي.",
        "ازدحام مدخل جذع نخلة جميرا في عطلات نهاية الأسبوع."
      ],
      "airbnbHolidayHomesPolicy": "مسموح بتصريح بيوت العطلات (DET) وفق ضوابط الملاك، مما يعزز عوائد الشقق ذات 1–2 غرفة نوم شتاءً.",
      "guestParkingReality": "مواقف سفلية مخصصة للملاك مع شواحن كهربائية وخدمة صف سيارات 24/7.",
      "soundproofingRating": "STC 55 ديسيبل (أبواب زجاجية منزلقة عازلة للصوت وجدران صلبة).",
      "elevatorPeakWaitReality": "أقل من 18 ثانية عبر 8 طوابق منخفضة الكثافة.",
      "hiddenOperatingCosts": "فواتير تبريد إمباور ورسوم خدمات ~24.5 درهم/قدم مربع (أقل بكثير من المشاريع الفندقية المجاورة)."
    },
    "zh": {
      "honestVerdict": "Ellington Beach House 提供了棕榈岛新月环上风险收益比极佳的租金回报表现。不同于动辄2500万–6000万迪拉姆起的超奢品牌项目，EBH 以约470万迪拉姆起的门槛提供现房交付、Ellington 标杆级精装品质、私属沙滩及40米无边泳池，买家可即买即租、零期房交付风险。主要权衡在于3.15米净层高及东新月通往市区约15–20分钟车程。",
      "strengths": [
        "已竣工现房资产：即刻产生现金流，彻底消除期房交付延迟风险。",
        "Ellington Properties 顶级精装工艺（石灰华、定制木作、欧系嵌入厨电）支撑高租金溢价。",
        "约470万迪拉姆起的棕榈岛新月环稀缺入场门槛，实现7.4%–9.1%高净租金回报。",
        "度假级配套：40米海景无边泳池、私家沙滩、板式网球场、桑拿水疗及儿童俱乐部。"
      ],
      "pitfallsAndWeaknesses": [
        "3.15米净层高虽属精品中层高标准，但略低于周边5000万+迪拉姆顶豪的3.6–4.0米。",
        "位于东新月，经海底隧道及主干道前往迪拜大陆主干道需15–20分钟。",
        "周末晚间棕榈岛主干道出入口易出现交通缓行。"
      ],
      "airbnbHolidayHomesPolicy": "在 DET 度假屋牌照与业主委员会规章框架下允许合规短租，1–2居室冬季短租收益极佳。",
      "guestParkingReality": "地下裙楼车库配备专属业主车位、EV充电桩及24小时代客泊车。",
      "soundproofingRating": "STC 55 dB（夹胶隔音落地推拉门与实心砌体隔墙）。",
      "elevatorPeakWaitReality": "8层低密结构，候梯时间少于18秒。",
      "hiddenOperatingCosts": "Empower集中供冷费用及约24.5 AED/平方英尺物业费——显著低于新月环35+ AED/平方英尺的酒店托管项目。"
    },
    "de": {
      "honestVerdict": "Ellington Beach House bietet eine der attraktivsten risikobereinigten Mietrenditen auf dem Halbmond von Palm Jumeirah. Statt 25–60 Mio. AED Einstiegspreis erhalten Käufer ab ~4,7 Mio. AED bezugsfertige Einheiten mit Ellingtons erstklassiger Ausstattung, Privatstrand und 40-m-Pool. Kompromisse sind ~3,15 m Deckenhöhe und 15–20 Min. Fahrt zur Sheikh Zayed Road.",
      "strengths": [
        "Fertiggestelltes Objekt: sofortige Mieteinnahmen ohne Bauverzugsrisiko.",
        "Herausragende Ellington-Ausstattung (Travertin, Einbaumöbel, europäische Markengeräte) sichert Spitzenmieten.",
        "Attraktiver Palm-Crescent-Einstieg (~4,7+ Mio. AED) mit 7,4%–9,1% Mietrendite und starker Liquidität.",
        "40-m-Infinity-Pool, Privatstrand, Padel-Platz, Spa und Kids Club."
      ],
      "pitfallsAndWeaknesses": [
        "3,15 m lichte Deckenhöhe liegt unter den 3,6–4,0 m benachbarter Ultra-Prime-Objekte.",
        "15–20 Minuten Fahrt vom Ost-Halbmond durch den Tunnel aufs Festland.",
        "Wochenendstau an der Zufahrt zum Palm Trunk."
      ],
      "airbnbHolidayHomesPolicy": "Mit DET-Lizenz und gemäß HOA-Regeln selektiv erlaubt — 1–2-SZ-Apartments erzielen im Winter starke Kurzzeitmieten.",
      "guestParkingReality": "Tiefgarage mit festen Bewohnerstellplätzen, E-Ladestationen und 24/7 Valet-Service.",
      "soundproofingRating": "STC 55 dB (Akustik-Verbundschiebetüren und massive Trennwände).",
      "elevatorPeakWaitReality": "< 18 Sekunden über 8 niedrige Ebenen.",
      "hiddenOperatingCosts": "Empower-Fernkälte plus ~24,5 AED/sq.ft Servicegebühr — deutlich schlanker als 35+ AED/sq.ft in Hotelresidenzen."
    },
    "fr": {
      "honestVerdict": "Ellington Beach House offre l'un des meilleurs rendements locatifs ajustés au risque du croissant de Palm Jumeirah. Dès ~4,7M AED pour un bien livré clé en main, les acheteurs bénéficient des finitions galerie d'Ellington, d'une plage privée et d'une piscine de 40 m, avec pour seuls compromis une hauteur sous plafond de ~3,15 m et 15–20 min vers Sheikh Zayed Road.",
      "strengths": [
        "Actif livré et prêt à louer : revenus locatifs immédiats sans risque de chantier.",
        "Finitions de référence Ellington Properties (travertin, menuiserie sur mesure) garantissant des loyers élevés.",
        "Ticket d'entrée accessible sur le Croissant (~4,7M+ AED) générant 7,4%–9,1% de rendement brut.",
        "Piscine à débordement de 40 m, plage privée, court de padel, spa et club enfants."
      ],
      "pitfallsAndWeaknesses": [
        "Hauteur sous plafond de 3,15 m inférieure aux 3,6–4,0 m des palais ultra-prime voisins.",
        "15–20 minutes de trajet via le tunnel sous-marin depuis le croissant Est.",
        "Ralentissements le week-end à l'entrée du tronc de Palm Jumeirah."
      ],
      "airbnbHolidayHomesPolicy": "Autorisé sous licence DET et règlement de copropriété, rendant les 1–2 chambres très rentables en location saisonnière hivernale.",
      "guestParkingReality": "Parking souterrain avec places dédiées, bornes EV et voiturier 24h/24.",
      "soundproofingRating": "STC 55 dB (Baies vitrées coulissantes acoustiques et cloisons pleines).",
      "elevatorPeakWaitReality": "< 18 secondes sur 8 niveaux à faible densité.",
      "hiddenOperatingCosts": "Facturation Empower plus ~24,5 AED/sq.ft de charges — nettement inférieur aux 35+ AED/sq.ft des résidences hôtelières."
    },
    "it": {
      "honestVerdict": "Ellington Beach House offre uno dei migliori rendimenti locativi ponderati per il rischio sul Crescent di Palm Jumeirah. A partire da ~4,7M AED per unità già completate, garantisce finiture di pregio Ellington, spiaggia privata e piscina da 40 m senza rischi di cantiere. Compromessi: altezza soffitti ~3,15 m e 15–20 min verso Sheikh Zayed Road.",
      "strengths": [
        "Immobile completato e pronto: rendita immediata e zero rischi di consegna off-plan.",
        "Qualità costruttiva Ellington (travertino, falegnameria su misura, elettrodomestici europei) ai vertici per canoni d'affitto.",
        "Ingresso accessibile sul Crescent (~4,7M+ AED) con rendimenti del 7,4%–9,1% ed elevata liquidità.",
        "Piscina infinity da 40 m, spiaggia privata, campo da padel, spa e area bimbi."
      ],
      "pitfallsAndWeaknesses": [
        "Altezza interna di 3,15 m inferiore rispetto ai 3,6–4,0 m delle ville ultra-prime vicine.",
        "15–20 minuti di guida dall'East Crescent attraverso il tunnel fino alla terraferma.",
        "Traffico nei weekend all'ingresso del tronco di Palm Jumeirah."
      ],
      "airbnbHolidayHomesPolicy": "Consentito selettivamente con licenza DET e linee guida HOA: i tagli 1–2 camere rendono molto negli affitti invernali.",
      "guestParkingReality": "Garage sotterraneo con posti assegnati, colonnine EV e servizio valet h24.",
      "soundproofingRating": "STC 55 dB (Porte scorrevoli acustiche stratificate e pareti in muratura).",
      "elevatorPeakWaitReality": "< 18 secondi su 8 livelli a bassa densità.",
      "hiddenOperatingCosts": "Consumi Empower più ~24,5 AED/sq.ft di spese — ben più contenute dei 35+ AED/sq.ft dei brand alberghieri."
    },
    "tr": {
      "honestVerdict": "Ellington Beach House, Palm Jumeirah Hilali'nde risk-getiri dengesi en güçlü kira getirilerinden birini sunar. 25–60M AED gerektiren ultra lüks kulelerin aksine ~4,7M AED'den başlayan hazır daireleriyle Ellington kalitesi, özel plaj ve 40 m havuz sunar. Ödün verilen noktalar ~3,15 m tavan yüksekliği ve ana karaya 15–20 dakikalık sürüştür.",
      "strengths": [
        "Tamamlanmış hazır varlık: sıfır inşaat riski ve anında kira nakit akışı.",
        "Yüksek kira rakamları sağlayan referans Ellington iç mekan kalitesi (traverten, özel dolaplar).",
        "~4,7M+ AED giriş fiyatıyla %7,4–%9,1 kira getirisi ve güçlü ikinci el likiditesi.",
        "40 m sonsuzluk havuzu, özel kumsal, padel kortu, spa ve çocuk kulübü."
      ],
      "pitfallsAndWeaknesses": [
        "3,15 m net tavan yüksekliği, 50M+ AED ultra lüks komşuların 3,6–4,0 m tavanlarına göre daha düşüktür.",
        "Doğu Hilal'den tünel üzerinden ana karaya 15–20 dakikalık sürüş mesafesi.",
        "Hafta sonu akşamları Palm gövde girişinde trafik yoğunluğu."
      ],
      "airbnbHolidayHomesPolicy": "DET tatil evi lisansı ve site kuralları kapsamında izin verilmekte olup 1–2 yatak odalı üniteler kış sezonunda çok kazançlıdır.",
      "guestParkingReality": "Özel sakin yerleri, EV şarjları ve 7/24 valeli yeraltı otoparkı.",
      "soundproofingRating": "STC 55 dB (Akustik lamine sürme camlar ve dolu duvar bölmeler).",
      "elevatorPeakWaitReality": "8 düşük yoğunluklu katta < 18 saniye.",
      "hiddenOperatingCosts": "Empower soğutma giderleri artı ~24,5 AED/sq.ft aidat — 35+ AED/sq.ft otel rezidanslarına göre oldukça makul."
    },
    "hi": {
      "honestVerdict": "एलिंगटन बीच हाउस पाम जुमेराह के क्रिसेंट पर सबसे बेहतरीन जोखिम-समायोजित किराया प्रतिफल प्रदान करता है। 25M–60M AED वाले टावरों के विपरीत, यह ~4.7M AED से तैयार 1–4 बेडरूम घर, शानदार फिनिशिंग, निजी बीच और 40m पूल देता है। इसकी सीमाएँ ~3.15 मीटर छत की ऊंचाई और मुख्य भूमि तक 15–20 मिनट की ड्राइव हैं।",
      "strengths": [
        "तैयार (Completed) संपत्ति: बिना निर्माण जोखिम के तुरंत किराया आय।",
        "Ellington की प्रीमियम फिनिशिंग (ट्रैवर्टीन, कस्टम कैबिनेटरी) जो उच्चतम किराया दिलाती है।",
        "पाम क्रिसेंट पर सुलभ कीमत (~4.7M+ AED) जिससे 7.4%–9.1% किराया उपज मिलती है।",
        "40m इन्फिनिटी पूल, निजी बीच, पैडल कोर्ट, स्पा और किड्स क्लब।"
      ],
      "pitfallsAndWeaknesses": [
        "3.15 मीटर छत की ऊंचाई पड़ोसी 50M+ AED अल्ट्रा-प्राइम हवेलियों से कम है।",
        "ईस्ट क्रिसेंट से टनल के रास्ते मुख्य दुबई तक 15–20 मिनट की ड्राइव।",
        "सप्ताहांत की शाम को पाम ट्रंक गेटवे पर ट्रैफिक की भीड़।"
      ],
      "airbnbHolidayHomesPolicy": "DET हॉलिडे-होम लाइसेंस और HOA नियमों के तहत अनुमति प्राप्त, जिससे 1–2 BR इकाइयाँ सर्दियों में बेहद लाभदायक हैं।",
      "guestParkingReality": "समर्पित रेजिडेंट बे, EV चार्जर और 24/7 वैले के साथ भूमिगत पार्किंग।",
      "soundproofingRating": "STC 55 dB (एकॉस्टिक लैमिनेटेड स्लाइडिंग दरवाजे और ठोस दीवारें)।",
      "elevatorPeakWaitReality": "8 कम घनत्व वाली मंजिलों पर < 18 सेकंड।",
      "hiddenOperatingCosts": "Empower कूलिंग शुल्क और ~24.5 AED/sq.ft सेवा शुल्क — ब्रांडेड होटल टावरों (35+ AED) से काफी किफायती।"
    },
    "ur": {
      "honestVerdict": "ایلنگٹن بیچ ہاؤس پام جمیرہ کے کریسنٹ پر بہترین رسک ایڈجسٹڈ کرایہ داری منافع فراہم کرتا ہے۔ 25–60 ملین درہم والے ٹاورز کے برعکس، یہ ~4.7 ملین درہم سے تیار 1–4 بیڈروم رہائش گاہیں، ایلنگٹن کی اعلیٰ فنشنگ، نجی ساحل اور 40 میٹر پول پیش کرتا ہے۔ اس کی حدود ~3.15 میٹر چھت کی اونچائی اور شیخ زاید روڈ تک 15–20 منٹ کی ڈرائیو ہیں۔",
      "strengths": [
        "مکمل شدہ تیار اثاثہ: تعمیراتی خطرے کے بغیر فوری کرایہ کی آمدنی۔",
        "ایلنگٹن کی معیاری اندرونی فنشنگ جو مارکیٹ میں سب سے زیادہ کرایہ دلاتی ہے۔",
        "پام کریسنٹ پر ~4.7M+ درہم کی مناسب قیمت، جس سے 7.4%–9.1% منافع اور تیز فروخت ملتی ہے۔",
        "40 میٹر انفینٹی پول، نجی ساحل، پیڈل کورٹ، سپا اور کڈز کلب۔"
      ],
      "pitfallsAndWeaknesses": [
        "3.15 میٹر چھت کی اونچائی قریبی 50M+ درہم محلات (3.6–4.0m) سے کم ہے۔",
        "مشرقی ہلال سے سرنگ کے ذریعے مین لینڈ دبئی تک 15–20 منٹ کی ڈرائیو۔",
        "ویک اینڈ کی شاموں میں پام ٹرنک کے داخلی راستے پر ٹریفک کا دباؤ۔"
      ],
      "airbnbHolidayHomesPolicy": "DET ہالیڈے ہوم لائسنس اور HOA قوانین کے تحت اجازت ہے، جو 1–2 بیڈروم یونٹس کو سردیوں میں انتہائی منافع بخش بناتی ہے۔",
      "guestParkingReality": "مخصوص پارکنگ، EV چارجرز اور 24/7 ویلے کے ساتھ زیر زمین گیراج۔",
      "soundproofingRating": "STC 55 dB (اکوسٹک لیمینیٹڈ سلائیڈنگ دروازے اور مضبوط دیواریں)۔",
      "elevatorPeakWaitReality": "8 کم گنجان منزلوں پر < 18 سیکنڈ۔",
      "hiddenOperatingCosts": "Empower کولنگ بلز اور ~24.5 درہم/مربع فٹ سروس چارجز — ہوٹل برانڈز (35+ درہم) سے کافی کم۔"
    }
  },
  "serenia-living": {
    "en": {
      "honestVerdict": "Serenia Living stands out on Palm Jumeirah as a completed, ultra-prime residential sanctuary offering immediate handover and commanding panoramic views of Burj Al Arab without the 35+ AED/sq.ft hotel-branded service charges. Palma Holding's proven track record from neighboring Serenia Residences translates into strong build quality, an 88-meter beachfront infinity pool, and high corporate/family tenant demand. Buyers should weigh the 7.5M+ AED entry price and the 15-minute drive via the Crescent tunnel to reach Sheikh Zayed Road.",
      "strengths": [
        "Completed ready asset (late 2025 handover) eliminating off-plan construction risk.",
        "Panoramic sightlines toward Burj Al Arab, Jumeirah coastline, and Dubai Marina.",
        "88-meter infinity pool, private sandy beach, wellness spa, and 10,000+ sq.ft fitness club.",
        "Leaner ~26 AED/sq.ft service charges compared to hotel-managed Crescent neighbours."
      ],
      "pitfallsAndWeaknesses": [
        "High entry ticket (~7.5M+ AED) for 2-bedroom layouts, scaling above 30M AED for Sky Mansions.",
        "Weekend congestion at the Palm Trunk gateway and sub-sea tunnel.",
        "Car-dependent Crescent location with limited walkable external retail."
      ],
      "airbnbHolidayHomesPolicy": "Strictly regulated under HOA residential guidelines; primarily oriented toward long-term luxury leases and owner-occupiers.",
      "guestParkingReality": "Subterranean podium parking with dedicated resident bays, EV chargers, and 24/7 valet.",
      "soundproofingRating": "STC 56 dB (Marine-grade double-laminated acoustic curtain wall).",
      "elevatorPeakWaitReality": "< 18 seconds across 4 dedicated tower cores.",
      "hiddenOperatingCosts": "Empower district cooling consumption charges plus ~26 AED/sq.ft service charges maintaining the 88m pool and private beach."
    },
    "ru": {
      "honestVerdict": "Serenia Living — один из лучших готовых ультрапрайм-кластеров на Palm Jumeirah с прямым видом на Бурдж-Аль-Араб и без завышенных отельных сборов (35+ AED/кв. фут). Проверенная репутация Palma Holding, 88-метровый инфинити-бассейн и собственный пляж обеспечивают стабильный спрос со стороны состоятельных семей и корпоративных арендаторов. Из компромиссов — порог входа от ~7.5 млн AED и 15 минут езды до Sheikh Zayed Road.",
      "strengths": [
        "Готовый сданный комплекс (конец 2025 г.) без строительных рисков.",
        "Панорамный вид на Бурдж-Аль-Араб, побережье Джумейры и Дубай Марину.",
        "88-метровый инфинити-бассейн, частный белый пляж, спа и фитнес-клуб.",
        "Сбалансированный сервисный сбор (~26 AED/кв. фут) ниже отельных комплексов."
      ],
      "pitfallsAndWeaknesses": [
        "Высокий порог входа (~7.5+ млн AED) и 30+ млн AED за Sky Mansions.",
        "Выходные пробки на въезде на ствол Пальмы и в подводном туннеле.",
        "Зависимость от автомобиля из-за удалённости от внешней торговой инфраструктуры."
      ],
      "airbnbHolidayHomesPolicy": "Строго регламентировано уставом HOA; основной фокус на долгосрочной аренде и собственниках.",
      "guestParkingReality": "Подземный паркинг подиума с закреплёнными местами, зарядками EV и круглосуточным валетом.",
      "soundproofingRating": "STC 56 дБ (Двойной ламинированный морской стеклопакет).",
      "elevatorPeakWaitReality": "Менее 18 секунд в 4 выделенных лифтовых ядрах.",
      "hiddenOperatingCosts": "Счета Empower за охлаждение + ~26 AED/кв. фут за содержание 88-метрового бассейна и пляжа."
    },
    "ar": {
      "honestVerdict": "يبرز مشروع Serenia Living كمجمع سكني مكتمل فائق الفخامة على نخلة جميرا بإطلالات مباشرة على برج العرب ورسوم خدمة متوازنة (~26 درهماً/قدم مربع) مقارنة بالمشاريع الفندقية، مع مسبح 88 متراً وشاطئ خاص، مع مراعاة سعر الدخول (~7.5 مليون درهم فأكثر) ومسافة 15 دقيقة إلى شارع الشيخ زايد.",
      "strengths": [
        "مشروع مكتمل وجاهز للتسليم الفوري دون مخاطر قيد الإنشاء.",
        "إطلالات بانورامية على برج العرب وساحل جميرا ودبي مارينا.",
        "مسبح إنفينيتي بطول 88 متراً، شاطئ خاص، وسبا ونادٍ رياضي.",
        "رسوم خدمة معتدلة (~26 درهماً/قدم مربع) مقارنة بالمنتجعات الفندقية."
      ],
      "pitfallsAndWeaknesses": [
        "سعر دخول مرتفع (~7.5+ مليون درهم).",
        "ازدحام عطلة نهاية الأسبوع عند مدخل النخلة والنفق.",
        "الاعتماد على السيارة للتنقل الخارجي."
      ],
      "airbnbHolidayHomesPolicy": "تخضع لضوابط صارمة من جمعية الملاك؛ موجهة أساساً للإيجار طويل الأجل والملاك.",
      "guestParkingReality": "مواقف سفلية مخصصة مع شواحن EV وخدمة صف سيارات 24/7.",
      "soundproofingRating": "STC 56 ديسيبل (زجاج بحري مزدوج عازل للصوت).",
      "elevatorPeakWaitReality": "أقل من 18 ثانية عبر 4 أنوية مصاعد مخصصة.",
      "hiddenOperatingCosts": "فواتير تبريد إمباور ورسوم ~26 درهماً/قدم مربع لصيانة المسبح والشاطئ."
    },
    "zh": {
      "honestVerdict": "Serenia Living 作为朱美拉棕榈岛已竣工的超奢现房集群，兼具直面帆船酒店的绝佳视野与相对合理的物业费（约26 AED/平方英尺，显著低于35+ AED的酒店托管项目）。88米海景无边泳池与私属沙滩吸引大量高端家庭租客，买家需考量750万迪拉姆起的门槛及约15分钟前往主干道的车程。",
      "strengths": [
        "已竣工现房资产，彻底消除期房交付风险。",
        "直面帆船酒店、朱美拉海岸线与迪拜码头全景。",
        "配备88米无边泳池、私人白沙滩、水疗中心及大型健身俱乐部。",
        "约26 AED/平方英尺物业费较同环线酒店住宅更具性价比。"
      ],
      "pitfallsAndWeaknesses": [
        "两居室起步约750万迪拉姆，Sky Mansions超3000万迪拉姆。",
        "周末棕榈岛主干道与海底隧道出入口车流较为集中。",
        "新月环位置依赖私家车出行，步行商业配套有限。"
      ],
      "airbnbHolidayHomesPolicy": "受业主协会严格规范，主要面向长期高端租赁与自住业主。",
      "guestParkingReality": "地下裙楼车库配备专属车位、充电桩及24小时代客泊车。",
      "soundproofingRating": "STC 56 dB（海洋级双层夹胶隔音幕墙）。",
      "elevatorPeakWaitReality": "四栋独立电梯核，候梯时间少于18秒。",
      "hiddenOperatingCosts": "Empower集中供冷账单及约26 AED/平方英尺物业费（涵盖88米泳池与私属沙滩养护）。"
    },
    "de": {
      "honestVerdict": "Serenia Living überzeugt auf Palm Jumeirah als bezugsfertiges Ultra-Prime-Ensemble mit Burj-Al-Arab-Blick und moderateren Servicegebühren (~26 AED/sq.ft) als Hotelmarken. 88-m-Pool und Privatstrand sichern starke Mietnachfrage; zu beachten sind ~7,5 Mio. AED Einstiegspreis und 15 Min. Fahrt zur Sheikh Zayed Road.",
      "strengths": [
        "Bezugsfertiges Objekt ohne Baurisiko.",
        "Direkter Blick auf Burj Al Arab, Jumeirah-Küste und Dubai Marina.",
        "88-Meter-Infinity-Pool, Privatstrand, Spa und Fitnessclub.",
        "Schlankere ~26 AED/sq.ft Gebühr gegenüber Hotelresidenzen."
      ],
      "pitfallsAndWeaknesses": [
        "Hoher Einstiegspreis (~7,5+ Mio. AED).",
        "Wochenendverkehr am Palm-Trunk-Tunnel.",
        "Autoabhängige Lage auf dem Crescent."
      ],
      "airbnbHolidayHomesPolicy": "Streng durch HOA geregelt; primär für Langzeitmieten und Eigennutzer.",
      "guestParkingReality": "Tiefgarage mit festen Stellplätzen, E-Ladestationen und 24/7 Valet.",
      "soundproofingRating": "STC 56 dB (Marine-Doppelverbundverglasung).",
      "elevatorPeakWaitReality": "< 18 Sekunden über 4 Turmkerne.",
      "hiddenOperatingCosts": "Empower-Fernkälte plus ~26 AED/sq.ft für 88-m-Pool und Privatstrand."
    },
    "fr": {
      "honestVerdict": "Serenia Living se distingue comme un complexe achevé ultra-prime offrant vue sur le Burj Al Arab et des charges plus modérées (~26 AED/sq.ft) que les résidences hôtelières. Piscine de 88 m et plage privée soutiennent la demande locative ; ticket d'entrée dès ~7,5M AED.",
      "strengths": [
        "Actif livré et prêt, sans risque de construction.",
        "Vues directes sur le Burj Al Arab, la côte et Dubai Marina.",
        "Piscine de 88 m, plage privée, spa et salle de sport.",
        "Charges maîtrisées (~26 AED/sq.ft) face aux hôtels voisins."
      ],
      "pitfallsAndWeaknesses": [
        "Ticket d'entrée élevé (~7,5M+ AED).",
        "Ralentissements le week-end au tunnel du Tronc.",
        "Dépendance à la voiture sur le Croissant."
      ],
      "airbnbHolidayHomesPolicy": "Strictement encadré par la copropriété ; orienté baux longue durée et propriétaires.",
      "guestParkingReality": "Parking souterrain avec places dédiées, bornes EV et voiturier 24h/24.",
      "soundproofingRating": "STC 56 dB (Double vitrage acoustique marin).",
      "elevatorPeakWaitReality": "< 18 secondes sur 4 noyaux dédiés.",
      "hiddenOperatingCosts": "Empower plus ~26 AED/sq.ft pour la piscine de 88 m et la plage privée."
    },
    "it": {
      "honestVerdict": "Serenia Living è un complesso completato ultra-prime con vista sul Burj Al Arab e spese più contenute (~26 AED/sq.ft) rispetto ai brand alberghieri. Piscina da 88 m e spiaggia privata garantiscono forte domanda; ingresso da ~7,5M AED.",
      "strengths": [
        "Immobile completato e pronto senza rischi di cantiere.",
        "Viste panoramiche su Burj Al Arab e Dubai Marina.",
        "Piscina infinity da 88 m, spiaggia privata e spa.",
        "Oneri più snelli (~26 AED/sq.ft) rispetto agli hotel vicini."
      ],
      "pitfallsAndWeaknesses": [
        "Prezzo d'ingresso elevato (~7,5M+ AED).",
        "Traffico nei weekend al tunnel di Palm Jumeirah.",
        "Posizione dipendente dall'auto."
      ],
      "airbnbHolidayHomesPolicy": "Regolamentato dal regolamento HOA; orientato a locazioni lunghe e residenti.",
      "guestParkingReality": "Garage sotterraneo con posti dedicati, colonnine EV e valet h24.",
      "soundproofingRating": "STC 56 dB (Vetri acustici marini doppi).",
      "elevatorPeakWaitReality": "< 18 secondi su 4 nuclei ascensori.",
      "hiddenOperatingCosts": "Consumi Empower più ~26 AED/sq.ft per piscina da 88 m e spiaggia."
    },
    "tr": {
      "honestVerdict": "Serenia Living, Palm Jumeirah'da Burj Al Arab manzaralı, tamamlanmış ve otel markalarına göre daha makul aidatlı (~26 AED/sq.ft) bir ultra lüks projedir. 88 m havuz ve özel plaj yüksek talep yaratır; giriş ~7,5M AED'den başlar.",
      "strengths": [
        "Teslim edilmiş hazır proje, sıfır inşaat riski.",
        "Burj Al Arab ve Dubai Marina'ya doğrudan panoramik bakış.",
        "88 m sonsuzluk havuzu, özel plaj ve spa.",
        "Otel rezidanslarına kıyasla daha düşük ~26 AED/sq.ft aidat."
      ],
      "pitfallsAndWeaknesses": [
        "Yüksek giriş bütçesi (~7,5M+ AED).",
        "Hafta sonu Palm tünelinde trafik yoğunluğu.",
        "Araç bağımlı Hilal konumu."
      ],
      "airbnbHolidayHomesPolicy": "Site yönetimi kurallarıyla sınırlandırılmış; ağırlıklı uzun dönem kiralama.",
      "guestParkingReality": "Özel yerler, EV şarjı ve 7/24 valeli yeraltı otoparkı.",
      "soundproofingRating": "STC 56 dB (Çift katmanlı marine akustik cam).",
      "elevatorPeakWaitReality": "4 ayrı çekirdekte < 18 saniye.",
      "hiddenOperatingCosts": "Empower giderleri artı 88 m havuz ve plaj için ~26 AED/sq.ft aidat."
    },
    "hi": {
      "honestVerdict": "सेरेनिया लिविंग पाम जुमेराह पर बुर्ज अल अरब के नज़ारों और ~26 AED/sq.ft के संतुलित शुल्क के साथ एक तैयार अल्ट्रा-प्राइम प्रोजेक्ट है। 88m पूल और निजी बीच मजबूत किराया मांग देते हैं; शुरुआती कीमत ~7.5M+ AED है।",
      "strengths": [
        "तैयार (Completed) संपत्ति, शून्य निर्माण जोखिम।",
        "बुर्ज अल अरब और दुबई मरीना के सीधे पैनोरमिक दृश्य।",
        "88-मीटर इन्फिनिटी पूल, निजी बीच और वेलनेस स्पा।",
        "होटल-ब्रांडेड पड़ोसियों की तुलना में कम (~26 AED/sq.ft) सेवा शुल्क।"
      ],
      "pitfallsAndWeaknesses": [
        "उच्च शुरुआती कीमत (~7.5M+ AED)।",
        "सप्ताहांत में पाम टनल पर ट्रैफिक।",
        "कार-निर्भर क्रिसेंट स्थान।"
      ],
      "airbnbHolidayHomesPolicy": "HOA नियमों के तहत नियंत्रित; मुख्य रूप से दीर्घकालिक पट्टों और मालिकों के लिए।",
      "guestParkingReality": "समर्पित बे, EV चार्जर और 24/7 वैले के साथ भूमिगत पार्किंग।",
      "soundproofingRating": "STC 56 dB (मरीन डबल-लैमिनेटेड एकॉस्टिक ग्लास)।",
      "elevatorPeakWaitReality": "4 समर्पित कोर में < 18 सेकंड।",
      "hiddenOperatingCosts": "Empower कूलिंग और 88m पूल व बीच के लिए ~26 AED/sq.ft शुल्क।"
    },
    "ur": {
      "honestVerdict": "سیرینیا لیونگ پام جمیرہ پر برج العرب کے نظاروں اور ~26 درہم/مربع فٹ کے متوازن چارجز کے ساتھ ایک مکمل شدہ الٹرا پرائم پراجیکٹ ہے۔ 88 میٹر پول اور نجی ساحل مضبوط کرایہ کی طلب پیدا کرتے ہیں؛ شروعاتی قیمت ~7.5M+ درہم ہے۔",
      "strengths": [
        "مکمل شدہ تیار اثاثہ، تعمیراتی خطرے سے پاک۔",
        "برج العرب اور دبئی مرینا کے براہ راست نظارے۔",
        "88 میٹر انفینٹی پول، نجی ساحل اور ویلنیس سپا۔",
        "ہوٹل برانڈز کے مقابلے میں کم (~26 درہم/مربع فٹ) سروس چارجز۔"
      ],
      "pitfallsAndWeaknesses": [
        "بلند ابتدائی قیمت (~7.5M+ درہم)۔",
        "ویک اینڈ پر پام ٹنل میں ٹریفک۔",
        "گاڑی پر منحصر لوکیشن۔"
      ],
      "airbnbHolidayHomesPolicy": "HOA قوانین کے تحت سختی سے منظم؛ بنیادی طور پر طویل مدتی کرایہ داروں اور مالکان کے لیے۔",
      "guestParkingReality": "مخصوص پارکنگ، EV چارجرز اور 24/7 ویلے کے ساتھ زیر زمین گیراج۔",
      "soundproofingRating": "STC 56 dB (میرین ڈبل لیمینیٹڈ اکوسٹک گلاس)۔",
      "elevatorPeakWaitReality": "4 مخصوص لفٹ کورز میں < 18 سیکنڈ۔",
      "hiddenOperatingCosts": "Empower کولنگ اور 88 میٹر پول و ساحل کے لیے ~26 درہم/مربع فٹ فیس۔"
    }
  },
  "jw-marriott-marquis": {
    "en": {
      "honestVerdict": "JW Marriott Marquis is an institutional hospitality icon rather than a strata-titled residential investment. Its twin 355-meter spires anchor Business Bay's southern skyline and deliver consistently high corporate/MICE occupancy year-round thanks to 1,608 keys, 8,000 sq.m of event space, and proximity to DIFC and Downtown. Guests and visitors should note that ground-level Sheikh Zayed Road access experiences heavy evening rush-hour congestion.",
      "strengths": [
        "Iconic 355m twin-tower silhouette—one of the tallest hotels on Earth.",
        "Unmatched MICE and corporate hospitality scale (1,608 rooms, 12+ restaurants, Saray Spa).",
        "Prime Business Bay location bridging Sheikh Zayed Road, Dubai Water Canal, and Downtown."
      ],
      "pitfallsAndWeaknesses": [
        "Institutional Emirates Group asset—not available for individual strata residential purchase.",
        "Heavy evening traffic congestion on Business Bay feeder roads and Sheikh Zayed Road exits.",
        "2012–2013 construction vintage requires ongoing interior/MEP refurbishment cycles."
      ],
      "airbnbHolidayHomesPolicy": "Full-service five-star hotel operated by Marriott International (not strata residential).",
      "guestParkingReality": "Multi-level podium and subterranean parking with 1,000+ bays and 24/7 hotel valet.",
      "soundproofingRating": "STC 54 dB (Acoustic double-glazed curtain wall).",
      "elevatorPeakWaitReality": "< 28 seconds across 32 high-speed elevators.",
      "hiddenOperatingCosts": "Empower district cooling and institutional five-star hotel OPEX."
    },
    "ru": {
      "honestVerdict": "JW Marriott Marquis — институциональный гостиничный гигант, а не объект для поштучной покупки квартир. Башни-близнецы 355 м доминируют на южном горизонте Business Bay и держат стабильно высокую загрузку за счёт 1 608 номеров, конгресс-центра на 8 000 кв. м и близости к DIFC. Из минусов — плотные вечерние пробки на съездах с Sheikh Zayed Road.",
      "strengths": [
        "Знаковый силуэт башен-близнецов высотой 355 м — один из самых высоких отелей мира.",
        "Колоссальный масштаб MICE и делового туризма (1 608 номеров, 12+ ресторанов, Saray Spa).",
        "Ключевая локация в Business Bay между Sheikh Zayed Road, каналом и Даунтауном."
      ],
      "pitfallsAndWeaknesses": [
        "Единый актив Emirates Group — апартаменты не продаются в частную собственность (strata).",
        "Серьёзные вечерние пробки на подъездных дорогах Business Bay и развязках E11.",
        "Постройка 2012–2013 годов требует регулярного обновления номеров и инженерных систем."
      ],
      "airbnbHolidayHomesPolicy": "Полносервисный 5★ отель под управлением Marriott International (не жилой фонд).",
      "guestParkingReality": "Многоуровневый подиум и подземный паркинг на 1 000+ мест с круглосуточным валетом.",
      "soundproofingRating": "STC 54 дБ (Акустический двойной витражный стеклопакет).",
      "elevatorPeakWaitReality": "Менее 28 секунд на 32 скоростных лифтах.",
      "hiddenOperatingCosts": "Охлаждение Empower и институциональные расходы 5★ отеля."
    },
    "ar": {
      "honestVerdict": "يعد JW Marriott Marquis أيقونة فندقية مؤسسية وليس مشروعاً سكنياً للتملك الفردي، ويحقق إشغالاً قوياً بفضل 1,608 غرف وموقع Business Bay، مع ازدحام مروري مسائي عند مخارج شارع الشيخ زايد.",
      "strengths": [
        "برجان توأمان بارتفاع 355 م.",
        "سعة ضخمة للمؤتمرات (1,608 غرف و12+ مطعماً).",
        "موقع محوري على قناة دبي وشارع الشيخ زايد."
      ],
      "pitfallsAndWeaknesses": [
        "أصل مملوك لمجموعة الإمارات (غير متاح للتملك السكني الفردي).",
        "ازدحام مروري مسائي على مداخل الخليج التجاري.",
        "تاريخ بناء 2012–2013 يتطلب تحديثاً دورياً."
      ],
      "airbnbHolidayHomesPolicy": "فندق 5 نجوم تديره ماريوت الدولية.",
      "guestParkingReality": "مواقف متعددة الطوابق تتسع لأكثر من 1,000 سيارة مع خدمة صف 24/7.",
      "soundproofingRating": "STC 54 ديسيبل",
      "elevatorPeakWaitReality": "أقل من 28 ثانية عبر 32 مصعداً سريعاً.",
      "hiddenOperatingCosts": "تبريد إمباور وتكاليف تشغيل فندق 5 نجوم."
    },
    "zh": {
      "honestVerdict": "JW万豪侯爵酒店为阿联酋航空集团持有的机构级地标酒店资产，非散售住宅。355米双子塔凭借1,608间客房与大型会议空间保持极高入住率，晚高峰周边道路较为拥堵。",
      "strengths": [
        "355米标志性双子塔轮廓。",
        "1,608间客房与12+餐厅的顶级会展规模。",
        "紧邻谢赫扎耶德路、水运河与DIFC的商务港核心位置。"
      ],
      "pitfallsAndWeaknesses": [
        "机构整体持有资产，不对外散售住宅产权。",
        "晚高峰商务港出口与E11主干道车流密集。",
        "2012–2013年建成需定期进行机电与室内翻新。"
      ],
      "airbnbHolidayHomesPolicy": "万豪国际运营的全服务五星级酒店。",
      "guestParkingReality": "1,000+车位多层地下与裙楼车库配24小时代客泊车。",
      "soundproofingRating": "STC 54 dB",
      "elevatorPeakWaitReality": "32部高速电梯候梯少于28秒。",
      "hiddenOperatingCosts": "Empower集中供冷及五星级酒店运营成本。"
    },
    "de": {
      "honestVerdict": "Das JW Marriott Marquis ist eine institutionelle Hotel-Ikone der Emirates Group mit 1.608 Zimmern und starker MICE-Auslastung in Business Bay; kein Einzelwohnungsverkauf.",
      "strengths": [
        "Ikonische 355-m-Zwillingstürme.",
        "1.608 Zimmer, 12+ Restaurants und 8.000 m² Eventfläche.",
        "Top-Lage an Sheikh Zayed Road und Dubai Water Canal."
      ],
      "pitfallsAndWeaknesses": [
        "Kein Strata-Wohneigentum verfügbar.",
        "Abendstau an den Business-Bay-Ausfahrten.",
        "Baujahr 2012–2013 erfordert laufende Modernisierung."
      ],
      "airbnbHolidayHomesPolicy": "Vollservice-5-Sterne-Hotel unter Marriott-Leitung.",
      "guestParkingReality": "1.000+ Stellplätze mit 24/7 Valet.",
      "soundproofingRating": "STC 54 dB",
      "elevatorPeakWaitReality": "< 28 Sekunden über 32 Aufzüge.",
      "hiddenOperatingCosts": "Empower-Fernkälte und Hotel-OPEX."
    },
    "fr": {
      "honestVerdict": "Le JW Marriott Marquis est une icône hôtelière institutionnelle (1 608 clés) au cœur de Business Bay, non destinée à la vente résidentielle par lots.",
      "strengths": [
        "Tours jumelles emblématiques de 355 m.",
        "Capacité MICE exceptionnelle et 12+ restaurants.",
        "Emplacement stratégique sur Sheikh Zayed Road et le canal."
      ],
      "pitfallsAndWeaknesses": [
        "Actif institutionnel Emirates Group non vendu en lots.",
        "Embouteillages aux heures de pointe sur Business Bay.",
        "Rénovations périodiques nécessaires (2012–2013)."
      ],
      "airbnbHolidayHomesPolicy": "Hôtel 5 étoiles géré par Marriott International.",
      "guestParkingReality": "Plus de 1 000 places avec voiturier 24h/24.",
      "soundproofingRating": "STC 54 dB",
      "elevatorPeakWaitReality": "< 28 secondes via 32 ascenseurs.",
      "hiddenOperatingCosts": "Refroidissement Empower et OPEX hôtelier."
    },
    "it": {
      "honestVerdict": "Il JW Marriott Marquis è un'icona alberghiera istituzionale da 1.608 camere a Business Bay con forte domanda corporate, non disponibile per acquisto residenziale singolo.",
      "strengths": [
        "Torri gemelle iconiche da 355 m.",
        "1.608 camere, 12+ ristoranti e ampi spazi MICE.",
        "Posizione strategica su Sheikh Zayed Road e canale."
      ],
      "pitfallsAndWeaknesses": [
        "Asset istituzionale non frazionato.",
        "Traffico serale intenso a Business Bay.",
        "Richiede cicli di ammodernamento (2012–2013)."
      ],
      "airbnbHolidayHomesPolicy": "Hotel 5 stelle gestito da Marriott International.",
      "guestParkingReality": "Oltre 1.000 posti auto con valet h24.",
      "soundproofingRating": "STC 54 dB",
      "elevatorPeakWaitReality": "< 28 secondi su 32 ascensori.",
      "hiddenOperatingCosts": "Empower e costi operativi hotel 5 stelle."
    },
    "tr": {
      "honestVerdict": "JW Marriott Marquis, Business Bay'de 1.608 odalı kurumsal bir otel simgesidir; bireysel konut satışına açık değildir.",
      "strengths": [
        "355 m ikonik ikiz kuleler.",
        "1.608 oda ve 12+ restoran ile dev MICE kapasitesi.",
        "Sheikh Zayed Road ve Kanal üzerinde merkezi konum."
      ],
      "pitfallsAndWeaknesses": [
        "Kurumsal Emirates Group varlığı (bireysel tapulu konut değil).",
        "Akşam saatlerinde Business Bay trafik yoğunluğu.",
        "2012–2013 yapısı periyodik yenileme gerektirir."
      ],
      "airbnbHolidayHomesPolicy": "Marriott International tarafından işletilen 5 yıldızlı otel.",
      "guestParkingReality": "1.000+ araçlık otopark ve 7/24 vale.",
      "soundproofingRating": "STC 54 dB",
      "elevatorPeakWaitReality": "32 asansörde < 28 saniye.",
      "hiddenOperatingCosts": "Empower ve 5 yıldızlı otel işletme giderleri."
    },
    "hi": {
      "honestVerdict": "JW Marriott Marquis बिजनेस बे में 1,608 कमरों वाला एक संस्थागत 5-स्टार होटल आइकन है (व्यक्तिगत आवासीय बिक्री के लिए नहीं)।",
      "strengths": [
        "355 मी के प्रतिष्ठित जुड़वां टावर।",
        "1,608 कमरे, 12+ रेस्तरां और विशाल MICE सुविधा।",
        "शेख जायद रोड और दुबई कैनाल पर प्रमुख स्थान।"
      ],
      "pitfallsAndWeaknesses": [
        "व्यक्तिगत आवासीय खरीद के लिए उपलब्ध नहीं।",
        "शाम के व्यस्त समय में बिजनेस बे में भारी ट्रैफिक।",
        "2012–2013 निर्माण के कारण समय-समय पर नवीनीकरण।"
      ],
      "airbnbHolidayHomesPolicy": "Marriott International द्वारा संचालित पूर्ण-सेवा 5-स्टार होटल।",
      "guestParkingReality": "1,000+ पार्किंग बे और 24/7 होटल वैले।",
      "soundproofingRating": "STC 54 dB",
      "elevatorPeakWaitReality": "32 हाई-स्पीड लिफ्ट में < 28 सेकंड।",
      "hiddenOperatingCosts": "Empower कूलिंग और 5-स्टार होटल OPEX।"
    },
    "ur": {
      "honestVerdict": "جے ڈبلیو میریٹ مارکوئس بزنس بے میں 1,608 کمروں پر مشتمل ایک ادارہ جاتی 5 اسٹار ہوٹل آئیکن ہے (انفرادی رہائشی خریداری کے لیے نہیں)۔",
      "strengths": [
        "355 میٹر بلند جڑواں ٹاورز۔",
        "1,608 کمرے، 12+ ریسٹورنٹس اور وسیع MICE سہولیات۔",
        "شیخ زاید روڈ اور دبئی کینال پر مرکزی مقام۔"
      ],
      "pitfallsAndWeaknesses": [
        "انفرادی رہائشی ملکیت کے لیے دستیاب نہیں۔",
        "شام کے رش کے اوقات میں بزنس بے میں شدید ٹریفک۔",
        "2012–2013 کی تعمیر کو وقتاً فوقتاً تجدید کی ضرورت۔"
      ],
      "airbnbHolidayHomesPolicy": "Marriott International کے زیر انتظام 5 اسٹار ہوٹل۔",
      "guestParkingReality": "1,000+ پارکنگ بے اور 24/7 ہوٹل ویلے۔",
      "soundproofingRating": "STC 54 dB",
      "elevatorPeakWaitReality": "32 تیز رفتار لفٹس میں < 28 سیکنڈ۔",
      "hiddenOperatingCosts": "Empower کولنگ اور 5 اسٹار ہوٹل آپریشنل اخراجات۔"
    }
  }
};
