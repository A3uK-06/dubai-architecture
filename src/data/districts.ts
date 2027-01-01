export interface DistrictSubZone {
  name: string;
  character: string;
  pricePerSqFtAed: string;
  bestFor: string;
}

export interface DistrictTransitAnalysis {
  highwayAccess: string;
  rushHourBottleneck: string;
  publicTransit: string;
  walkabilityScore: "High (Pedestrian Boulevards)" | "Moderate (Within clusters only)" | "Car-Dependent" | string;
}

export interface DistrictInfrastructureAudit {
  chillerType: string;
  stormwaterResilience: string;
  serviceChargeRangeAed: string;
  occupancyRate: string;
  targetTenantProfile: string;
}

export interface District {
  id: string;
  slug: string;
  name: string;
  developer: string;
  overview: string;
  urbanConcept: string;
  keyLandmarks: string[];
  averageRoi: string;
  iconicTowersCount: number;
  description: string;
  subZones: DistrictSubZone[];
  transitAnalysis: DistrictTransitAnalysis;
  infrastructureAudit: DistrictInfrastructureAudit;
  investmentPros: string[];
  investmentRisks: string[];
  image: string;
}

export const DISTRICTS: District[] = [
  {
    id: "downtown-dubai",
    slug: "downtown-dubai",
    image: "/images/districts/downtown-dubai.webp",
    name: "Downtown Dubai",
    developer: "Emaar Properties",
    overview:
      "The prestigious epicenter of modern Dubai, master-planned around the 500-acre Burj Complex. The undisputed global focal point for prime capital preservation and trophy skyscraper ownership.",
    urbanConcept:
      "Engineered by Emaar as a high-density, pedestrian-scaled superblock. Radial urban geometry emanates from the 30-acre artificial Burj Lake. Ringed by the 3.5 km Mohammed Bin Rashid Boulevard, the masterplan integrates 30,000 residences with global retail (Dubai Mall) and performing arts (Dubai Opera), achieving unprecedented urban density while preserving panoramic sightlines to Burj Khalifa.",
    keyLandmarks: [
      "Burj Khalifa (828 m)",
      "Dubai Opera (Janus Rostock / Atkins)",
      "Dubai Mall & Lake Promenade",
      "Address Downtown & Address Sky View",
      "Baccarat Residences (Studio Libeskind)",
      "Il Primo (Opera District)",
    ],
    averageRoi: "6.5% - 7.8%",
    iconicTowersCount: 32,
    description:
      "Downtown Dubai commands the highest prestige premium in the Middle East. While gross rental yields sit slightly below secondary districts, capital liquidity is peerless: trophy assets on the Boulevard and in the Opera District trade with instant liquidity among international UHNW families, sustaining consistent value appreciation.",
    subZones: [
      {
        name: "Opera District",
        character: "Cultural ultra-prime enclaves with direct fountains and Burj vistas; low supply, expansive floorplates.",
        pricePerSqFtAed: "3,800 - 6,500 AED/sq.ft",
        bestFor: "Generational wealth preservation and ultra-luxury owner-occupiers.",
      },
      {
        name: "MBR Boulevard Ring",
        character: "Vibrant pedestrian strip lined with high-end dining, boutique hotels, and Emaar mid-to-high rises.",
        pricePerSqFtAed: "2,400 - 3,500 AED/sq.ft",
        bestFor: "Short-term luxury holiday lets (Airbnb) with maximum year-round occupancy.",
      },
      {
        name: "Old Town & South Ridge",
        character: "Low-rise traditional Arabic vernacular architecture and quieter residential towers south of the lake.",
        pricePerSqFtAed: "1,900 - 2,600 AED/sq.ft",
        bestFor: "Long-term corporate family rentals seeking quietness within walking distance to Downtown.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Direct access to Sheikh Zayed Road (E11), Financial Centre Road (D71), and Al Asayel Street.",
      rushHourBottleneck: "Heavy congestion on Financial Centre Road flyovers and Dubai Mall parking approach ramps between 18:00 and 21:00.",
      publicTransit: "Burj Khalifa / Dubai Mall Metro Station (Red Line) with an 820m air-conditioned travellator direct to the mall.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "Empower District Cooling (Mandatory; consumption billed to tenants or owners).",
      stormwaterResilience: "High: Underground gravity-fed stormwater culverts connected directly to Dubai Water Canal.",
      serviceChargeRangeAed: "22 - 58 AED / sq.ft (Burj Khalifa: ~55 AED/sq.ft; Emaar standard: ~24 AED/sq.ft).",
      occupancyRate: "93% - 96% sustained annual average.",
      targetTenantProfile: "C-suite executives, financial directors, international holidaymakers, and ultra-high-net-worth individuals.",
    },
    investmentPros: [
      "Globally recognized trophy brand ensuring swift exit liquidity in any market cycle.",
      "Strict geographic containment: zero remaining greenfield land plots around the lake.",
      "Exceptionally resilient short-term holiday rental demand fueled by Dubai Mall visitors.",
    ],
    investmentRisks: [
      "Elevated service charges (up to 55+ AED/sq.ft in landmark towers) erode net yields for passive investors.",
      "Weekend traffic bottlenecks around Mohammed Bin Rashid Boulevard during fountain shows.",
    ],
  },
  {
    id: "dubai-marina",
    slug: "dubai-marina",
    image: "/images/districts/dubai-marina.webp",
    name: "Dubai Marina",
    developer: "Emaar Properties / Multiple Private Developers",
    overview:
      "The world's largest purpose-built man-made marina canal city. Over 200 residential skyscrapers clustered along a 3.5 km turquoise waterway accommodating 500+ luxury berths.",
    urbanConcept:
      "Excavated from coastal desert and flooded with Arabian Gulf seawater in 2003, Dubai Marina is an engineering marvel designed by HOK Canada. The urban canyon is flanked by a 7 km continuous pedestrian promenade (Marina Walk). High-density supertall residential clusters are organized along two parallel relief arteries: Al Marsa Street and Marina Promenade.",
    keyLandmarks: [
      "Six Senses Residences (517 m, world's tallest residential tower)",
      "Cayan Tower (306 m, 90° helical twist)",
      "Marina 101 (425 m, second tallest in Dubai)",
      "Princess Tower (413 m)",
      "Dubai Marina Mall & Pier 7",
      "Address Dubai Marina (JW Marriott Marina)",
    ],
    averageRoi: "7.4% - 9.0%",
    iconicTowersCount: 42,
    description:
      "Dubai Marina represents the beating heart of Dubai's vertical expat lifestyle. Its dual rental market (long-term multinational corporate tenants + holiday home tourists attracted by JBR beach connectivity) creates the deepest and most resilient tenant pool in the emirate.",
    subZones: [
      {
        name: "Tallest Block / North Marina",
        character: "The hyper-dense cluster of 300m+ supertalls (Cayan, Princess, 101, Torch) near Marina Gate.",
        pricePerSqFtAed: "1,600 - 2,800 AED/sq.ft",
        bestFor: "Young professionals, nightlife, and high-turnover short-term rentals.",
      },
      {
        name: "South Marina & Promenade",
        character: "Mature Emaar original towers (Marina Promenades, Al Majara) with wider water frontages.",
        pricePerSqFtAed: "1,900 - 3,200 AED/sq.ft",
        bestFor: "Long-term family stability and lower building maintenance issues.",
      },
      {
        name: "Marina Gate & Yacht Club Enclave",
        character: "Prime waterfront plots commanding the highest square-foot rates in the entire district.",
        pricePerSqFtAed: "2,600 - 4,200 AED/sq.ft",
        bestFor: "Premium capital appreciation and luxury waterfront duplexes.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Direct interchanges with Sheikh Zayed Road (Interchange 5 & 5A) and King Salman Bin Abdulaziz Al Saud St.",
      rushHourBottleneck: "Al Seba Street exit and JBR cross-bridges suffer severe evening gridlock; single-lane exits to SZR.",
      publicTransit: "Two Dubai Metro stations (Sobha Realty & DMCC) fully integrated with the Dubai Tram network circulating through Marina and JBR.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "Mixed: Empower / Tabreed in master developments; independent chiller systems in older private towers.",
      stormwaterResilience: "High: Natural direct seawater gravity outflow to the open canal basin.",
      serviceChargeRangeAed: "14 - 28 AED / sq.ft (Emaar original clusters: ~18 AED; private towers: ~15-22 AED).",
      occupancyRate: "94% - 97% year-round.",
      targetTenantProfile: "European and Western expats, tech and finance executives, holiday beachgoers, and yacht owners.",
    },
    investmentPros: [
      "Perpetual tenant demand driven by world-class beach, dining, and marina infrastructure.",
      "Excellent multi-modal public transit (Metro + Tram + Water Ferry) rare in Gulf cities.",
      "High net rental yield consistency across 1-bedroom and 2-bedroom configurations.",
    ],
    investmentRisks: [
      "Significant quality variance between tier-1 developers (Emaar, Select Group) and private legacy developers from 2006-2008.",
      "Challenging vehicle ingress/egress during Friday and Saturday evenings around JBR bridges.",
    ],
  },
  {
    id: "difc",
    slug: "difc",
    image: "/images/districts/difc.webp",
    name: "DIFC & Sheikh Zayed Road",
    developer: "DIFC Authority / Dubai Holding",
    overview:
      "The Middle East's premier global financial center and historic architectural spine. An independent common-law financial free zone home to over 40,000 corporate professionals.",
    urbanConcept:
      "Structured along an urban pedestrian spine called 'Gate Avenue', connecting the iconic Gate Building (Gensler) through Foster + Partners' The Index Tower to Central Park Towers. DIFC functions under an independent English common-law judiciary with its own courts and regulatory authority (DFSA), creating unique legal security for property and corporate assets.",
    keyLandmarks: [
      "Gevora Hotel (356 m, Guinness World Record Tallest Hotel)",
      "Rose Rayhaan by Rotana (333 m, Iconic Rose-Petal Crown)",
      "Rolex Tower (235 m, SOM Minimalist Masterpiece)",
      "Al Yaqoub Tower (328 m, Dubai's Big Ben)",
      "Emirates Towers (354 m, Hazel Wong)",
      "The Index Tower (328 m, Foster + Partners)",
      "Museum of the Future (77 m, Killa Design)",
      "One Za'abeel & The Link (Nikken Sekkei)",
      "The Gate Building (Gensler)",
    ],
    averageRoi: "7.0% - 8.6%",
    iconicTowersCount: 28,
    description:
      "DIFC is the Wall Street and Mayfair of Dubai combined. High-bracket executives, international law partners, hedge fund managers, and investment bankers reside here, creating ultra-stable corporate tenancies with near-zero default rates and Michelin-starred culinary culture right at the doorstep.",
    subZones: [
      {
        name: "Gate District & Gate Village",
        character: "The financial core: art galleries, private wealth banks, Christie's, and Zuma / LPM fine dining.",
        pricePerSqFtAed: "3,200 - 5,500 AED/sq.ft",
        bestFor: "Corporate trophy offices and elite executive pied-à-terres.",
      },
      {
        name: "Gate Avenue & Index Precinct",
        character: "Contemporary residential towers integrated with an air-conditioned luxury retail concourse.",
        pricePerSqFtAed: "2,200 - 3,600 AED/sq.ft",
        bestFor: "High-earning single professionals and institutional long-term leasing.",
      },
      {
        name: "Za'abeel Gateway (One Za'abeel)",
        character: "Cantilevered luxury landmark district at the northern boundary overlooking Za'abeel Park.",
        pricePerSqFtAed: "3,500 - 6,000 AED/sq.ft",
        bestFor: "Branded ultra-prime residences (One&Only) with skyline panoramas.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Flanks Sheikh Zayed Road (E11) with seamless backroad access to Al Mustaqbal Street and Al Majlis Street.",
      rushHourBottleneck: "Trade Centre Roundabout and Financial Centre Road underpasses during morning peak (08:30-09:30).",
      publicTransit: "Two dedicated Dubai Metro Red Line stations: Financial Centre and Emirates Towers.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "Empower District Cooling with dedicated backup chilling plants.",
      stormwaterResilience: "High: Modern elevated road grading and direct high-capacity sub-surface stormwater lines.",
      serviceChargeRangeAed: "20 - 35 AED / sq.ft.",
      occupancyRate: "95% - 98% (highest corporate retention in the UAE).",
      targetTenantProfile: "Investment bankers, corporate partners, hedge fund principals, and international arbitration lawyers.",
    },
    investmentPros: [
      "Freehold real estate within an English common-law regulatory jurisdiction.",
      "Highest corporate tenant profile with dependable institutional rent payments.",
      "Strict geographic scarcity: virtually zero unbuilt residential plots remaining inside DIFC core.",
    ],
    investmentRisks: [
      "High purchase price per square foot limits yield compression below 6.5% on smaller units.",
      "Limited dedicated green parklands compared to suburban master communities.",
    ],
  },
  {
    id: "palm-jumeirah",
    slug: "palm-jumeirah",
    image: "/images/districts/palm-jumeirah.webp",
    name: "Palm Jumeirah",
    developer: "Nakheel",
    overview:
      "The world-renowned palm tree-shaped archipelago extending 5 kilometers into the Arabian Gulf. A global synonym for beachfront villas, private marinas, and landmark resort supertowers.",
    urbanConcept:
      "Engineered through vibro-compaction of 94 million cubic meters of marine sand and 7 million tons of quarried Hajar mountain rock. The masterplan comprises a central 2 km Trunk, 16 residential Fronds, and an 11 km breakwater Crescent connected via a 6-lane sub-sea vehicular tunnel. Adds 78 kilometers of private beachfront to Dubai's coastline.",
    keyLandmarks: [
      "Como Residences (300 m water droplet supertall by Shaun Killa)",
      "Armani Beach Residences (Coastal concrete masterpiece by Tadao Ando)",
      "The Alba by Omniyat (Zaha Hadid Architects / Dorchester Collection)",
      "Palm Flower (11-Penthouse Boutique Tower by Foster + Partners)",
      "Orla by Omniyat (Dorchester Collection / Foster + Partners)",
      "Ellington Beach House (Boutique Beachfront by Ellington / RSP)",
      "Serenia Living (4-Tower Beachfront Cluster by Palma Holding)",
      "Atlantis The Royal (KPF / WET Design)",
      "Burj Al Arab (adjacent Jumeirah coastline)",
      "The Palm Tower & AURA Skypool (240 m)",
      "Atlantis, The Palm",
      "One Palm by Omniyat (SOMA Architects)",
    ],
    averageRoi: "7.8% - 10.2%",
    iconicTowersCount: 18,
    description:
      "Palm Jumeirah is the undisputed global capital of waterfront ultra-prime real estate. Land on the island is completely exhausted, creating an absolute physical supply cap. Consequently, luxury apartments in landmark towers like Atlantis The Royal and The Palm Tower command world-record price appreciations and astronomical short-term holiday rates.",
    subZones: [
      {
        name: "The Crescent (Breakwater)",
        character: "Resort palaces, 5-star branded residences (Atlantis The Royal, One&Only, W Residences) and private beach clubs.",
        pricePerSqFtAed: "4,500 - 11,000 AED/sq.ft",
        bestFor: "Global billionaires, branded lifestyle suites, and trophy asset collections.",
      },
      {
        name: "The Trunk (Central Spine)",
        character: "High-density luxury apartment buildings (Marina Residences, Shoreline, The Palm Tower) with retail hubs (Nakheel Mall).",
        pricePerSqFtAed: "2,200 - 4,000 AED/sq.ft",
        bestFor: "Liquid holiday-let investments and high rental yield apartments with private beach club access.",
      },
      {
        name: "The Fronds (A to N)",
        character: "Gated, secure villa corridors ending in private beaches. Zero commercial traffic.",
        pricePerSqFtAed: "4,000 - 9,500 AED/sq.ft",
        bestFor: "Ultra-private primary residences and custom architectural beachfront mansions.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Connected to King Salman Bin Abdulaziz Al Saud St via an elevated gateway bridge; Crescent reached through the subsea tunnel.",
      rushHourBottleneck: "Trunk gateway bottleneck on weekends and during evening resort peak hours; single vehicular artery on and off the island.",
      publicTransit: "Palm Monorail running from Gateway Station down the Trunk to Nakheel Mall, The Pointe, and Atlantis Aquaventure.",
      walkabilityScore: "Moderate (Within clusters only)",
    },
    infrastructureAudit: {
      chillerType: "Empower (Palm District Cooling) serving Trunk and Crescent infrastructure.",
      stormwaterResilience: "High: Immediate gravity discharge into open Gulf waters with active pumping stations.",
      serviceChargeRangeAed: "16 - 45 AED / sq.ft (Shoreline: ~16 AED; Luxury Crescent: ~38-45 AED).",
      occupancyRate: "92% - 95% (peaking at 98% in winter luxury tourism season).",
      targetTenantProfile: "Global HNWI tourists, European family wealth, crypto founders, and celebrity lifestyle tenants.",
    },
    investmentPros: [
      "Absolute geographic supply cap: zero new plots can physically be created on the original Palm.",
      "World's most recognizable luxury address, driving immense daily holiday-let rates ($800 - $5,000+/night).",
      "Exceptional capital appreciation momentum on high-floor waterfront penthouses.",
    ],
    investmentRisks: [
      "Single vehicular gateway bridge causes weekend ingress/egress delays.",
      "High salinity marine air accelerates exterior MEP and balcony finish maintenance requirements.",
    ],
  },
  {
    id: "business-bay",
    slug: "business-bay",
    image: "/images/districts/business-bay.webp",
    name: "Business Bay",
    developer: "Dubai Properties / Multiple Independent Developers",
    overview:
      "Dubai's rapid-growth central commercial and residential corridor flanking the Dubai Water Canal. An architectural testing ground for avant-garde designs by Zaha Hadid, Foster + Partners, and de GRISOGONO.",
    urbanConcept:
      "Conceived as Dubai's secondary central business district, Business Bay underwent a profound transformation in 2016 when the Dubai Water Canal was carved through its center, connecting Business Bay Creek to the Arabian Gulf. It now functions as a vibrant mixed-use waterfront district characterized by high-density vertical living, luxury canal-front promenades, and boutique commercial headquarters.",
    keyLandmarks: [
      "JW Marriott Marquis (355 m Twin-Tower Hotel)",
      "The Opus by Zaha Hadid (Sculpted void cube)",
      "Burj Binghatti Jacob & Co Residences (557 m)",
      "The Lana by Omniyat (Foster + Partners)",
      "Canal Crown by DAMAC & de GRISOGONO",
      "Executive Towers & Bay Avenue",
    ],
    averageRoi: "8.2% - 9.8%",
    iconicTowersCount: 46,
    description:
      "Business Bay offers the sweet spot for yield-seeking investors. Bordering Downtown Dubai without the full 'Burj Lake' price premium, it captures the spillover corporate workforce from Downtown and DIFC while delivering significantly higher net rental returns (often 8.5%+ net).",
    subZones: [
      {
        name: "Marasi Marina & Canal Promenade",
        character: "Prime waterfront boardwalk featuring floating villas, five-star hotels (The Lana), and ultra-luxury penthouses.",
        pricePerSqFtAed: "2,200 - 4,500 AED/sq.ft",
        bestFor: "Luxury waterfront living and branded residences with water taxi connections.",
      },
      {
        name: "Al Asayel & Downtown Border",
        character: "High-density residential towers offering direct walking access to Downtown Dubai and Dubai Mall.",
        pricePerSqFtAed: "1,700 - 2,600 AED/sq.ft",
        bestFor: "High-yield studio and 1-bedroom apartments targeted at young downtown corporate workers.",
      },
      {
        name: "Al Khail Road Corridor",
        character: "Rapidly expanding southern fringe with newer, value-priced developments and open skyline views.",
        pricePerSqFtAed: "1,400 - 2,000 AED/sq.ft",
        bestFor: "Maximum rental yield percentage and low entry ticket prices.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Strategic positioning between Sheikh Zayed Road (E11) and Al Khail Road (E44); multiple bridges across the Canal.",
      rushHourBottleneck: "Al Sa'ada Street and Business Bay crossing bridges experience heavy slowdowns between 17:30 and 19:30.",
      publicTransit: "Business Bay Metro Station (Red Line) plus RTA Dubai Water Canal Marine Transport stations.",
      walkabilityScore: "Moderate (Within clusters only)",
    },
    infrastructureAudit: {
      chillerType: "Empower District Cooling across most master sectors; select standalone chiller towers.",
      stormwaterResilience: "High: Gravity stormwater drainage direct to the 3.2 km Dubai Water Canal.",
      serviceChargeRangeAed: "14 - 26 AED / sq.ft (very competitive compared to Downtown's 35-55 AED).",
      occupancyRate: "94% - 96% year-round.",
      targetTenantProfile: "Fintech professionals, regional managers, creative directors, and business consultancy teams.",
    },
    investmentPros: [
      "Significantly lower entry price per square foot than Downtown Dubai with comparable tenant quality.",
      "Lower service charges enhance net cash-flow yields (regularly exceeding 8.5% net).",
      "Expanding presence of super-prime branded residences (The Lana, Jacob & Co, Bugatti Residences).",
    ],
    investmentRisks: [
      "Density of simultaneous construction sites along the southern canal perimeter.",
      "Internal street navigation can be confusing due to one-way service loops.",
    ],
  },
  {
    id: "creek-harbour",
    slug: "creek-harbour",
    image: "/images/districts/dubai-creek-harbour.webp",
    name: "Dubai Creek Harbour",
    developer: "Emaar Properties",
    overview:
      "Dubai's next-generation smart metropolis, master-planned at twice the physical footprint of Downtown Dubai along historic Dubai Creek and the Ras Al Khor wildlife reserve.",
    urbanConcept:
      "Emaar's master-planned flagship for sustainable, pedestrian-first 21st-century urbanism. Built around Creek Marina and Central Park, the masterplan incorporates 700,000 m² of parks, 6 km of waterfront promenades, and strict environmental zoning to protect the adjacent 10,000-bird Ras Al Khor flamingo wetland sanctuary.",
    keyLandmarks: [
      "Dubai Creek Residences (Flagship marina towers)",
      "Address Grand Creek Harbour",
      "Creek Marina & Yacht Club",
      "Ras Al Khor Wildlife Sanctuary",
      "Creek Tower Observation Plaza",
    ],
    averageRoi: "7.6% - 9.1%",
    iconicTowersCount: 24,
    description:
      "Dubai Creek Harbour represents the premier long-term capital growth play in the UAE. As infrastructure matures, the district is evolving into a cleaner, greener, and more pedestrian-friendly alternative to Downtown, attracting international families and tech-forward executives.",
    subZones: [
      {
        name: "Creek Island (The Core)",
        character: "Fully completed waterfront island with luxury marina, 5-star Address hotels, and vibrant promenade dining.",
        pricePerSqFtAed: "1,900 - 2,800 AED/sq.ft",
        bestFor: "Immediate rental income generation and turnkey waterfront expat living.",
      },
      {
        name: "Creek Beach (Waterfront Urban Beach)",
        character: "Pedestrian-only low-to-mid rise district wrapped around a 700-meter artificial white sand lagoon beach.",
        pricePerSqFtAed: "1,750 - 2,400 AED/sq.ft",
        bestFor: "Family tenants and holidaymakers seeking resort tranquility without island traffic.",
      },
      {
        name: "Parklands & Gateway Precinct",
        character: "Towers bordering the massive Central Park with panoramic views back toward Downtown's skyline.",
        pricePerSqFtAed: "1,600 - 2,200 AED/sq.ft",
        bestFor: "Long-term capital growth as future transit connections complete.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Exceptional access: direct flyovers to Ras Al Khor Road (E44) and Nad Al Sheba Road (D67). 10 mins to DXB Airport.",
      rushHourBottleneck: "Minimal current bottlenecks due to wide 6-lane gateway bridges; slight delay at Ras Al Khor interchange.",
      publicTransit: "RTA Water Taxis operating to Festival City; planned Dubai Metro Blue Line station currently under development.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "High-efficiency centralized District Cooling plants managed by Emaar.",
      stormwaterResilience: "State-of-the-art: brand-new master infrastructure with dedicated high-volume pump stations to Creek.",
      serviceChargeRangeAed: "16 - 24 AED / sq.ft.",
      occupancyRate: "93% - 95%.",
      targetTenantProfile: "Aviation executives (close to DXB), creative entrepreneurs, sustainability-conscious expats, and young families.",
    },
    investmentPros: [
      "100% master-developed by Emaar Properties, guaranteeing unified architectural quality and estate maintenance.",
      "Tremendous capital upside when the Dubai Metro Blue Line commences operation.",
      "Just 10 minutes drive from Dubai International Airport (DXB).",
    ],
    investmentRisks: [
      "Currently lacks direct Metro connectivity until the Blue Line station opens.",
      "Phased master community construction means ongoing development in outer perimeter zones.",
    ],
  },
  {
    id: "jlt",
    slug: "jlt",
    image: "/images/districts/jumeirah-lakes-towers.webp",
    name: "Jumeirah Lakes Towers (JLT)",
    developer: "DMCC / Nakheel",
    overview:
      "A dynamic mixed-use high-rise community organized into 26 alphabetical clusters around four artificial lakes, anchored by the DMCC Free Zone and Almas Tower.",
    urbanConcept:
      "Designed as a cluster-based urban hierarchy with 26 clusters (A to Z), each containing three high-rise towers. Clusters share a sunken ring road for subterranean deliveries and parking, keeping the ground-level lake promenades and parks entirely pedestrianized and family-friendly.",
    keyLandmarks: [
      "Almas Tower (360 m, DMCC Diamond Exchange)",
      "Uptown Tower (340 m, Adrian Smith + Gordon Gill)",
      "JLT Central Park (55,000 m² green park)",
      "Armada Towers & Cluster P Dining Strip",
    ],
    averageRoi: "8.5% - 10.0%",
    iconicTowersCount: 26,
    description:
      "JLT is one of Dubai's most consistent net rental yield generators. Home to DMCC (the world's leading commodity trade free zone with 24,000+ registered corporations), the district possesses an organic captive tenant pool of employees who prioritize living within walking distance of their offices and metro stations.",
    subZones: [
      {
        name: "Uptown Dubai (Cluster A / Southern Node)",
        character: "The ultra-prime high-tech extension featuring Uptown Tower, 5-star SO/ Hotel, and Grade-A commercial spaces.",
        pricePerSqFtAed: "1,800 - 2,800 AED/sq.ft",
        bestFor: "Capital appreciation and multinational corporate tenants.",
      },
      {
        name: "Lake Front & Central Park Clusters (J, K, L, O, P)",
        character: "Direct access to JLT Central Park, international schools, dog parks, and award-winning artisan eateries.",
        pricePerSqFtAed: "1,250 - 1,800 AED/sq.ft",
        bestFor: "Long-term expat families and steady, low-vacancy residential tenancies.",
      },
      {
        name: "Metro-Adjacent Clusters (C, D, S, T)",
        character: "Direct pedestrian footbridge links into DMCC and Sobha Realty Metro Stations.",
        pricePerSqFtAed: "1,200 - 1,650 AED/sq.ft",
        bestFor: "Maximum rental yields (up to 9.5% net) on compact studio and 1-bed apartments.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Direct access to Sheikh Zayed Road (E11) and seamless back-route connections to First Al Khail St and JBR bridges.",
      rushHourBottleneck: "Internal subterranean ring road encounters delays at cluster ingress roundabouts between 17:45 and 18:45.",
      publicTransit: "Two dedicated Dubai Metro stations (DMCC and Sobha Realty) connected directly by pedestrian bridges.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "Palma / Empower District Cooling.",
      stormwaterResilience: "High: Natural overflow basins through the interconnected lake reservoirs.",
      serviceChargeRangeAed: "13 - 22 AED / sq.ft (highly cost-effective for landlords).",
      occupancyRate: "95% - 98% (among the highest residential occupancies in Dubai).",
      targetTenantProfile: "DMCC traders, IT and software developers, consulting analysts, and young expatriate couples.",
    },
    investmentPros: [
      "Consistently yields 8.5% to 10% net returns due to low service charges and high occupancy.",
      "Captive workforce tenant demand from 24,000+ businesses registered within DMCC.",
      "Two operational metro stations provide true car-free commuting capability.",
    ],
    investmentRisks: [
      "Architecture of older 2007-2009 towers varies widely in lobby and elevator maintenance.",
      "Underground cluster ring-road requires navigation familiarity for delivery and visitors.",
    ],
  },
  {
    id: "jvc",
    slug: "jvc",
    image: "/images/districts/jvc.webp",
    name: "Jumeirah Village Circle (JVC)",
    developer: "Nakheel / Multiple Independent Developers",
    overview:
      "Dubai's highest-volume residential investment community, consistently ranking #1 by monthly sales transactions. Features over 30 landscaped community parks, townhouses, and boutique high-rises.",
    urbanConcept:
      "Master-planned by Nakheel with an innovative concentric circular geometry surrounding a 500,000 sq.ft retail center (Circle Mall). Positioned at the strategic crossroads of Al Khail Road and Sheikh Mohammed Bin Zayed Road, allowing 15-20 minute vehicular reach to both Downtown and the Marina.",
    keyLandmarks: [
      "Five Jumeirah Village (248 m, spiral architecture)",
      "Circle Mall & Community Rooftop",
      "Binghatti House & Binghatti Amber",
      "Halfa Park and Community Circle Gardens",
    ],
    averageRoi: "9.0% - 11.2%",
    iconicTowersCount: 20,
    description:
      "JVC is the undisputed workhorse of Dubai real estate investment. It delivers the highest net rental yields in the entire city (9% to 11%+) driven by an immense tenant base of mid-management professionals seeking contemporary apartments at reasonable rents.",
    subZones: [
      {
        name: "District 10 to 14 (Near Circle Mall)",
        character: "The prime residential sector within 3 minutes walking distance to retail, supermarkets, and healthcare.",
        pricePerSqFtAed: "950 - 1,400 AED/sq.ft",
        bestFor: "Highest rental liquidity and rapid tenant re-letting.",
      },
      {
        name: "Al Khail Road Frontage (Districts 15 & 16)",
        character: "Towers with unobstructed skyline vistas and fastest vehicular egress toward Downtown.",
        pricePerSqFtAed: "1,050 - 1,500 AED/sq.ft",
        bestFor: "Short-term rentals and tenants commuting daily to Business Bay.",
      },
      {
        name: "Central Townhouse & Villa Enclaves",
        character: "Low-rise 2-3 storey gated townhouse corridors around local community parks.",
        pricePerSqFtAed: "850 - 1,200 AED/sq.ft",
        bestFor: "Family tenants seeking gardens and pet-friendly surroundings.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Strategic triangulated access: Al Khail Road (E44), Hessa Street (D61), and Sheikh Mohammed Bin Zayed Road (E311).",
      rushHourBottleneck: "Hessa Street exit ramps historically experience severe bottlenecks during morning and evening rush hours (currently undergoing major RTA widening upgrades).",
      publicTransit: "RTA feeder buses (J01) connecting to Mall of the Emirates Metro; planned future metro expansion route.",
      walkabilityScore: "Moderate (Within clusters only)",
    },
    infrastructureAudit: {
      chillerType: "Predominantly Chiller-Free (DEWA individual split/VRF systems), a huge selling point for tenants!",
      stormwaterResilience: "Moderate: Nakheel and RTA have upgraded municipal drainage following recent historic rainfall events.",
      serviceChargeRangeAed: "10 - 16 AED / sq.ft (exceptionally low, maximizing landlord net profit).",
      occupancyRate: "95% - 98%.",
      targetTenantProfile: "Corporate middle-management, aviation flight crews, healthcare staff, and young starter families.",
    },
    investmentPros: [
      "Top-tier net rental yields: 9% to 11%+ net ROI is standard, surpassing most global cities.",
      "Accessible entry capital: high-quality studio apartments starting from $160,000 USD (600,000 AED).",
      "Predominance of 'Chiller-Free' buildings reduces tenant friction and guarantees rapid re-leasing.",
    ],
    investmentRisks: [
      "Hessa Street bottleneck during peak commute hours (RTA road expansion actively mitigating this).",
      "High density of multiple concurrent private developers requires selective developer vetting.",
    ],
  },
  {
    id: "dubai-hills",
    slug: "dubai-hills",
    image: "/images/districts/dubai-hills.webp",
    name: "Dubai Hills Estate",
    developer: "Emaar Properties / Meraas",
    overview:
      "The green heart of modern Dubai. An 11-million square meter master-planned luxury golf and parkland metropolis surrounding an 18-hole championship golf course.",
    urbanConcept:
      "Designed as a tranquil urban oasis combining championship golf course fairways with high-density mid-to-high-rise apartment belts (Park Heights, Collective) and luxury villa communities (Hills Grove). Features the 180,000 m² Dubai Hills Park and the 2-million sq.ft Dubai Hills Mall.",
    keyLandmarks: [
      "Dubai Hills Mall & The Storm Coaster",
      "Dubai Hills Golf Club & 18-hole Championship Course",
      "Dubai Hills Park (longest park in any residential community)",
      "King's College Hospital London (Dubai Hills)",
    ],
    averageRoi: "7.2% - 8.5%",
    iconicTowersCount: 16,
    description:
      "Dubai Hills Estate is widely considered Emaar's finest master-planned community of the post-2015 era. It commands extraordinary tenant retention due to world-class British international schools (GEMS Wellington, Brighton College) and unparalleled parkland lifestyle.",
    subZones: [
      {
        name: "Dubai Hills Park & Boulevard Ring",
        character: "Mid-to-high-rise residential towers (Acacia, Mulberry, Park Ridge) directly fronting the massive central park.",
        pricePerSqFtAed: "1,750 - 2,500 AED/sq.ft",
        bestFor: "High-income expat families with children attending on-site international schools.",
      },
      {
        name: "Dubai Hills Mall Precinct",
        character: "Modern lifestyle apartments (Collective, Park Heights) within walking distance to high-end retail and dining.",
        pricePerSqFtAed: "1,600 - 2,200 AED/sq.ft",
        bestFor: "Liquid, compact apartments with high young-professional rental turnover.",
      },
      {
        name: "Golf Place & Fairways",
        character: "Ultra-luxury mansions and villas fronting the championship fairways with Downtown skyline views.",
        pricePerSqFtAed: "2,800 - 5,500 AED/sq.ft",
        bestFor: "HNWI families and golf enthusiasts seeking long-term primary homes.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Unrivalled arterial access between Al Khail Road (E44) and Umm Suqeim Street (D63). 15 mins to both Downtown and Marina.",
      rushHourBottleneck: "Minimal bottlenecks; exceptionally wide 4-to-6 lane internal boulevard design with multiple expressway exits.",
      publicTransit: "Planned future Dubai Metro line station adjacent to Dubai Hills Mall; current RTA feeder buses.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "Emaar District Cooling plants.",
      stormwaterResilience: "Very High: State-of-the-art master infrastructure with vast natural golf course retention lakes.",
      serviceChargeRangeAed: "15 - 22 AED / sq.ft.",
      occupancyRate: "96% - 98% (lowest tenant turnover in Dubai).",
      targetTenantProfile: "Senior corporate directors, doctors, expat families, and business owners.",
    },
    investmentPros: [
      "Exceptional tenant retention: average family tenancy exceeds 3.5 years, minimizing vacancy voids.",
      "On-site King's College Hospital and top-tier British international schools create immense family demand.",
      "Pristine golf course views command strong capital appreciation on secondary market resales.",
    ],
    investmentRisks: [
      "Premium pricing per square foot compared to secondary suburban alternatives.",
      "Upcoming metro station is still in the engineering pipeline (residents currently rely on cars/taxis).",
    ],
  },
  {
    id: "dubai-harbour",
    slug: "dubai-harbour",
    image: "/images/districts/dubai-harbour.webp",
    name: "Dubai Harbour & Emaar Beachfront",
    developer: "Shamash Holdings / Emaar Properties",
    overview:
      "Dubai's premier maritime tourism and superyacht lifestyle capital, featuring the largest marina in the Middle East (700 berths) and the exclusive gated island community of Emaar Beachfront.",
    urbanConcept:
      "A 20-million sq.ft waterfront development jutting into the Arabian Gulf between Dubai Marina and Palm Jumeirah. Includes two cutting-edge cruise terminals capable of handling 1.2 million passengers annually, world-class superyacht slips, and Emaar Beachfront: a private gated island with 1.5 km of pristine white sandy beach accessible only to residents.",
    keyLandmarks: [
      "Dubai Harbour Yacht Club & Superyacht Marina",
      "Dubai Cruise Terminal",
      "Sobha Seahaven (338 m superyacht tower)",
      "Grand Bleu Tower by Elie Saab (Emaar Beachfront)",
      "Dubai Lighthouse (planned 135 m architectural beacon)",
    ],
    averageRoi: "7.8% - 9.5%",
    iconicTowersCount: 15,
    description:
      "Dubai Harbour represents the pinnacle of modern beachfront island living. Emaar Beachfront provides the only location in Dubai where residents enjoy true Miami-style private beach access directly below their skyscraper lobby while maintaining 5-minute road connectivity to Dubai Marina.",
    subZones: [
      {
        name: "Emaar Beachfront (Gated Island)",
        character: "Exclusive private-access residential island with 27 luxury towers and 1.5 km of private white sand beach.",
        pricePerSqFtAed: "3,200 - 6,000 AED/sq.ft",
        bestFor: "Miami-style beachfront living and high-revenue luxury holiday-let portfolios.",
      },
      {
        name: "Dubai Harbour Marina Waterfront",
        character: "Superyacht marina promenade, world-class waterfront restaurants, and branded architectural towers (Sobha Seahaven).",
        pricePerSqFtAed: "2,800 - 5,200 AED/sq.ft",
        bestFor: "Maritime enthusiasts, yacht owners, and high-net-worth investors.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Direct elevated bridge access connecting directly from King Salman Bin Abdulaziz Al Saud St; new dedicated bridge to Sheikh Zayed Road under construction.",
      rushHourBottleneck: "Weekend cruise ship passenger transfers can create brief morning ingress delays at terminal gates.",
      publicTransit: "Integrated with Dubai Harbour Marina ferry routes; monorail connectivity to Palm Jumeirah planned.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "High-efficiency district cooling network.",
      stormwaterResilience: "Maximum: Island topography engineered above sea level with direct marine stormwater outfalls.",
      serviceChargeRangeAed: "22 - 36 AED / sq.ft.",
      occupancyRate: "93% - 96%.",
      targetTenantProfile: "International lifestyle jetsetters, yacht captains, crypto and venture capital partners, and luxury vacationers.",
    },
    investmentPros: [
      "Only private residential beach community physically connected to Dubai Marina.",
      "Surging luxury holiday rental revenue during Dubai's peak October-May winter tourism season.",
      "Home to the largest superyacht marina in the MENA region, attracting global yachting wealth.",
    ],
    investmentRisks: [
      "High capital entry threshold compared to standard mainland residential apartments.",
      "Active ongoing infrastructure completion on marina berths and hospitality zones.",
    ],
  },
  {
    id: "sobha-hartland",
    slug: "sobha-hartland",
    image: "/images/districts/sobha-hartland.webp",
    name: "Sobha Hartland & MBR City",
    developer: "Sobha Realty",
    overview:
      "An 8-million sq.ft ultra-luxury freehold community situated within Mohammed Bin Rashid Al Maktoum City (MBR City), distinguished by 30% dedicated green parks, two top-tier British international schools, and a panoramic crystal lagoon.",
    urbanConcept:
      "Engineered by Sobha's backward-integrated design philosophy, Hartland combines mid-rise garden residences, canal waterfront villas, and sleek residential towers around a central 1.8 km crystal boardwalk. Positioned just 3 km from Downtown Dubai and Ras Al Khor Wildlife Sanctuary, it balances dense urban connectivity with ecological serenity.",
    keyLandmarks: [
      "Sobha Waves Opulence & Waves Grande",
      "The Crest Crystal Lagoon Towers",
      "North London Collegiate School (NLCS Dubai)",
      "Hartland International School",
      "Ras Al Khor Flamingo Sanctuary Viewpoints",
    ],
    averageRoi: "7.2% - 8.6%",
    iconicTowersCount: 18,
    description:
      "Sobha Hartland has emerged as one of Dubai's most reliable rental and capital appreciation powerhouses for high-income expatriate families. In-house German engineering, rigorous build quality, and direct walking access to two premier schools ensure ultra-low vacancy rates and resilient yields.",
    subZones: [
      {
        name: "Hartland Waterfront & Crystal Lagoon",
        character: "High-end residential high-rises along the boardwalk with direct lagoon and Downtown skyline panoramas.",
        pricePerSqFtAed: "2,200 - 3,400 AED/sq.ft",
        bestFor: "High-yield rental portfolios and executive corporate tenants.",
      },
      {
        name: "Hartland Estates & Garden Villas",
        character: "Exclusive gated villa enclave with private swimming pools, lush courtyards, and forest landscaping.",
        pricePerSqFtAed: "2,600 - 4,200 AED/sq.ft",
        bestFor: "UHNW family residence and generational asset preservation.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Quick dual access to Ras Al Khor Road (E44) and Al Ain Road (E66); 8 minutes to Downtown Dubai.",
      rushHourBottleneck: "Evening delays on the Ras Al Khor Road interchange toward Business Bay during peak hours.",
      publicTransit: "RTA bus lines connected to Creek and Dubai Healthcare City Metro Stations; future Green Line extension corridor.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "High-efficiency localized district cooling plants.",
      stormwaterResilience: "High: Modern multi-stage culverts and natural retention basins.",
      serviceChargeRangeAed: "18 - 26 AED / sq.ft.",
      occupancyRate: "94% - 97%.",
      targetTenantProfile: "European and multinational executive families, school parents, tech founders, and diplomats.",
    },
    investmentPros: [
      "Sobha's proprietary backward integration guarantees exceptional build quality and finishing durability.",
      "Captive rental demand from families of students attending North London Collegiate School and Hartland International.",
      "Prime central location 8 minutes from Downtown Dubai with significantly lower entry prices than Burj Khalifa superblock.",
    ],
    investmentRisks: [
      "Surrounding MBR City parcels remain under active masterplan infrastructure construction.",
    ],
  },
  {
    id: "city-walk",
    slug: "city-walk",
    image: "/images/districts/city-walk.webp",
    name: "City Walk & Jumeirah",
    developer: "Meraas (Dubai Holding)",
    overview:
      "A pedestrianized, design-forward European-style urban quarter located between Downtown Dubai and Jumeirah Beach, renowned for low-to-mid-rise modern architecture and Central Park green lungs.",
    urbanConcept:
      "Master-planned as a counter-concept to Dubai's typical high-rise sprawl, City Walk features wide tree-lined boulevards, public art installations, open-air retail arcades, and Central Park: a lush 48,000 m² residential green sanctuary with 80+ sports and lifestyle amenities.",
    keyLandmarks: [
      "Bulgari Lighthouse (Antonio Citterio / Meraas, Jumeira Bay Island)",
      "Central Park at City Walk (Meraas)",
      "Coca-Cola Arena (17,000 capacity indoor arena)",
      "The Green Planet Biodome",
      "Roxy Cinemas & Gourmet Al Fresco Boulevard",
      "Jumeirah Beach Road Connector",
    ],
    averageRoi: "7.0% - 8.4%",
    iconicTowersCount: 14,
    description:
      "City Walk represents Dubai's most authentic European lifestyle enclave. Low-density residential buildings, floor-to-ceiling glass architecture, and true doorstep walkability make it a magnets for affluent Western expats, creatives, and design-conscious owner-occupiers.",
    subZones: [
      {
        name: "Central Park Residences",
        character: "Modern mid-rise glass pavilions nestled directly inside lush landscaped botanical parks.",
        pricePerSqFtAed: "2,500 - 3,800 AED/sq.ft",
        bestFor: "Pet-owners, active professionals, and premium long-term tenancies.",
      },
      {
        name: "City Walk Boulevard Retail Quarter",
        character: "Loft-style apartments directly above high-fashion boutiques, fine dining, and entertainment venues.",
        pricePerSqFtAed: "2,300 - 3,200 AED/sq.ft",
        bestFor: "Short-term holiday lets and urban nightlife lovers.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Unrivalled central access to Sheikh Zayed Road (E11), Al Wasl Road (D92), and Jumeirah Beach Road (D94).",
      rushHourBottleneck: "Weekend concert traffic around Coca-Cola Arena on Al Safa Street.",
      publicTransit: "Direct walking distance (700 m) to Burj Khalifa / Dubai Mall Metro Station via pedestrian concourse.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "Empower District Cooling.",
      stormwaterResilience: "High: Newly upgraded urban drainage corridors with direct discharge to the Arabian Gulf.",
      serviceChargeRangeAed: "19 - 25 AED / sq.ft.",
      occupancyRate: "95% - 98%.",
      targetTenantProfile: "European executives, creative agency directors, medical specialists, and affluent tech entrepreneurs.",
    },
    investmentPros: [
      "Extremely rare low-rise pedestrian urbanism in a city dominated by high-density skyscraper clusters.",
      "Top-tier capital liquidity due to perpetual demand from affluent Western owner-occupiers.",
      "Direct adjacency to Jumeirah 1 and coastline while holding 100% freehold ownership rights.",
    ],
    investmentRisks: [
      "Premium price per square foot with strict building height limitations limiting massive volume scale.",
    ],
  },
  {
    id: "palm-jebel-ali",
    slug: "palm-jebel-ali",
    image: "/images/districts/palm-jebel-ali.webp",
    name: "Palm Jebel Ali",
    developer: "Nakheel",
    overview:
      "Dubai's monumental reborn offshore archipelago, twice the geographic scale of Palm Jumeirah. The designated crown jewel and ultra-luxury waterfront growth engine of the Dubai 2040 Urban Master Plan.",
    urbanConcept:
      "Spanning 13.4 square kilometers and adding 110 kilometers of private coastline to Dubai. The masterplan comprises 16 fronds, 7 connected islands, 80+ luxury hotels and resorts, and is engineered to run up to 30% of its public infrastructure on renewable green energy with advanced smart city grids.",
    keyLandmarks: [
      "The Grand Gateway & Central Island Marina",
      "Palm Jebel Ali Coral Collection Mansions",
      "Beach Collection Custom Luxury Villas",
      "Crescent Hospitality & Resort Belt",
      "Future Ultra-Luxury Yachting Marinas",
    ],
    averageRoi: "8.5% - 11.0% (Early-Cycle Appreciation)",
    iconicTowersCount: 12,
    description:
      "Palm Jebel Ali offers investors the rare opportunity to enter an iconic world wonder at Phase 1 master-launch pricing, echoing the legendary 400%+ capital gains achieved by early Palm Jumeirah buyers between 2003 and 2024.",
    subZones: [
      {
        name: "Frond Luxury Villas (Coral & Beach Collections)",
        character: "Exclusive private beachfront mansions with private yacht moorings and 8 distinct architectural facade typologies.",
        pricePerSqFtAed: "3,000 - 5,500 AED/sq.ft",
        bestFor: "Generational billionaire wealth preservation and sovereign-tier privacy.",
      },
      {
        name: "The Crescent Marina & High-End Towers",
        character: "Future mixed-use waterfront skyscraper corridor, 5-star hospitality, and superyacht slips.",
        pricePerSqFtAed: "2,600 - 4,500 AED/sq.ft",
        bestFor: "Institutional capital and high-growth early-stage property funds.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Direct causeway link to Sheikh Zayed Road (E11) and future connection to Dubai Waterfront.",
      rushHourBottleneck: "Currently greenfield construction traffic; minimal bottlenecks during early reclamation phase.",
      publicTransit: "Planned Red Line Metro branch expansion and marine water-taxi shuttle network.",
      walkabilityScore: "Moderate (Within clusters only)",
    },
    infrastructureAudit: {
      chillerType: "Autonomous sustainable district cooling plants utilizing deep seawater heat exchangers.",
      stormwaterResilience: "Maximum: State-of-the-art hydraulic engineering with automated tidal wave dissipation breakwaters.",
      serviceChargeRangeAed: "24 - 40 AED / sq.ft (Projected).",
      occupancyRate: "Phase 1 completion target 2027-2028.",
      targetTenantProfile: "Global UHNW families, international sports icons, and institutional real estate funds.",
    },
    investmentPros: [
      "Historic entry point mirroring early Palm Jumeirah capital multiples.",
      "110 km of pristine new coastline in a market where beachfront land has reached absolute scarcity.",
      "Direct government backing under the high-priority Dubai 2040 Urban Master Plan.",
    ],
    investmentRisks: [
      "Multi-year development timeline; long-term capital commitment required before full community maturity.",
    ],
  },
  {
    id: "dubai-south",
    slug: "dubai-south",
    image: "/images/districts/dubai-south.webp",
    name: "Dubai South & Expo City",
    developer: "Dubai South Master Developer / Government of Dubai",
    overview:
      "Dubai's 145-sq.km strategic master-city of the future, anchored by the $35-billion expansion of Al Maktoum International Airport (DWC) to become the largest airport on Earth.",
    urbanConcept:
      "An integrated economic metropolis comprising eight specialized districts: Logistics, Aviation, Residential, Business, Golf, and Expo City Dubai. Designed to host 1 million residents and generate 500,000 high-skilled jobs, completely re-centering Dubai's economic gravity toward the south.",
    keyLandmarks: [
      "Al Maktoum International Airport (DWC - 260M Passenger Masterplan)",
      "Expo City Dubai & Al Wasl Plaza",
      "South Bay 3-km Crystal Lagoon Community",
      "The Oasis by Emaar ($20B Luxury Megaproject)",
      "Dubai South Aerospace & Logistics Hub",
    ],
    averageRoi: "8.5% - 10.5%",
    iconicTowersCount: 10,
    description:
      "Following the official approval of the 128-billion AED mega expansion for Al Maktoum International Airport in 2024, Dubai South has transformed into the highest-upside capital growth corridor in the Middle East, capturing the migration of Emirates Airline operations and international trade.",
    subZones: [
      {
        name: "Residential City & South Bay",
        character: "Vibrant family apartment communities, townhouses, and waterfront crystal lagoon mansions.",
        pricePerSqFtAed: "1,100 - 1,800 AED/sq.ft",
        bestFor: "High-yield rental cash flow and budget-conscious capital growth investors.",
      },
      {
        name: "Expo City Dubai Urban Enclave",
        character: "Sustainable, pedestrian-first smart city pavilions transformed into LEED Platinum corporate and residential lofts.",
        pricePerSqFtAed: "1,600 - 2,400 AED/sq.ft",
        bestFor: "Tech innovators, multinational executives, and ESG-focused institutional investors.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Superb quadruple arterial connectivity: Emirates Road (E611), Sheikh Mohammed Bin Zayed Road (E311), and Expo Road (E77).",
      rushHourBottleneck: "Minimal; wide 6-lane masterplan expressways with ample throughput capacity.",
      publicTransit: "Direct Expo 2020 Metro Station (Red Line) with planned blue line extensions into airport terminals.",
      walkabilityScore: "Moderate (Within clusters only)",
    },
    infrastructureAudit: {
      chillerType: "Empower and localized modern green chiller networks.",
      stormwaterResilience: "Maximum: Engineered underground dual stormwater channels built for Expo 2020 standards.",
      serviceChargeRangeAed: "12 - 18 AED / sq.ft (Lowest in prime Dubai).",
      occupancyRate: "92% - 95%.",
      targetTenantProfile: "Aviation personnel, logistics directors, Expo City tech workers, and smart value investors.",
    },
    investmentPros: [
      "Monumental government-backed catalyst: Al Maktoum Airport will scale to 5x the capacity of DXB.",
      "Lowest service charges among major Dubai masterplans (12-18 AED/sq.ft), maximizing net rental yields.",
      "Substantial capital appreciation upside as Emirates Airline phases commercial flights into DWC.",
    ],
    investmentRisks: [
      "Located 30 minutes south of Downtown Dubai, catering primarily to an aviation and southern corridor demographic.",
    ],
  },
  {
    id: "jumeirah-bay-island",
    slug: "jumeirah-bay-island",
    image: "/images/districts/jumeirah-bay-island.webp",
    name: "Jumeirah Bay Island",
    developer: "Meraas",
    overview:
      "Dubai's ultra-exclusive 'Billionaires' Island' sculpted in the shape of a seahorse off the coast of Jumeirah 2. A 6-million-sq.ft private maritime sanctuary home to Bulgari Resort & Residences, bespoke waterfront mansions, and elite superyacht moorings.",
    urbanConcept:
      "Master-planned by Meraas as a hyper-exclusive, low-density private archipelago connected to mainland Jumeirah via a single dedicated 300-meter vehicular bridge. Shaped like a seahorse (Gorgonia), the island is rimmed with private white-sand beaches and deep-water berthing, engineered around the world-famous Bulgari Marina & Yacht Club, ensuring zero through-traffic and complete geopolitical and physical privacy for high-net-worth families.",
    keyLandmarks: [
      "Bulgari Lighthouse (110 m / 27-storey Coral Beacon by ACPV Architects)",
      "Bulgari Resort & Residences Dubai (Antonio Citterio Patricia Viel)",
      "Bulgari Marina & Yacht Club (46-berth superyacht harbor)",
      "Villa Amalfi (Boutique luxury parkside villas)",
      "Private Seafront Custom Mansions (Billionaires' Row)",
    ],
    averageRoi: "5.2% - 6.8%",
    iconicTowersCount: 1,
    description:
      "Jumeirah Bay Island commands the highest price per square foot in the Middle East, with penthouse resales exceeding $110M+ (410M+ AED) and custom beachfront plots trading at unprecedented global records. Positioned strictly as a generational wealth preservation enclave, its restricted finite landmass and private bridge access deliver unparalleled exclusivity, outperforming broader prime residential indices in capital preservation.",
    subZones: [
      {
        name: "Bulgari Resort, Marina & Residences Enclave",
        character: "Branded hospitality sanctuary, Antonio Citterio-designed luxury residences, Bulgari Lighthouse, and private yacht club.",
        pricePerSqFtAed: "8,500 - 18,000+ AED/sq.ft",
        bestFor: "Global UHNWIs, royal dynasties, and collectors of trophy branded architectural residences.",
      },
      {
        name: "Waterfront Custom Mansions (Seafront Plots)",
        character: "Direct beachfront and private mooring estates with 360-degree open sea and skyline views.",
        pricePerSqFtAed: "10,000 - 22,000+ AED/sq.ft",
        bestFor: "Generational family compounds, custom private palaces, and bespoke architectural commissions.",
      },
      {
        name: "Villa Amalfi & Central Park",
        character: "Low-rise contemporary Mediterranean-style luxury villas centered around landscaped gardens, tennis courts, and private pools.",
        pricePerSqFtAed: "4,200 - 6,800 AED/sq.ft",
        bestFor: "Permanent high-privacy family living with private island community infrastructure.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Direct private bridge connection to Jumeirah Beach Road (D94); 10 minutes to Downtown Dubai (D71 Financial Centre Rd) and 15 minutes to DXB International Airport.",
      rushHourBottleneck: "Strict manned 24/7 security gatehouse clearance on the bridge; minor Jumeirah Beach Road coastal traffic during holiday evenings.",
      publicTransit: "No public transit on the private island; exclusively accessed via private chauffeur, high-end limousine service, or private yacht tender.",
      walkabilityScore: "Moderate (Within clusters only)",
    },
    infrastructureAudit: {
      chillerType: "Localized marine-grade high-efficiency chiller plants with titanium heat exchangers and decentralized VRF systems.",
      stormwaterResilience: "Elite: High datum reclamation (+3.8 m above MSL) with perimeter rock revetment and automated gravity/pumping drainage systems.",
      serviceChargeRangeAed: "35 - 75 AED / sq.ft (Reflecting white-glove Bulgari hospitality, marina upkeep, and island-wide security).",
      occupancyRate: "88% - 93% (High share of global secondary trophy residences and winter retreat estates).",
      targetTenantProfile: "Centi-millionaires, international sovereign families, hedge fund principals, and tech founders.",
    },
    investmentPros: [
      "Ultimate geographic scarcity: Strictly finite island masterplan with zero possibility of land expansion.",
      "Consistently holds Dubai's record for highest price per square foot and highest single-penthouse transaction ($110M+).",
      "World-class private marina accommodating 46 superyachts with direct open navigation to the Arabian Gulf.",
    ],
    investmentRisks: [
      "Ultra-high capital barrier to entry ($15M - $100M+) limits resale liquidity strictly to the world's top wealth bracket.",
      "Saline maritime micro-climate demands continuous marine-grade maintenance for facade metallurgy and outdoor installations.",
    ],
  },
  {
    id: "bluewaters-island",
    slug: "bluewaters-island",
    image: "/images/districts/bluewaters-island.webp",
    name: "Bluewaters Island",
    developer: "Meraas",
    overview:
      "Meraas's vibrant, pedestrian-first man-made lifestyle island off the coast of JBR, anchored by Ain Dubai—the world's tallest observation wheel (250 m)—and connected to Jumeirah Beach Residence via an iconic 265-meter waterfront pedestrian bridge.",
    urbanConcept:
      "Master-planned by Meraas as a self-contained, low-to-mid-rise maritime island destination divided into distinct residential, retail (The Wharf), hospitality (Banyan Tree Dubai), and entertainment zones. Designed around shaded waterfront promenades, over 150 fine-dining restaurants and boutiques, and seamless pedestrian connectivity to JBR across a dedicated 265-meter footbridge, while keeping vehicular traffic routed to a dedicated direct flyover from Sheikh Zayed Road.",
    keyLandmarks: [
      "Ain Dubai (250 m — World's Tallest Observation Wheel)",
      "The Wharf (150+ Waterfront Restaurants, Cafes & Retail)",
      "Bluewaters Pedestrian Bridge (265 m Link to JBR)",
      "Banyan Tree Dubai (Formerly Caesars Palace Bluewaters)",
      "Bluewaters Residences (10 Mid-Rise Waterfront Apartment Buildings)",
    ],
    averageRoi: "7.2% - 8.8%",
    iconicTowersCount: 10,
    description:
      "Bluewaters Island is one of Dubai's highest-performing waterfront residential and holiday-let micro-markets. Combining walkable resort energy, direct beach access, Michelin-caliber dining, and instant footbridge access to JBR, its 10 low-rise residential buildings command near-full winter occupancy and strong capital appreciation due to strictly capped island supply.",
    subZones: [
      {
        name: "Bluewaters Residences (Buildings 1–10)",
        character: "Contemporary glass-fronted mid-rise apartments, penthouses, and podium townhouses overlooking Ain Dubai and the Marina skyline.",
        pricePerSqFtAed: "3,400 - 5,200 AED/sq.ft",
        bestFor: "High-yield luxury holiday lets and walkable waterfront family living.",
      },
      {
        name: "The Wharf & Waterfront Promenade",
        character: "Bustling open-air retail and dining boulevard lined with celebrity-chef restaurants, beach clubs, and cafes.",
        pricePerSqFtAed: "Commercial / Retail Leasehold",
        bestFor: "Lifestyle footfall, tourist entertainment, and F&B destination dining.",
      },
      {
        name: "Banyan Tree Dubai & Beachfront Enclave",
        character: "Five-star beachfront resort suites and private serviced residences with 500 m of private shoreline.",
        pricePerSqFtAed: "4,500 - 7,000+ AED/sq.ft",
        bestFor: "Ultra-prime serviced resort ownership and turnkey hospitality yields.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Dedicated elevated vehicular bridge connecting directly to Sheikh Zayed Road (E11), bypassing JBR surface traffic.",
      rushHourBottleneck: "Weekend evening dining and tourist influx can slow the single island exit ramp onto E11.",
      publicTransit: "265-meter pedestrian footbridge directly to JBR The Beach, Dubai Tram (JBR 2), and DMCC / Sobha Realty Metro.",
      walkabilityScore: "High (Pedestrian Boulevards)",
    },
    infrastructureAudit: {
      chillerType: "Empower District Cooling serving all residential buildings and The Wharf retail.",
      stormwaterResilience: "High: Elevated island reclamation with perimeter rock revetment and direct Gulf gravity discharge.",
      serviceChargeRangeAed: "22 - 30 AED / sq.ft (Reflecting landscaped podiums, pools, and 24/7 island security).",
      occupancyRate: "93% - 97% (Exceptionally high year-round and winter holiday-home demand).",
      targetTenantProfile: "European executives, luxury holidaymakers, digital founders, and affluent families seeking walkable beachfront living.",
    },
    investmentPros: [
      "Finite island masterplan with zero new residential plots available, protecting long-term capital values.",
      "Dedicated direct flyover to Sheikh Zayed Road avoids JBR's notorious ground-level traffic.",
      "Iconic Ain Dubai & JBR footbridge synergy drives one of Dubai's highest short-term and long-term rental occupancies.",
    ],
    investmentRisks: [
      "High tourist footfall around The Wharf can create evening ambient noise on lower podium-facing units.",
      "Premium entry prices (3,400+ AED/sq.ft) require strong rental management to maximize net yields.",
    ],
  },
  {
    id: "jbr",
    slug: "jbr",
    image: "/images/districts/jbr.webp",
    name: "Jumeirah Beach Residence (JBR)",
    developer: "Dubai Properties",
    overview:
      "Dubai's flagship 1.7-kilometer beachfront residential corridor developed by Dubai Properties, anchored by The Walk and The Beach, and renowned for the emirate's highest year-round short-term holiday rental demand.",
    urbanConcept:
      "Master-planned as a Mediterranean-and-Arabesque vertical resort community of 40 towers (35 residential and 5 hotel towers) divided into six distinct clusters (Shams, Amwaj, Rimal, Bahar, Sadaf, and Murjan) arranged along a continuous podium promenade overlooking the Arabian Gulf and Bluewaters Island.",
    keyLandmarks: [
      "The Walk at JBR (1.7 km Open-Air Shopping & Dining Promenade)",
      "The Beach by Meraas (Direct Public Beachfront, Cinema & Water Sports)",
      "Bluewaters Pedestrian Bridge (Direct Link to Ain Dubai)",
      "Six Residential Clusters (Shams, Amwaj, Rimal, Bahar, Sadaf, Murjan)",
      "Five-Star Beachfront Hotels (Rixos Premium, Hilton, Sofitel, Ritz-Carlton)",
    ],
    averageRoi: "7.5% - 9.2%",
    iconicTowersCount: 40,
    description:
      "Jumeirah Beach Residence (JBR) is Dubai's premier beachfront holiday-home and lifestyle district. Stretching 1.7 km along the Arabian Gulf next to Dubai Marina, its 40 sand-toned towers combine direct public beach access, vibrant alfresco dining along The Walk, and Dubai Tram connectivity—delivering top-tier short-term rental yields.",
    subZones: [
      {
        name: "Rimal & Bahar (Central Beachfront)",
        character: "Heart of JBR directly facing The Beach and Ain Dubai, offering the highest pedestrian footfall and tourist convenience.",
        pricePerSqFtAed: "2,200 - 3,400 AED/sq.ft",
        bestFor: "High-occupancy short-term holiday rentals and beachfront lifestyle living.",
      },
      {
        name: "Sadaf & Murjan (Northern Gateway)",
        character: "Mature residential clusters closer to the Ritz-Carlton and Marina northern bridge with generous 1–4 bedroom floor plans.",
        pricePerSqFtAed: "1,900 - 2,800 AED/sq.ft",
        bestFor: "Families and long-term expat tenants seeking larger layouts near the beach.",
      },
      {
        name: "Shams & Amwaj (Southern Promenade)",
        character: "Closer to Bluewaters footbridge and Dubai Harbour, featuring direct tram stops and panoramic sea-and-wheel views.",
        pricePerSqFtAed: "2,100 - 3,300 AED/sq.ft",
        bestFor: "Investors targeting capital appreciation near Bluewaters and newer beachfront launches.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Connected to Sheikh Zayed Road (E11) via Al Marsa Street and Marina cross-bridges.",
      rushHourBottleneck: "The Walk boulevard experiences heavy evening and weekend tourist congestion.",
      publicTransit: "Served directly by Dubai Tram stations (JBR 1 & JBR 2) linking to DMCC and Sobha Realty Metro stations.",
      walkabilityScore: "Very High (Direct Beach & Promenade)",
    },
    infrastructureAudit: {
      chillerType: "Empower District Cooling serving all six residential clusters.",
      stormwaterResilience: "Moderate-to-High: Elevated podium decks with coastal drainage upgrades along The Walk.",
      serviceChargeRangeAed: "16 - 23 AED / sq.ft (Competitive for prime beachfront high-rise communities).",
      occupancyRate: "90% - 96% (Peak winter holiday-home occupancy among the highest in Dubai).",
      targetTenantProfile: "International holidaymakers, European families, digital nomads, and long-term beachfront expats.",
    },
    investmentPros: [
      "Unmatched 1.7 km direct beachfront location with permanent sea views and massive year-round tourist demand.",
      "Lower entry price per sq.ft than newer ultra-luxury beachfront islands, enabling strong net short-term rental yields.",
      "Direct pedestrian bridge to Bluewaters Island / Ain Dubai and full Dubai Tram integration.",
    ],
    investmentRisks: [
      "Ground-level traffic along The Walk can be congested on weekends and peak winter evenings.",
      "Older towers (2007–2010) require unit-by-unit renovation due diligence to maximize short-term rental rates.",
    ],
  },
  {
    id: "rashid-yachts-and-marina",
    slug: "rashid-yachts-and-marina",
    image: "/images/districts/rashid-yachts-and-marina.webp",
    name: "Rashid Yachts & Marina",
    developer: "Emaar Properties",
    overview:
      "Historic Port Rashid reimagined by Emaar Properties and P&O Marinas into a premier waterfront residential and superyacht destination featuring 430 wet berths, a 500-meter canal pool, and direct proximity to Downtown Dubai.",
    urbanConcept:
      "Master-planned along Dubai's heritage maritime coastline, Rashid Yachts & Marina blends low- and mid-rise contemporary residences (Seagate, Seascape, Marina Views, Bayline) with a full-service superyacht marina, floating dining, the iconic QE2 hotel, and a continuous palm-lined promenade overlooking the Arabian Gulf.",
    keyLandmarks: [
      "Full-Service Marina (430 Wet Berths for Yachts up to 100 m)",
      "Queen Elizabeth 2 (QE2) Historic Floating Hotel",
      "500-Meter Venetian-Style Canal Pool",
      "Waterfront Retail Promenade & Fine Dining",
      "Seagate & Seascape Residential Enclaves",
    ],
    averageRoi: "6.5% - 8.2%",
    iconicTowersCount: 16,
    description:
      "Rashid Yachts & Marina (formerly Mina Rashid) is Emaar Properties' coastal regeneration flagship linking Old Dubai's maritime heritage with modern superyacht living. Located 15 minutes from Downtown Dubai and DXB Airport, it offers lower entry prices per sq.ft than Palm Jumeirah or JBR while delivering protected sea views and strong long-term capital appreciation.",
    subZones: [
      {
        name: "Seagate & Seascape (Canal Pool Core)",
        character: "First-wave completed waterfront buildings wrapped around the 500-meter canal pool and palm-lined promenade.",
        pricePerSqFtAed: "1,950 - 2,700 AED/sq.ft",
        bestFor: "Early handovers, end-user waterfront living, and steady rental yields.",
      },
      {
        name: "Marina Views & Bayline (Promenade Front)",
        character: "Elevated mid-rise clusters directly facing the superyacht berths and Arabian Gulf sunsets.",
        pricePerSqFtAed: "2,100 - 2,900 AED/sq.ft",
        bestFor: "Yacht owners and investors seeking direct marina-front capital appreciation.",
      },
      {
        name: "QE2 & Heritage Quay",
        character: "Historic maritime precinct surrounding the Queen Elizabeth 2 floating hotel and museum.",
        pricePerSqFtAed: "1,850 - 2,500 AED/sq.ft",
        bestFor: "Hospitality-adjacent living and heritage waterfront character.",
      },
    ],
    transitAnalysis: {
      highwayAccess: "Direct access to Al Mina Road and Sheikh Rashid Road connecting to Sheikh Zayed Road (E11) in 10 minutes.",
      rushHourBottleneck: "Moderate congestion near Al Shindagha corridor during peak weekday evenings.",
      publicTransit: "Served by RTA buses and nearby Al Ghubaiba Metro/Marine Station (8–10 minutes by car).",
      walkabilityScore: "Very High (Continuous Waterfront Promenade)",
    },
    infrastructureAudit: {
      chillerType: "Modern District Cooling integrated across Emaar's new residential phases.",
      stormwaterResilience: "High: Newly engineered coastal drainage and elevated waterfront promenades.",
      serviceChargeRangeAed: "18 - 25 AED / sq.ft (Competitive for new Emaar waterfront master communities).",
      occupancyRate: "88% - 94% (Rising rapidly as initial residential phases hand over).",
      targetTenantProfile: "Yacht owners, maritime executives, European families, and Downtown/DIFC commuters.",
    },
    investmentPros: [
      "Emaar master-planned waterfront regeneration with strong long-term capital appreciation potential.",
      "Direct superyacht marina with 430 berths just 15 minutes from Downtown Dubai and DXB Airport.",
      "More accessible entry prices than Palm Jumeirah, Dubai Harbour, or Bluewaters Island.",
    ],
    investmentRisks: [
      "Ongoing phased construction across adjacent plots as the wider masterplan matures.",
      "No direct on-site Metro station yet; relies on road and nearby Al Ghubaiba transit links.",
    ],
  },
];
