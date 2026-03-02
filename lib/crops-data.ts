export interface CropActivity {
    month: number; // 0-11
    type: "sowing" | "growing" | "harvesting";
}

export interface CropLifecycle {
    stage: string;
    duration: string;
    description: string;
}

export interface SeasonalData {
    season: string;
    months: string;
    sowingTime: string;
    optimumTime: string;
}

export interface CropData {
    id: string;
    name: string;
    commonName: string;
    botanicalName: string;
    family: string;
    image?: string;
    icon: string;
    regions: string[];
    duration: string;
    introduction: {
        description: string;
        origin: string;
        areaInIndia: string;
        production: string;
        productivity: string;
        nutrition: {
            protein: string;
            fiber: string;
            fat: string;
            carbohydrates: string;
        };
    };
    healthBenefits: string[];
    producingStates: string[];
    highestYieldingState: string;
    localNames: { [key: string]: string };
    climate: {
        conditions: string;
        rainfall: string;
        temperature: string;
        additionalInfo: string;
    };
    soil: {
        types: string[];
        bestIn: string;
        drainage: string;
        phRange: string;
        avoid: string[];
    };
    landPreparation: string[];
    sowingSeasons: SeasonalData[];
    seedRate: {
        dibbling: string;
        drilling: string;
        spacing: {
            row: string;
            plant: string;
            depth: string;
        };
    };
    irrigation: {
        waterRequirement: string;
        cycles: string;
        criticalStages: string[];
        recommendations: string[];
    };
    nutrients: {
        fym: string;
        nitrogen: string;
        phosphorus: string;
        potassium: string;
        other: string[];
    };
    harvesting: {
        indicators: string;
        methods: string[];
        drying: string;
    };
    yield: {
        irrigated: { grain: string; fodder: string };
        rainfed: { grain: string; fodder: string };
    };
    timeline: CropLifecycle[];
    activities: CropActivity[];
}

export const CROPS_DATA: Record<string, CropData> = {
    bajra: {
        id: "bajra",
        name: "Bajra",
        commonName: "Bajra (Pearl Millet)",
        botanicalName: "Pennisetum glaucum",
        family: "Gramineae",
        icon: "🌾",
        image: "/crops/bajra.jpg",
        regions: ["Maharashtra", "Gujarat", "Haryana", "Uttar Pradesh", "Rajasthan", "Tamil Nadu"],
        duration: "1 February – 1 November",
        introduction: {
            description: "Bajra is a profoundly nutritious and easy to digest cereal grain. Being non-glutinous makes it a healthy option for people with a gluten allergy and celiac disease.",
            origin: "India and Africa",
            areaInIndia: "10 million hectares",
            production: "7.9 million tonnes",
            productivity: "791 kg/ha",
            nutrition: {
                protein: "12.6%",
                fiber: "1.2%",
                fat: "5%",
                carbohydrates: "60–70%"
            }
        },
        healthBenefits: [
            "Good source of energy",
            "Supports heart health",
            "Helps in weight reduction",
            "Aids digestion",
            "Controls blood sugar (good for diabetics)",
            "May help prevent cancer",
            "Gluten-free and suitable for celiac patients"
        ],
        producingStates: ["Rajasthan", "Maharashtra", "Haryana", "Gujarat", "Uttar Pradesh"],
        highestYieldingState: "Tamil Nadu",
        localNames: {
            English: "Pearl Millet",
            Hindi: "Bajra",
            Kannada: "Sajje",
            Tamil: "Kambu",
            Malayalam: "Kambam",
            Telugu: "Sajjalu",
            Gujarati: "Bajri"
        },
        climate: {
            conditions: "Warm and dry conditions, drought tolerant",
            rainfall: "40–60 cm annually",
            temperature: "20°C–30°C",
            additionalInfo: "Moist weather beneficial during vegetative stage. Kharif crop in North India, Summer irrigated crop in South India."
        },
        soil: {
            types: ["Black cotton soil", "Sandy loam soil"],
            bestIn: "Black cotton soil",
            drainage: "Must have good drainage",
            phRange: "Low pH range, sensitive to strong acidity",
            avoid: ["Acidic soil", "Waterlogging", "Saturated soil"]
        },
        landPreparation: [
            "2–3 harrowing",
            "One plowing",
            "Destroy weeds before sowing"
        ],
        sowingSeasons: [
            { season: "Kharif (Rainfed)", months: "June–October", sowingTime: "First fortnight of July", optimumTime: "Mid to last week of July" },
            { season: "Winter / Rabi", months: "November–February", sowingTime: "First fortnight of October (Tamil Nadu)", optimumTime: "Variable" },
            { season: "Summer", months: "March–June", sowingTime: "Last week January to First week February", optimumTime: "Late January" }
        ],
        seedRate: {
            dibbling: "3–3.5 kg/ha",
            drilling: "4–5 kg/ha",
            spacing: {
                row: "40–45 cm",
                plant: "10–12 cm",
                depth: "2–3 cm"
            }
        },
        irrigation: {
            waterRequirement: "300–350 mm",
            cycles: "5 recommended (6 in summer irrigated conditions)",
            criticalStages: ["Tillering", "Flowering", "Panicle initiation", "Flag leaf stage"],
            recommendations: ["Irrigation at 50% soil moisture", "IW/CPE ratio: 0.4"]
        },
        nutrients: {
            fym: "10–15 tonnes FYM per hectare",
            nitrogen: "Half dose at sowing, remainder later",
            phosphorus: "Full dose at sowing",
            potassium: "Full dose at sowing",
            other: ["Apply fertilizer 3–5 cm below seed", "3% urea foliar spray in barani conditions"]
        },
        harvesting: {
            indicators: "Harvest when grains are hard",
            methods: ["Cut earheads", "Cut entire plant"],
            drying: "Sun dry 4–5 days, separate grains by beating earheads"
        },
        yield: {
            irrigated: { grain: "23–35 qtl/ha", fodder: "100–120 qtl/ha" },
            rainfed: { grain: "12–15 qtl/ha", fodder: "70–75 qtl/ha" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0-10", description: "Seedbed preparation and sowing." },
            { stage: "Vegetative", duration: "Day 10-35", description: "Vegetative growth stage." },
            { stage: "Tillering", duration: "Day 35-50", description: "Formation of tillers." },
            { stage: "Flowering", duration: "Day 50-75", description: "Panic initiation and flowering." },
            { stage: "Harvest", duration: "Day 90-100", description: "Grain hardening and maturity." }
        ],
        activities: [
            { month: 5, type: "sowing" },
            { month: 6, type: "growing" },
            { month: 7, type: "growing" },
            { month: 8, type: "harvesting" },
            { month: 0, type: "sowing" },
            { month: 1, type: "growing" },
            { month: 2, type: "growing" },
            { month: 3, type: "harvesting" }
        ]
    },
    wheat: {
        id: "wheat",
        name: "Wheat",
        commonName: "Wheat (Gehu)",
        botanicalName: "Triticum aestivum",
        family: "Gramineae",
        icon: "🌾",
        image: "/crops/wheat.jpg",
        regions: ["UP", "Punjab", "Haryana", "MP", "Rajasthan"],
        duration: "October – April",
        introduction: {
            description: "Wheat is a primary staple food in North India, rich in energy and nutrients.",
            origin: "Levant region",
            areaInIndia: "30 million hectares",
            production: "100 million tonnes",
            productivity: "3300 kg/ha",
            nutrition: { protein: "12%", fiber: "2.7%", fat: "1.5%", carbohydrates: "71%" }
        },
        healthBenefits: ["High fiber", "Rich in minerals", "Good for digestion"],
        producingStates: ["UP", "Punjab", "Haryana"],
        highestYieldingState: "Punjab",
        localNames: { Hindi: "Gehu", Gujarati: "Ghau", Punjabi: "Kanak" },
        climate: { conditions: "Cool and moist", rainfall: "50-75 cm", temperature: "10°C-25°C", additionalInfo: "Rabi crop" },
        soil: { types: ["Loamy soil", "Clayey soil"], bestIn: "Loamy soil", drainage: "Good", phRange: "6.0-7.5", avoid: ["Saline soil"] },
        landPreparation: ["Fine tilth required", "2-3 plowings"],
        sowingSeasons: [
            { season: "Rabi", months: "October–November", sowingTime: "October", optimumTime: "October to November" }
        ],
        seedRate: {
            dibbling: "100–125 kg/ha",
            drilling: "100–125 kg/ha in rows 20–22.5 cm apart",
            spacing: { row: "20–22.5 cm", plant: "5–7 cm", depth: "5–7 cm" }
        },
        irrigation: {
            waterRequirement: "35–40 cm total; 5–6 irrigations",
            cycles: "Crown root initiation (21 DAS), tillering, jointing, flowering, grain filling, dough stage",
            criticalStages: ["Crown root initiation (21 DAS)", "Tillering", "Jointing", "Flowering", "Grain filling"],
            recommendations: [
                "First irrigation at Crown Root Initiation (21 DAS) — most critical",
                "5–6 irrigations total at key growth stages",
                "Avoid waterlogging at any stage"
            ]
        },
        nutrients: {
            fym: "5–6 t/ha well-decomposed FYM before sowing",
            nitrogen: "120 kg N/ha; half as basal + half at first irrigation",
            phosphorus: "60 kg P₂O₅/ha as basal",
            potassium: "40 kg K₂O/ha as basal",
            other: ["Zinc sulphate 25 kg/ha if zinc deficient", "Split N application for better uptake"]
        },
        harvesting: {
            indicators: "Harvest when grain moisture is 25–30%; golden yellow straw; grains hard",
            methods: ["Harvest with combine harvester or manually", "Thresh and clean grain", "Dry to 12–14% moisture for storage"],
            drying: "Sun-dry to 12–14% moisture before storage"
        },
        yield: {
            irrigated: { grain: "4000–5000 kg/ha (irrigated)", fodder: "Straw 5000–8000 kg/ha" },
            rainfed: { grain: "2000–2500 kg/ha (rainfed)", fodder: "Straw 3000–5000 kg/ha" }
        },
        timeline: [
            { stage: "Sowing", duration: "October–November", description: "Sow at 100–125 kg/ha; basal NPK applied." },
            { stage: "Crown Root Initiation", duration: "21 DAS", description: "First and most critical irrigation." },
            { stage: "Tillering", duration: "30–45 DAS", description: "Second irrigation; second half of N applied." },
            { stage: "Jointing to Flowering", duration: "60–90 DAS", description: "Irrigations at jointing and flowering stages." },
            { stage: "Grain Filling", duration: "90–110 DAS", description: "Two more irrigations; grains fill and harden." },
            { stage: "Harvest", duration: "120–150 DAS (March–April)", description: "Combine or manual harvest; thresh; dry to 12–14% moisture." }
        ],
        activities: [
            { month: 9, type: "sowing" },
            { month: 10, type: "growing" },
            { month: 11, type: "growing" },
            { month: 0, type: "growing" },
            { month: 1, type: "growing" },
            { month: 2, type: "harvesting" },
            { month: 3, type: "harvesting" }
        ],
    },
    mustard: {
        id: "mustard",
        name: "Mustard",
        commonName: "Mustard (Sarson)",
        botanicalName: "Brassica juncea",
        family: "Brassicaceae",
        icon: "🌼",
        image: "/crops/mustard.jpg",
        regions: ["Rajasthan", "UP", "Haryana", "MP"],
        duration: "October – March",
        activities: [
            { month: 9, type: "sowing" },
            { month: 10, type: "growing" },
            { month: 11, type: "growing" },
            { month: 0, type: "growing" },
            { month: 1, type: "harvesting" },
            { month: 2, type: "harvesting" }
        ],
        // Placeholders
        introduction: { description: "", origin: "", areaInIndia: "", production: "", productivity: "", nutrition: { protein: "", fiber: "", fat: "", carbohydrates: "" } },
        healthBenefits: [], producingStates: [], highestYieldingState: "", localNames: {}, climate: { conditions: "", rainfall: "", temperature: "", additionalInfo: "" }, soil: { types: [], bestIn: "", drainage: "", phRange: "", avoid: [] }, landPreparation: [], sowingSeasons: [], seedRate: { dibbling: "", drilling: "", spacing: { row: "", plant: "", depth: "" } }, irrigation: { waterRequirement: "", cycles: "", criticalStages: [], recommendations: [] }, nutrients: { fym: "", nitrogen: "", phosphorus: "", potassium: "", other: [] }, harvesting: { indicators: "", methods: [], drying: "" }, yield: { irrigated: { grain: "", fodder: "" }, rainfed: { grain: "", fodder: "" } }, timeline: [],
    },
    potato: {
        id: "potato",
        name: "Potato",
        commonName: "Potato (Aloo)",
        botanicalName: "Solanum tuberosum",
        family: "Solanaceae",
        icon: "🥔",
        image: "/crops/potato.jpg",
        regions: ["UP", "West Bengal", "Bihar", "Gujarat"],
        duration: "October – February",
        activities: [
            { month: 9, type: "sowing" },
            { month: 10, type: "growing" },
            { month: 11, type: "growing" },
            { month: 0, type: "harvesting" },
            { month: 1, type: "harvesting" }
        ],
        // Placeholders
        introduction: { description: "", origin: "", areaInIndia: "", production: "", productivity: "", nutrition: { protein: "", fiber: "", fat: "", carbohydrates: "" } },
        healthBenefits: [], producingStates: [], highestYieldingState: "", localNames: {}, climate: { conditions: "", rainfall: "", temperature: "", additionalInfo: "" }, soil: { types: [], bestIn: "", drainage: "", phRange: "", avoid: [] }, landPreparation: [], sowingSeasons: [], seedRate: { dibbling: "", drilling: "", spacing: { row: "", plant: "", depth: "" } }, irrigation: { waterRequirement: "", cycles: "", criticalStages: [], recommendations: [] }, nutrients: { fym: "", nitrogen: "", phosphorus: "", potassium: "", other: [] }, harvesting: { indicators: "", methods: [], drying: "" }, yield: { irrigated: { grain: "", fodder: "" }, rainfed: { grain: "", fodder: "" } }, timeline: [],
    },
    cotton: {
        id: "cotton",
        name: "Cotton",
        commonName: "Cotton (Kapas)",
        botanicalName: "Gossypium spp.",
        family: "Malvaceae",
        icon: "☁️",
        image: "/crops/cotton.jpg",
        regions: ["Punjab", "Rajasthan", "Gujarat", "Madhya Pradesh", "Maharashtra", "Andhra Pradesh", "Karnataka", "Haryana", "Tamil Nadu"],
        duration: "April–May (North); March–May (West); June–July (South)",
        introduction: {
            description: "Cotton is the most important fiber and cash crop for India, playing a vital role in the agricultural and industrial economy. It provides direct livelihood to around 6 million farmers and 40–50 million people work in the cotton trade. Cotton farming is water-intensive and uses around 44.5% of total pesticides used in Indian agriculture.",
            origin: "Tropical and subtropical regions",
            areaInIndia: "Maharashtra has the largest area under cotton cultivation, followed by Gujarat",
            production: "Major cash crop; basic raw material for the cotton textile industry",
            productivity: "50–60 quintals/ha (kapas) under drip irrigation; 1800–2215 kg/ha seed cotton",
            nutrition: {
                protein: "N/A (fiber crop)",
                fiber: "Primary fiber crop — long, medium, and short staple types",
                fat: "Cottonseed oil extracted from seeds",
                carbohydrates: "N/A"
            }
        },
        healthBenefits: [
            "Cottonseed oil is used in cooking (rich in polyunsaturated fats)",
            "Cottonseed meal used as high-protein animal feed",
            "Natural fiber — hypoallergenic properties",
            "Supports millions of livelihoods"
        ],
        producingStates: ["Maharashtra", "Gujarat", "Telangana", "Andhra Pradesh", "Karnataka", "Punjab", "Haryana", "Rajasthan", "Madhya Pradesh", "Tamil Nadu"],
        highestYieldingState: "Maharashtra",
        localNames: {
            English: "Cotton",
            Hindi: "Kapas / Rui",
            Telugu: "Patti",
            Tamil: "Parutti",
            Kannada: "Hatti",
            Gujarati: "Kapas",
            Marathi: "Kapus",
            Punjabi: "Narma / Kapah"
        },
        climate: {
            conditions: "Warm season crop; humid climate with good sunshine required. 70% of cotton relies on rainfall.",
            rainfall: "150–200 cm; moisture in wind important. Moisture stress of 60–120 days reduces yield.",
            temperature: "25°C ideal; requires proper sunshine and moisture during boll formation",
            additionalInfo: "Plant before monsoon to achieve desired vegetative growth. Last irrigation by end of September to hasten boll opening."
        },
        soil: {
            types: ["Medium black soil", "Deep black soil"],
            bestIn: "Deep black cotton soil (Regur) with good drainage",
            drainage: "Must have proper drainage system; soil depth 20–25 cm required",
            phRange: "6–8",
            avoid: ["Saline soils", "Shallow soils less than 20 cm deep"]
        },
        landPreparation: [
            "Good flatbed preparation by plowing and disc harrowing",
            "Soil well prepared for drip irrigation system",
            "Add 4–5 tonnes of well-decomposed FYM before last harrowing",
            "Apply compost before last harrowing"
        ],
        sowingSeasons: [
            { season: "Northern India (Punjab)", months: "April–May", sowingTime: "April", optimumTime: "April to May" },
            { season: "Western India (Rajasthan, Gujarat, MP)", months: "March–May", sowingTime: "March", optimumTime: "March to May" },
            { season: "Southern India (Maharashtra, AP, Karnataka)", months: "June–July", sowingTime: "June", optimumTime: "June to July" }
        ],
        seedRate: {
            dibbling: "2.5–3 kg delinted seed/ha",
            drilling: "5–3 kg seed/ha (7–8 thousand plants/ha optimum)",
            spacing: {
                row: "Pair row: 2.5'×5'×5' or 3'×4'×3'; Single row heavy soil: 4'×3'",
                plant: "Single row medium soil: 3'×3'",
                depth: "Standard sowing depth"
            }
        },
        irrigation: {
            waterRequirement: "Water-intensive; 6% of India's irrigation water used for cotton",
            cycles: "4–6 irrigations depending on seasonal rainfall",
            criticalStages: ["Flowering", "Boll formation / fruiting", "Boll opening (last irrigation by end of September)"],
            recommendations: [
                "First irrigation 4–6 weeks after sowing",
                "Subsequent irrigations at 2–3 week intervals",
                "Do not allow water stress during flowering and fruiting stages",
                "Last irrigation by end of September to hasten boll opening",
                "Drip irrigation gives 50–60 quintal/ha kapas yield"
            ]
        },
        nutrients: {
            fym: "4–5 tonnes/ha well-decomposed FYM before last harrowing",
            nitrogen: "As per variety and zone; applied at planting and top-dressed",
            phosphorus: "As per soil test and variety requirement",
            potassium: "As per soil test and variety requirement",
            other: [
                "Seed treatment with Thiram and Bavistin before sowing",
                "Delinted seed preferred for sowing",
                "About 44.5% of total pesticides used in India are consumed by cotton"
            ]
        },
        harvesting: {
            indicators: "Harvest when bolls open (boll opening); fiber exposed to outside conditions",
            methods: [
                "Hand picking: preserves fiber quality better; 3–4 pickings per season",
                "Machine picking: faster but may reduce fiber quality",
                "Open bolls picked at frequent intervals to minimize weather effects"
            ],
            drying: "N/A — ginning separates fiber from seed; GOT (gin out-turn) 34–34.8%"
        },
        yield: {
            irrigated: { grain: "50–60 quintals/ha kapas (drip irrigation); 1850–2215 kg/ha seed cotton", fodder: "N/A" },
            rainfed: { grain: "1800 kg/ha (variety dependent)", fodder: "N/A" }
        },
        timeline: [
            { stage: "Sowing", duration: "Mar–Jul (region dependent)", description: "Flatbed prepared, FYM applied; delinted treated seed sown." },
            { stage: "Vegetative Growth", duration: "Months 1–2", description: "Rapid vegetative growth before monsoon; first irrigation at 4–6 weeks." },
            { stage: "Flowering", duration: "Months 2–4", description: "Flowering stage; critical irrigation; do not allow water stress." },
            { stage: "Boll Formation", duration: "Months 4–6", description: "Boll development; proper sunshine and moisture required." },
            { stage: "Boll Opening & Harvest", duration: "Aug–Dec (region dependent)", description: "Last irrigation by end of September; 3–4 handpickings or machine harvest." }
        ],
        activities: [
            { month: 2, type: "sowing" },    // March — Western India sowing
            { month: 3, type: "sowing" },    // April — Northern India sowing
            { month: 4, type: "sowing" },    // May — Western India sowing end
            { month: 5, type: "sowing" },    // June — Southern India sowing
            { month: 6, type: "growing" },   // July — vegetative growth
            { month: 7, type: "growing" },   // August — flowering/boll formation
            { month: 8, type: "growing" },   // September — boll development
            { month: 9, type: "growing" },   // October — boll opening
            { month: 10, type: "harvesting" },// November — harvest
            { month: 11, type: "harvesting" } // December — final harvest
        ]
    },

    maize: {
        id: "maize",
        name: "Maize",
        commonName: "Maize / Corn (Makka)",
        botanicalName: "Zea mays",
        family: "Poaceae (Gramineae)",
        icon: "🌽",
        image: "/crops/maize.jpg",
        regions: ["Maharashtra", "West Bengal", "Karnataka", "Andhra Pradesh", "Odisha", "Uttar Pradesh", "Madhya Pradesh", "Chhattisgarh", "Bihar", "Himachal Pradesh"],
        duration: "1 May – 30 June (Kharif); Oct–Nov (Rabi); Jan–Feb (Spring)",
        introduction: {
            description: "Maize is the main and most abundantly produced cereal crop, ranked third after wheat and rice. Known as the 'queen of cereals', it possesses the highest genetic yield potential among cereals. It is a cross-pollinated crop typically yellow due to cryptoxanthin, also available in red, orange, purple, blue, white and black. India produces 5.4% of world's maize.",
            origin: "Southern Mexico and Central America",
            areaInIndia: "Maharashtra, West Bengal, Karnataka, AP, Odisha, UP, MP, Chhattisgarh, Bihar, Himachal Pradesh",
            production: "India produces 5.4% of world maize; one of the world's most important food crops",
            productivity: "10–20 quintals/ha (rainfed); up to 40 quintals/ha (hybrids)",
            nutrition: {
                protein: "10–15% (variety dependent); 10% in grain",
                fiber: "2.3% crude fibre; 16g fibre per standard popcorn bag",
                fat: "4% oil",
                carbohydrates: "70% carbohydrate"
            }
        },
        healthBenefits: [
            "Rich in carbohydrates (70%) — excellent energy source",
            "Contains ubiquinone, Vitamin E, and phytosterols",
            "Good source of dietary fibre (2.3%)",
            "Contains cryptoxanthin — antioxidant pigment",
            "Supports eye health (lutein and zeaxanthin)",
            "Versatile food — grain, sweet corn, baby corn, popcorn, fodder"
        ],
        producingStates: ["Maharashtra", "West Bengal", "Karnataka", "Andhra Pradesh", "Odisha", "Uttar Pradesh", "Madhya Pradesh", "Chhattisgarh", "Bihar", "Himachal Pradesh"],
        highestYieldingState: "Karnataka",
        localNames: {
            English: "Maize / Corn",
            Hindi: "Makka / Bhutta",
            Tamil: "Makka Cholam",
            Telugu: "Mokka Jonna",
            Kannada: "Mekke Jola",
            Malayalam: "Chola",
            Gujarati: "Makkai",
            Marathi: "Makka",
            Bengali: "Bhutta"
        },
        climate: {
            conditions: "Humid and warm weather; tropical plant. Grown in all three seasons in India.",
            rainfall: "500–750 mm optimal for ideal growth",
            temperature: "21°C required for germination; warm conditions optimal throughout",
            additionalInfo: "Grown in Kharif (June–July), Rabi (Oct–Nov), and Spring (Jan–Feb) seasons. Best results in Rabi and Spring. 500–600 mm water needed for irrigation."
        },
        soil: {
            types: ["Well-drained loamy soil", "Medium textured soil"],
            bestIn: "Well-drained loamy soil; avoid heavy soil",
            drainage: "Proper drainage mandatory; prevent waterlogging and salinity",
            phRange: "5.5–7.5",
            avoid: ["Heavy clay soil", "Saline soil", "Waterlogged soil"]
        },
        landPreparation: [
            "Fine tilth required; plough to 25–30 cm depth with mould board",
            "Apply 10–15 tonnes FYM or compost before last harrowing",
            "Prevent salinity and waterlogging in field"
        ],
        sowingSeasons: [
            { season: "Kharif", months: "June–July", sowingTime: "June", optimumTime: "June to July" },
            { season: "Rabi", months: "October–November", sowingTime: "October", optimumTime: "October to November" },
            { season: "Spring", months: "January–February", sowingTime: "January", optimumTime: "January to February" }
        ],
        seedRate: {
            dibbling: "Grain: 20 kg/ha; Sweet corn: 8 kg/ha; Baby corn: 25 kg/ha; Popcorn: 12 kg/ha; Green cob: 20 kg/ha; Fodder: 50 kg/ha",
            drilling: "As per variety — 8–50 kg/ha",
            spacing: {
                row: "60 cm",
                plant: "20 cm",
                depth: "Standard sowing depth"
            }
        },
        irrigation: {
            waterRequirement: "500–600 mm total; light soil: 10 irrigations; clay loam: 8 irrigations",
            cycles: "Critical at silking and tasseling stages; water shortage reduces yield by 20%",
            criticalStages: ["Silking", "Tasseling"],
            recommendations: [
                "Critical stages: silking and tasseling — do not allow water shortage",
                "Water stress reduces yield by 20%",
                "Light soil: 10 irrigations; clay loam soil: 8 irrigations",
                "Total 500–600 mm water required"
            ]
        },
        nutrients: {
            fym: "10–15 tonnes/ha before last harrowing",
            nitrogen: "100–120 kg/ha; apply 1/3rd before sowing",
            phosphorus: "60 kg/ha; apply 1/3rd before sowing",
            potassium: "40 kg/ha potassium oxide",
            other: [
                "Apply 1/3rd of N and P before sowing as basal dose",
                "Remaining N and P applied as top-dressing at critical stages"
            ]
        },
        harvesting: {
            indicators: "Harvest when sheath turns brownish and grains become hard with <20% moisture",
            methods: [
                "Harvest at right maturity — sheath brownish, grain hard, <20% moisture",
                "Pile harvested crop for 24 hours after harvest",
                "Sun-dry for 5–6 days to reduce moisture to 10–12%"
            ],
            drying: "Sun-dry 5–6 days post-harvest to bring moisture down to 10–12%"
        },
        yield: {
            irrigated: { grain: "Up to 40 quintals/ha (hybrids)", fodder: "High fodder yield at 50 kg/ha seed rate" },
            rainfed: { grain: "10–20 quintals/ha", fodder: "Moderate" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–7", description: "Sown at 60×20 cm spacing; FYM and 1/3rd N+P applied as basal." },
            { stage: "Germination", duration: "Day 7–14", description: "Seeds germinate at 21°C+; seedlings establish." },
            { stage: "Vegetative Growth", duration: "Day 14–50", description: "Rapid vegetative growth; regular irrigation." },
            { stage: "Tasseling", duration: "Day 50–65", description: "Critical irrigation stage — tasseling; water stress reduces yield by 20%." },
            { stage: "Silking", duration: "Day 65–80", description: "Silk emergence; critical irrigation; pollination occurs." },
            { stage: "Grain Fill & Maturity", duration: "Day 80–110", description: "Grain fills and hardens; sheath browns." },
            { stage: "Harvest", duration: "Day 105–110", description: "Harvest when grain <20% moisture; sun-dry 5–6 days." }
        ],
        activities: [
            { month: 4, type: "sowing" },    // May — Kharif sowing
            { month: 5, type: "sowing" },    // June — Kharif sowing
            { month: 6, type: "growing" },   // July — vegetative growth
            { month: 7, type: "growing" },   // August — tasseling/silking
            { month: 8, type: "growing" },   // September — grain fill
            { month: 9, type: "harvesting" },// October — harvest (Kharif) + Rabi sowing
            { month: 10, type: "harvesting" }// November — harvest complete
        ]
    },

    spongeGourd: {
        id: "spongeGourd",
        name: "Sponge Gourd",
        commonName: "Sponge Gourd / Torai (Gilki / Turai)",
        botanicalName: "Luffa cylindrica",
        family: "Cucurbitaceae",
        icon: "🥒",
        image: "/crops/sponge-gourd.jpg",
        regions: ["Punjab", "Uttar Pradesh", "Bihar", "Jharkhand", "Delhi", "Haryana", "Gujarat", "Rajasthan"],
        duration: "16 May – 31 July",
        introduction: {
            description: "Sponge gourd (Torai/Turai/Gilki) is an important vegetable widely grown in tropical and subtropical India with many Ayurvedic medicinal uses. It is very rich in Vitamin A and C. Seed oil treats skin diseases; juice is effective in managing diabetes. UP and Punjab are the largest producing states. Also grown in Brazil, Mexico and Ghana.",
            origin: "Asia (India)",
            areaInIndia: "Uttar Pradesh, Punjab, Bihar, Jharkhand, Delhi, Haryana, Gujarat, Rajasthan",
            production: "UP and Punjab are largest producers in India",
            productivity: "160–200 quintals per hectare",
            nutrition: {
                protein: "Moderate",
                fiber: "Good source of dietary fibre",
                fat: "Low; seed oil used medicinally",
                carbohydrates: "Low in calories"
            }
        },
        healthBenefits: [
            "Rich in Vitamin A and Vitamin C",
            "Seed oil helps cure skin diseases",
            "Juice is effective in managing diabetes",
            "Used in Ayurvedic medicine",
            "Low calorie — good for weight management",
            "Good source of dietary fibre for digestive health"
        ],
        producingStates: ["Uttar Pradesh", "Punjab", "Bihar", "Jharkhand", "Delhi", "Haryana", "Gujarat", "Rajasthan"],
        highestYieldingState: "Uttar Pradesh",
        localNames: {
            English: "Sponge Gourd / Smooth Loofah",
            Hindi: "Turai / Gilki / Nenua",
            Tamil: "Peerkangai",
            Telugu: "Beerakaya",
            Kannada: "Tuppadahirekayi",
            Malayalam: "Peechinga",
            Gujarati: "Turiya",
            Marathi: "Ghosavali",
            Bengali: "Dhundul",
            Punjabi: "Torai"
        },
        climate: {
            conditions: "Warm and humid climate required. Excessive rainfall at flowering and fruiting causes poor yield. Too low temperature delays germination and retards early growth.",
            rainfall: "Moderate; no irrigation needed in rainy season; excessive rain at fruiting reduces yield",
            temperature: "24–37°C required; low temperature causes delayed germination",
            additionalInfo: "North India (Kharif): sow Feb–Mar. South India (Rabi): December. Hilly regions: April–May. Primary calendar window: May 16–July 31."
        },
        soil: {
            types: ["Sandy loam soil", "All soil types with good moisture retention"],
            bestIn: "Sandy loam soil rich in organic matter",
            drainage: "Needs good moisture-holding capacity especially in summer",
            phRange: "5.5–6.5",
            avoid: ["Poor organic matter soil", "Frost-prone areas"]
        },
        landPreparation: [
            "Plough field 2–3 times to achieve fine tilth",
            "Field must be free from weeds",
            "Incorporate 15–20 tons/ha of well-rotted FYM during field preparation",
            "Well-rotted FYM in soil enhances quality and yield"
        ],
        sowingSeasons: [
            { season: "Kharif (North India)", months: "May–July (primary); Feb–Mar also", sowingTime: "May", optimumTime: "May 16 to July 31" },
            { season: "Rabi (South India)", months: "December", sowingTime: "December", optimumTime: "December" },
            { season: "Hills", months: "April–May", sowingTime: "April", optimumTime: "April to May" }
        ],
        seedRate: {
            dibbling: "3.5–4.0 kg/ha depending on variety",
            drilling: "All 4 Kashi varieties: 3.5 kg/ha",
            spacing: {
                row: "3.5 m between rows",
                plant: "75 cm between plants",
                depth: "Standard sowing depth"
            }
        },
        irrigation: {
            waterRequirement: "Twice a week in long dry weather; no irrigation in rainy season; mulching recommended in extreme heat",
            cycles: "Twice weekly in dry weather; monsoon: no irrigation",
            criticalStages: ["Germination", "Flowering", "Fruiting"],
            recommendations: [
                "Irrigate twice a week during long dry spells",
                "No irrigation required in rainy season",
                "Mulching in extreme warm areas to prevent water loss and weed control",
                "Excessive rainfall at flowering/fruiting reduces yield — ensure drainage"
            ]
        },
        nutrients: {
            fym: "15–20 tonnes/ha well-rotted FYM at field preparation",
            nitrogen: "25 kg N/ha as basal + additional 30 kg N/ha at flowering stage",
            phosphorus: "35 kg P/ha as basal",
            potassium: "30 kg K/ha as basal",
            other: [
                "N:P:K ratio 25:35:30 kg/ha",
                "⚠️ Excessive nitrogen at high temperature REDUCES female flower production — do not over-apply N",
                "Additional 30 kg N/ha at flowering stage",
                "Work well-rotted FYM into soil for better yield"
            ]
        },
        harvesting: {
            indicators: "First harvest at 70–80 days after planting; harvest tender and medium-sized fruits",
            methods: [
                "Harvest tender and medium-sized fruits",
                "Harvest at 3–4 day intervals — fruits grow quickly",
                "Do not allow fruits to over-mature on vine"
            ],
            drying: "N/A — consumed fresh"
        },
        yield: {
            irrigated: { grain: "160–200 quintals/ha", fodder: "N/A" },
            rainfed: { grain: "Variable — depends on method, variety and climate", fodder: "N/A" }
        },
        timeline: [
            { stage: "Land Preparation & FYM", duration: "2–3 weeks before sowing", description: "Plough 2–3 times; apply 15–20 t/ha well-rotted FYM; weed-free field." },
            { stage: "Sowing", duration: "May 16 – July 31", description: "Sow at 3.5–4.0 kg/ha; spacing 3.5 m × 75 cm; apply N:P:K 25:35:30 as basal." },
            { stage: "Germination & Vine Growth", duration: "Day 1–30", description: "Irrigate twice weekly in dry spells; warm humid conditions; no irrigation in monsoon." },
            { stage: "Flowering", duration: "Day 30–60", description: "Apply additional 30 kg N/ha; avoid excess N + high temp (reduces female flowers)." },
            { stage: "Fruiting", duration: "Day 60–80", description: "Fruits develop; avoid excessive rain; harvest begins at 70–80 DAS." },
            { stage: "Harvest", duration: "Day 70–80 onwards; every 3–4 days", description: "Harvest tender and medium fruit every 3–4 days throughout season." }
        ],
        activities: [
            { month: 1, type: "sowing" },    // February — North India sowing
            { month: 3, type: "sowing" },    // April — hills sowing
            { month: 4, type: "sowing" },    // May — primary sowing
            { month: 5, type: "growing" },   // June — vine growth/flowering
            { month: 6, type: "growing" },   // July — fruiting
            { month: 7, type: "harvesting" },// August — harvest
            { month: 8, type: "harvesting" },// September — harvest continues
            { month: 11, type: "sowing" }    // December — South India sowing
        ]
    },
    sugarcane: {
        id: "sugarcane",
        name: "Sugarcane",
        commonName: "Sugarcane (Ganna / Ikshu)",
        botanicalName: "Saccharum officinarum",
        family: "Gramineae (Poaceae)",
        icon: "🎋",
        image: "/crops/sugarcane.jpg",
        regions: ["Uttar Pradesh", "Punjab", "Haryana", "Bihar", "Uttarakhand", "Karnataka", "Tamil Nadu", "Maharashtra", "Andhra Pradesh", "Gujarat", "Madhya Pradesh"],
        duration: "Subtropical: 1 Sep – 31 Oct; Tropical: 1 Jun – 31 Jul",
        introduction: {
            description: "Sugarcane is a tall perennial grass (2–6 m) with jointed fibrous sucrose-rich stalks. It is native to tropical India and is the main source of sugar, Gur and Khandsari. 2/3 of India's cane is used for Gur/Khandsari; 1/3 goes to sugar factories. Bagasse (crushed residue) is used for paper manufacturing. It also provides raw material for alcohol and biofuel. UP has ~50% of India's cane area.",
            origin: "Tropical India and Southeast Asia",
            areaInIndia: "UP (~50% of cane area), Maharashtra, Karnataka, Tamil Nadu, AP, Gujarat, Bihar, Haryana, Punjab",
            production: "Highest value of production among commercial crops in India; UP leads followed by Maharashtra",
            productivity: "350–400 quintals/acre",
            nutrition: {
                protein: "N/A — sugar/juice crop",
                fiber: "Bagasse (high fibre residue) used for paper and fuel",
                fat: "N/A",
                carbohydrates: "Very high sucrose content in stalk internodes"
            }
        },
        healthBenefits: [
            "Primary source of sugar, jaggery (Gur) and Khandsari",
            "Raw material for alcohol and biofuel production",
            "Bagasse used for paper manufacturing (eco-friendly alternative to wood)",
            "Provides productive fodder for livestock",
            "Natural energy source — rich in sucrose"
        ],
        producingStates: ["Uttar Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "Andhra Pradesh", "Gujarat", "Bihar", "Haryana", "Punjab"],
        highestYieldingState: "Uttar Pradesh",
        localNames: {
            English: "Sugarcane",
            Hindi: "Ganna / Ikshu",
            Tamil: "Karumbu",
            Telugu: "Cheruku",
            Kannada: "Kabbu",
            Malayalam: "Karimbu",
            Gujarati: "Shero",
            Marathi: "Oos",
            Bengali: "Aakh",
            Punjabi: "Ganna"
        },
        climate: {
            conditions: "Tropical crop; also grown in subtropics (North India). Grown from 35°N to 35°S, sea level to 1000 m altitude.",
            rainfall: "1100–1500 mm well-distributed; abundant during vegetative growth + dry ripening period. Can survive on 500 mm; above 1500 mm causes lodging.",
            temperature: "20–26°C optimal; warm weather required for maturity; high sunshine at end of season for high sugar content",
            additionalInfo: "Subtropical planting: Sep–Oct and Feb–Mar (spring). Tropical planting: Jun–Aug (Adsali), Jan–Feb and Oct–Nov (Eksali)."
        },
        soil: {
            types: ["Alluvial soil", "Light clay soil", "Clay loam soil"],
            bestIn: "Moist clay-loam with good drainage — best for sugarcane",
            drainage: "Good drainage necessary; moist but not waterlogged",
            phRange: "6.5–7.5",
            avoid: ["Sandy soil without amendment", "Waterlogged soil", "Excessive rainfall areas (>1500 mm causes lodging)"]
        },
        landPreparation: [
            "Grow green manure crop (Dhaincha 13 kg seed/acre or Greengram 6 kg seed/acre) before sugarcane and incorporate in-situ using tractor-drawn disc harrow",
            "Apply FYM/compost at 4–5 t/acre",
            "Apply Azospirillum or Gluconoacetobacter at 4 kg/acre in 2 split doses at 30 and 60 DAP"
        ],
        sowingSeasons: [
            { season: "Subtropical — Autumn", months: "September–October", sowingTime: "September", optimumTime: "September to October" },
            { season: "Subtropical — Spring", months: "February–March", sowingTime: "February", optimumTime: "February to March" },
            { season: "Tropical — Adsali", months: "June–August", sowingTime: "June", optimumTime: "June to August" },
            { season: "Tropical — Eksali", months: "October–November / January–February", sowingTime: "October", optimumTime: "October to February" }
        ],
        seedRate: {
            dibbling: "45 quintals/acre at 90 cm spacing (12 setts/metre row)",
            drilling: "Single budded setts (12/m): 53,000–53,500 setts/acre · Single budded (end-to-end): 31,000–31,500 setts/acre (40–50% seed saving) · Two budded (end-to-end): 26,500–27,000/acre · Three budded: 17,500–18,000/acre",
            spacing: {
                row: "75 cm (less fertile/late planting/drought) · 90 cm (fertile soil/spring) · 120 cm (autumn + intercrops)",
                plant: "End-to-end or 12 setts/metre",
                depth: "Furrow planting; seed treatment mandatory"
            }
        },
        irrigation: {
            waterRequirement: "Pre-monsoon: every 10 days; Monsoon: as needed; Post-monsoon: every 25 days",
            cycles: "Pre-monsoon: 10-day interval; Post-monsoon: 25-day interval",
            criticalStages: ["Germination and establishment", "Grand growth period", "Ripening (reduce irrigation for sugar accumulation)"],
            recommendations: [
                "Pre-monsoon: irrigate every 10 days",
                "Monsoon: irrigate only as needed based on rainfall",
                "Post-monsoon: irrigate every 25 days",
                "Reduce irrigation at ripening to promote sucrose accumulation"
            ]
        },
        nutrients: {
            fym: "FYM/compost 4–5 t/acre; green manure crop incorporated in-situ before planting",
            nitrogen: "Plant crop: 60 kg N/acre; Ratoon: 90 kg N/acre. Apply 50 kg Urea/acre after planting + 50 kg Urea/acre at 90 DAP with earthing up",
            phosphorus: "Plant crop: 20 kg P/acre; apply 50 kg DAP/acre in furrows before planting",
            potassium: "Plant crop: 20 kg K/acre; apply 33 kg MOP/acre in furrows before planting",
            other: [
                "Plant crop blanket dose: 60:20:20 kg NPK/acre",
                "Ratoon blanket dose: 90:20:20 kg NPK/acre",
                "Apply 50 kg DAP + 33 kg MOP before planting in furrows",
                "Apply 50 kg Urea after planting; repeat 50 kg Urea at 90 DAP with earthing up",
                "Biofertilizer: Azospirillum or Gluconoacetobacter at 4 kg/acre in 2 splits at 30 and 60 DAP",
                "Seed treatment: 0.1% Carbendazim (100g/100L) for 5 min + Moist Hot Air 54°C for 1 hour"
            ]
        },
        harvesting: {
            indicators: "12–18 months crop duration; harvest when sucrose content is at peak; dry weather at ripening maximizes sugar content",
            methods: [
                "Cut cane at ground level with sharp blade",
                "Remove trash (dry leaves) before or after cutting",
                "Send to factory within 24–48 hours to prevent sucrose loss",
                "Ratoon management: allow regrowth from stubble for next crop"
            ],
            drying: "N/A — send to factory promptly; bagasse (residue) used for paper/fuel"
        },
        yield: {
            irrigated: { grain: "350–400 quintals/acre; varieties up to 117.7 t/ha (Co 8371)", fodder: "Bagasse used for paper/fuel; tops used as fodder" },
            rainfed: { grain: "Lower yield; depends on rainfall distribution", fodder: "Bagasse and tops as fodder" }
        },
        timeline: [
            { stage: "Green Manure & Land Prep", duration: "6–8 weeks before planting", description: "Grow Dhaincha/greengram; incorporate in-situ; apply FYM 4–5 t/acre." },
            { stage: "Seed Treatment & Planting", duration: "September–October (subtropical)", description: "Treat setts in Carbendazim 0.1% for 5 min + hot air 54°C for 1 hour; plant at 90 cm spacing in furrows; apply DAP + MOP + Urea." },
            { stage: "Germination & Establishment", duration: "Month 1–2", description: "Setts germinate; pre-monsoon irrigation every 10 days; 1st Azospirillum dose at 30 DAP." },
            { stage: "Grand Growth Period", duration: "Month 2–10", description: "Rapid height gain; 2nd biofertilizer at 60 DAP; earthing up at 90 DAP with Urea top-dress; post-monsoon irrigation every 25 days." },
            { stage: "Ripening", duration: "Month 10–14", description: "Reduce irrigation; dry weather and sunshine maximise sucrose; cane reaches 2–6 m height." },
            { stage: "Harvest", duration: "Month 12–18", description: "Cut at ground level; dispatch to factory within 24–48 hrs; manage ratoon for next crop." }
        ],
        activities: [
            { month: 1, type: "growing" },   // February — spring planting (subtropical)
            { month: 5, type: "sowing" },    // June — Adsali planting (tropical)
            { month: 6, type: "growing" },   // July — growing
            { month: 7, type: "growing" },   // August — grand growth
            { month: 8, type: "sowing" },    // September — autumn planting (subtropical)
            { month: 9, type: "sowing" },    // October — Eksali planting (tropical)
            { month: 10, type: "growing" },  // November — growing
            { month: 11, type: "growing" },  // December — growing
            { month: 0, type: "harvesting" } // January — harvest (Adsali)
        ]
    },
    ashGourd: {
        id: "ashGourd",
        name: "Ash Gourd",
        commonName: "Ash Gourd / Chinese Watermelon (Kumbalanga)",
        botanicalName: "Benincasa hispida",
        family: "Cucurbitaceae",
        icon: "🍈",
        image: "/crops/ash-gourd.jpg",
        regions: ["Maharashtra", "Kerala", "West Bengal", "Karnataka", "Tamil Nadu", "Andhra Pradesh"],
        duration: "8 February – 1 July (two windows: Feb–Mar and Jun–Jul)",
        introduction: {
            description: "Ash gourd (Chinese watermelon) is a vine crop native to South Asia, spherical with a powdery ash-colored exterior. It tastes like cucumber and is widely used in Indian cuisine and Ayurvedic medicine. It has 90% water content, is low in calories and rich in vitamins C, B, manganese, copper, phosphorus, iron, magnesium and antioxidants (flavonoids and carotenes).",
            origin: "South Asia (India)",
            areaInIndia: "Mainly South India — Maharashtra, Kerala, West Bengal, Karnataka, Tamil Nadu, Andhra Pradesh",
            production: "Important vegetable crop in South India; Ayurvedic medicine ingredient",
            productivity: "90–150 days; yield varies by variety and season",
            nutrition: {
                protein: "Low in protein",
                fiber: "Moderate dietary fibre",
                fat: "Low in fat",
                carbohydrates: "Low; 90% water content"
            }
        },
        healthBenefits: [
            "Low calorie — excellent for weight management",
            "90% water content — highly hydrating",
            "Rich in Vitamin C and Vitamin B",
            "Good source of manganese, copper, phosphorus, iron and magnesium",
            "Rich in antioxidants (flavonoids and carotenes)",
            "Used in Ayurvedic medicine for centuries"
        ],
        producingStates: ["Maharashtra", "Kerala", "West Bengal", "Karnataka", "Tamil Nadu", "Andhra Pradesh"],
        highestYieldingState: "Kerala",
        localNames: {
            English: "Ash Gourd / Chinese Watermelon / Wax Gourd",
            Hindi: "Petha",
            Tamil: "Poosanikkai",
            Telugu: "Boodida Gummadi",
            Kannada: "Kumbalakayi",
            Malayalam: "Kumbalanga",
            Gujarati: "Kohlu",
            Marathi: "Kohla",
            Bengali: "Chal Kumra"
        },
        climate: {
            conditions: "Thrives in extremely humid environments with heavy rainfall. Grows in hot regions — susceptible to frost damage. Main producing region is South India.",
            rainfall: "Heavy rainfall preferred; high humidity ideal",
            temperature: "Hot and humid; frost sensitive",
            additionalInfo: "Two growing windows: February–March and June–July. Grown primarily in South Indian states."
        },
        soil: {
            types: ["Sandy loam soil"],
            bestIn: "Sandy loam soil — ideal for ash gourd",
            drainage: "Good drainage; hand weeding followed by mulching for weed control",
            phRange: "6.0–6.5",
            avoid: ["Heavy clay soil", "Frost-prone areas", "Waterlogged soil"]
        },
        landPreparation: [
            "Plough field 3–4 times to fine tilth",
            "Apply well-decomposed cow dung and neem cake before last ploughing",
            "Divide field into pits of 30×30×30 cm at 4.5 m × 2 m spacing",
            "Mix well-decomposed fertilizer with topsoil in each pit",
            "Hand weeding for weed control; mulching once crop is grown",
            "Irrigate soil before sowing"
        ],
        sowingSeasons: [
            { season: "Window 1 (Summer)", months: "February–March", sowingTime: "February", optimumTime: "February to March" },
            { season: "Window 2 (Kharif)", months: "June–July", sowingTime: "June", optimumTime: "June to July" }
        ],
        seedRate: {
            dibbling: "2–3 kg/acre; 5–6 seeds per pit at 1–2 cm depth; do not sow deeper (delays germination)",
            drilling: "Seed treatment mandatory before sowing",
            spacing: {
                row: "4.5 m between rows",
                plant: "2 m between plants",
                depth: "1–2 cm — avoid deep sowing; seeds germinate in 4–5 days"
            }
        },
        irrigation: {
            waterRequirement: "Every 3–4 days during initial growth; every alternate day during flowering and fruiting",
            cycles: "Initial: every 3–4 days; Flowering/fruiting: every alternate day; Rainy season: check soil moisture before irrigating",
            criticalStages: ["Initial establishment", "Flowering", "Fruit development"],
            recommendations: [
                "Irrigate soil before sowing",
                "Initial growth: water every 3–4 days depending on climate",
                "Flowering and fruiting: water every alternate day or more frequently",
                "Rainy season: check soil moisture and rainfall before irrigating"
            ]
        },
        nutrients: {
            fym: "10 kg FYM/pit as basal before last ploughing; also neem cake and cow dung before last ploughing",
            nitrogen: "100 g N/pit (in 6:12:12 mix) as basal + 10 g N/pit at 30 DAS as top-dressing",
            phosphorus: "100 g P/pit (in 6:12:12 NPK mix) as basal",
            potassium: "100 g K/pit (in 6:12:12 NPK mix) as basal",
            other: [
                "Seed treatment: soak in water then treat with Carbendazim, Trichoderma viride or Pseudomonas fluorescence to protect from soil-borne fungi",
                "Basal: 10 kg FYM + 100 g 6:12:12 NPK per pit",
                "Top-dress: 10 g N per pit at 30 DAS",
                "Pest management: downy mildew, mosaic, powdery mildew, fruit flies, pumpkin beetle, Epilachna beetle, aphids",
                "Control: remove damaged leaves/flowers/fruits; neem oil; regular inspection; insecticide spray if needed"
            ]
        },
        harvesting: {
            indicators: "Ready in 90–150 days after sowing; both immature (for consumption) and mature (for seed production) fruits are harvested",
            methods: [
                "Immature fruits: harvested for fresh consumption",
                "Mature fruits: harvested for seed production purposes",
                "Harvest timing depends on market requirements and variety"
            ],
            drying: "N/A — consumed fresh; mature fruits stored for seed production"
        },
        yield: {
            irrigated: { grain: "Yield varies 90–150 days after sowing depending on variety and market", fodder: "N/A" },
            rainfed: { grain: "Good yield in high rainfall / humid conditions", fodder: "N/A" }
        },
        timeline: [
            { stage: "Seed Treatment & Pit Prep", duration: "Pre-sowing", description: "Soak seeds; treat with Carbendazim/Trichoderma/Pseudomonas; prepare pits 30×30×30 cm; mix FYM+NPK with topsoil; irrigate before sowing." },
            { stage: "Sowing", duration: "Day 0", description: "Sow 5–6 seeds/pit at 1–2 cm depth; germination in 4–5 days." },
            { stage: "Germination & Establishment", duration: "Day 4–15", description: "Seedlings emerge; water every 3–4 days; hand weed." },
            { stage: "Vegetative Growth & Vine Spread", duration: "Day 15–60", description: "Vines spread; N top-dress at 30 DAS (10 g N/pit); mulch for weed control." },
            { stage: "Flowering & Fruit Set", duration: "Day 60–90", description: "Flowers appear; increase irrigation to every alternate day." },
            { stage: "Fruit Development & Harvest", duration: "Day 90–150", description: "Immature fruits for market; mature fruits for seed production; harvest window by variety." }
        ],
        activities: [
            { month: 1, type: "sowing" },    // February — Window 1 sowing
            { month: 2, type: "growing" },   // March — vegetative growth
            { month: 3, type: "growing" },   // April — vine spread
            { month: 4, type: "harvesting" },// May — harvest (Window 1)
            { month: 5, type: "sowing" },    // June — Window 2 sowing
            { month: 6, type: "growing" },   // July — vegetative growth
            { month: 7, type: "growing" },   // August — flowering
            { month: 8, type: "harvesting" } // September — harvest (Window 2)
        ]
    },
    greenGram: {
        id: "greenGram",
        name: "Green Gram",
        commonName: "Green Gram / Moong Dal (Moong Beans)",
        botanicalName: "Vigna radiata",
        family: "Leguminosae (Fabaceae)",
        icon: "🫘",
        image: "/crops/green-gram.jpg",
        regions: ["Odisha", "Maharashtra", "Andhra Pradesh", "Madhya Pradesh", "Gujarat", "Rajasthan", "Bihar"],
        duration: "1 June – 31 July (Kharif); also Rabi and Summer seasons",
        introduction: {
            description: "Green gram (Moong dal) is an important pulse crop and a rich source of high-quality protein. It is oval, green in color and consumed as sprouts, whole grain and dal. India is the largest producer and consumer of green gram. Suitable for all 3 seasons (Kharif, Rabi and Summer) and relevant to multiple intercropping systems.",
            origin: "India and Central Asia",
            areaInIndia: "Odisha, Maharashtra, AP, MP, Gujarat, Rajasthan, Bihar; commonly cultivated throughout India",
            production: "India is world's largest producer and consumer of green gram",
            productivity: "Kharif: 600–700 kg/ha; Summer: 1100–1300 kg/ha",
            nutrition: {
                protein: "High quality protein — rich source",
                fiber: "High fibre — easy to digest",
                fat: "Low",
                carbohydrates: "Moderate"
            }
        },
        healthBenefits: [
            "Rich in high-quality protein",
            "High in dietary fibre — easy to digest",
            "Good source of iron",
            "Helps control blood pressure",
            "Low glycaemic index — good for diabetics",
            "Consumed as sprouts for added nutritional benefits"
        ],
        producingStates: ["Odisha", "Maharashtra", "Andhra Pradesh", "Madhya Pradesh", "Gujarat", "Rajasthan", "Bihar"],
        highestYieldingState: "Maharashtra",
        localNames: {
            English: "Green Gram / Mung Bean",
            Hindi: "Moong / Moong Dal",
            Tamil: "Paasipayaru",
            Telugu: "Pesalu",
            Kannada: "Hesarukalu",
            Malayalam: "Cherupayar",
            Gujarati: "Mag",
            Marathi: "Mugachi Dal",
            Bengali: "Mug Dal"
        },
        climate: {
            conditions: "Warm and humid atmosphere; water logging and cloudy weather are harmful. Rainfed crop suitable for all 3 seasons.",
            rainfall: "Moderate rainfall; no waterlogging",
            temperature: "25–35°C optimal; warm conditions throughout growing period",
            additionalInfo: "Kharif (Jun–Jul) is primary season; March–June also suitable. Sensitive to waterlogging — drainage critical."
        },
        soil: {
            types: ["Loamy soil", "Sandy loam soil"],
            bestIn: "Loamy and sandy loam soil with good drainage",
            drainage: "Good drainage essential — very sensitive to waterlogging",
            phRange: "Neutral to slightly acidic",
            avoid: ["Saline soil", "Waterlogged soil", "Heavy clay soil"]
        },
        landPreparation: [
            "1–2 ploughings required; field should be weed-free and well-levelled",
            "After harvesting previous crop, irrigate immediately for summer season crop",
            "Planking required in summer season to prevent moisture loss from soil",
            "Incorporate 10–15 quintal/ha FYM into soil during soil preparation"
        ],
        sowingSeasons: [
            { season: "Kharif (Primary)", months: "June–July", sowingTime: "June", optimumTime: "June to July" },
            { season: "Rabi", months: "October–November", sowingTime: "October", optimumTime: "October to November" },
            { season: "Summer (Zaid)", months: "March–June", sowingTime: "March", optimumTime: "March to June" }
        ],
        seedRate: {
            dibbling: "Kharif: 12–16 kg/ha; Rabi and Summer: 20–25 kg/ha",
            drilling: "Sow at 5–7 cm depth",
            spacing: {
                row: "Kharif: 45 cm; Rabi/Summer: 30 cm",
                plant: "10 cm (all seasons)",
                depth: "5–7 cm minimum"
            }
        },
        irrigation: {
            waterRequirement: "Rainfed crop — minimal irrigation needed; 5–6 irrigations in summer season",
            cycles: "Summer: 5–6 irrigations at 12–15 day intervals; Kharif: rainfed",
            criticalStages: ["Late flowering", "Early pod filling"],
            recommendations: [
                "Primarily rainfed — excess irrigation not required",
                "Summer season: 5–6 irrigations at 12–15 day intervals",
                "Critical stages: late flowering and early pod filling — do not miss irrigation",
                "Drainage is crucial — very sensitive to waterlogging",
                "After harvesting previous crop, irrigate immediately for summer crop establishment"
            ]
        },
        nutrients: {
            fym: "10–15 quintal/ha (10–15 CL/ha) FYM incorporated during soil preparation",
            nitrogen: "25 kg N/ha at sowing",
            phosphorus: "25–40 kg P₂O₅/ha at sowing",
            potassium: "As per soil test",
            other: [
                "Apply P and N as basal dose at time of sowing",
                "Being a legume, relies partially on biological nitrogen fixation",
                "Harvest when 85% of pods are fully matured"
            ]
        },
        harvesting: {
            indicators: "Harvest when 85% of pods are fully matured; timely harvest maximizes quality and minimizes loss",
            methods: [
                "Harvest when 85% pods are fully mature",
                "Thresh seeds and clean efficiently after harvest"
            ],
            drying: "Sun-dry after threshing; clean and store"
        },
        yield: {
            irrigated: { grain: "Summer: 1100–1300 kg/ha", fodder: "N/A" },
            rainfed: { grain: "Kharif: 600–700 kg/ha", fodder: "N/A" }
        },
        timeline: [
            { stage: "Sowing", duration: "June–July (Kharif)", description: "Sow at 12–16 kg/ha at 45×10 cm spacing, 5–7 cm deep; apply N + P as basal." },
            { stage: "Germination & Establishment", duration: "Day 5–10", description: "Seedlings emerge; ensure drainage; weed-free field." },
            { stage: "Vegetative Growth", duration: "Day 10–40", description: "Rapid growth; warm humid conditions; rainfed primarily." },
            { stage: "Late Flowering", duration: "Day 40–55", description: "Critical irrigation stage; do not miss irrigation." },
            { stage: "Early Pod Filling", duration: "Day 55–70", description: "Second critical irrigation stage; pods fill rapidly." },
            { stage: "Harvest", duration: "Day 65–135 (variety dependent)", description: "When 85% pods fully matured; thresh and clean seeds efficiently." }
        ],
        activities: [
            { month: 2, type: "sowing" },    // March — summer/zaid sowing
            { month: 4, type: "growing" },   // May — growing (summer)
            { month: 5, type: "sowing" },    // June — Kharif sowing
            { month: 6, type: "sowing" },    // July — Kharif sowing
            { month: 7, type: "growing" },   // August — vegetative growth
            { month: 8, type: "growing" },   // September — pod filling
            { month: 9, type: "harvesting" },// October — harvest (Kharif)
            { month: 10, type: "sowing" }    // November — Rabi sowing
        ]
    },
    isabgol: {
        id: "isabgol",
        name: "Isabgol",
        commonName: "Isabgol / Psyllium (Isabgul)",
        botanicalName: "Plantago ovata Forsk.",
        family: "Plantaginaceae",
        icon: "🌾",
        image: "/crops/isabgol.jpg",
        regions: ["Maharashtra", "Gujarat", "Madhya Pradesh"],
        duration: "1 October – 30 November (Rabi — sow mid-November)",
        introduction: {
            description: "Isabgol is a medicinal Rabi crop whose seeds are rich in dietary fibre (psyllium husk). It is mainly grown in Rajasthan, Gujarat and MP. The word 'isabgol' derives from Persian 'isap' (horse) and 'ghol' (ear), describing the seed shape. The plant grows 30–40 cm tall; seeds enclosed in capsules that open at maturity. Any moisture during maturity can destroy the entire crop.",
            origin: "West Asia and Mediterranean region; introduced to India via North Gujarat",
            areaInIndia: "Rajasthan, Gujarat, Madhya Pradesh, Haryana, Karnataka, Punjab, UP",
            production: "Major medicinal/dietary fibre crop; Gujarat seed yield 800–1000 kg/ha",
            productivity: "Seed: 800–1000 kg/ha; Straw: ~2× seed yield (used as fodder)",
            nutrition: {
                protein: "Moderate",
                fiber: "Extremely high dietary fibre — primary medicinal use",
                fat: "Low",
                carbohydrates: "Moderate"
            }
        },
        healthBenefits: [
            "Rich in dietary fibre — relieves constipation and mild diarrhoea",
            "Lowers risk of cardiovascular diseases",
            "Relieves acidity and promotes gut health",
            "Helps in weight management",
            "Lowers blood cholesterol",
            "Treats piles and fissures"
        ],
        producingStates: ["Rajasthan", "Gujarat", "Madhya Pradesh", "Haryana", "Karnataka", "Punjab", "Uttar Pradesh"],
        highestYieldingState: "Gujarat",
        localNames: {
            English: "Isabgol / Psyllium / Blond Psyllium",
            Hindi: "Isabgol / Isabgul",
            Gujarati: "Isabgol",
            Marathi: "Isabgol",
            Rajasthani: "Isabgol"
        },
        climate: {
            conditions: "Cool and dry climate required. Rabi crop. Any moisture/rain at maturity can destroy the entire crop. Winter rainfall regions not suitable.",
            rainfall: "50–125 cm annually; dry conditions essential at maturity",
            temperature: "Germination: 15–20°C; Maturity: 30–35°C (warm dry conditions)",
            additionalInfo: "Sow mid-November when chances of unseasonal rain are lowest. Dry heat at maturity is essential. High humidity at maturity = total seed loss."
        },
        soil: {
            types: ["Sandy loam soil", "Light sandy soil", "Well-drained sandy to sandy loam"],
            bestIn: "Well-drained sandy loam; must not retain water; free from chemical pesticide contamination",
            drainage: "Well-drained — waterlogging damages crop; excess moisture causes disease",
            phRange: "7.2–7.9",
            avoid: ["Heavy clay soil", "Water-retaining soil", "Chemically contaminated soil", "Winter rainfall regions"]
        },
        landPreparation: [
            "Plough and harrow to fine tilth for better germination",
            "Remove all weeds and clods from previous crop",
            "Divide field into smaller plots to facilitate proper irrigation",
            "Apply 10–15 tonnes of well-decomposed FYM/compost (not from human excreta or city waste) at last ploughing",
            "Apply 5% Aldrin dust during last ploughing to control white grub infestation"
        ],
        sowingSeasons: [
            { season: "Rabi (Primary)", months: "Mid-November", sowingTime: "Mid-November", optimumTime: "Mid-November — when risk of unseasonal rain is lowest" }
        ],
        seedRate: {
            dibbling: "3–4 kg/acre (8–9 kg/ha); bold, disease-free seeds from previous year's crop",
            drilling: "Sow in rows 15 cm apart; do NOT sow deeply — seeds are tiny; mix with soil or sieved FYM for uniform distribution",
            spacing: {
                row: "15 cm between rows",
                plant: "Thin sowing — higher seed rate increases downy mildew severity",
                depth: "Shallow — seeds very small; do not sow deep; irrigate immediately after sowing at slow flow rate"
            }
        },
        irrigation: {
            waterRequirement: "Only 3 irrigations in sandy loam soil",
            cycles: "1st: immediately after sowing (slow flow); 2nd: 30 DAS; 3rd: 70 DAS",
            criticalStages: ["Immediately after sowing", "30 DAS (vegetative)", "70 DAS (reproductive)"],
            recommendations: [
                "Irrigate immediately after sowing at slow flow rate — fast flow buries seeds or carries them to one end",
                "If seeds don't germinate after 6–7 days, irrigate again",
                "2nd irrigation at 30 DAS",
                "3rd and final irrigation at 70 DAS",
                "Only 3 total irrigations needed on sandy loam soil",
                "No irrigation at maturity — any moisture destroys crop"
            ]
        },
        nutrients: {
            fym: "10–15 tonnes/ha well-decomposed FYM at last ploughing (not human excreta/city waste)",
            nitrogen: "Low nitrogen requirement — do not over-apply",
            phosphorus: "High phosphorus requirement — apply adequate P for optimum yield",
            potassium: "As per soil test",
            other: [
                "Low N, high P nutrition for optimum yield",
                "Use organic manures: green manure, FYM, vermicompost",
                "Soil must be free from chemical contamination",
                "Powdery mildew: spray 0.2% wettable sulphur 2–3 times at 2-week intervals",
                "Downy mildew: spray 0.1% Bavistin immediately on symptom appearance, repeat after 2 weeks",
                "Higher seed rate increases downy mildew severity — avoid over-seeding"
            ]
        },
        harvesting: {
            indicators: "Ready 5–6 months after sowing; capsules open at maturity; harvest close to ground in early morning to avoid seed shattering",
            methods: [
                "Harvest in early morning hours to prevent seed shattering",
                "Cut close to ground",
                "Heap harvested plants in clean threshing yard",
                "After 2 days, thresh by trampling with tractor or bullock",
                "Seeds separated from plant; straw used as animal fodder"
            ],
            drying: "Sun-dry before threshing; thresh after 2 days in heap"
        },
        yield: {
            irrigated: { grain: "800–1000 kg/ha seeds (Gujarat average); higher with better conditions", fodder: "Straw at ~2× seed yield — used as animal fodder" },
            rainfed: { grain: "Lower yield — highly sensitive to moisture conditions", fodder: "Proportional straw yield" }
        },
        timeline: [
            { stage: "Land Preparation", duration: "October–early November", description: "Plough to fine tilth; apply FYM 10–15 t/ha; Aldrin 5% at last ploughing for white grub." },
            { stage: "Sowing", duration: "Mid-November", description: "Sow seeds at 8–9 kg/ha in rows 15 cm apart; shallow; mix with soil/FYM; irrigate immediately at slow flow." },
            { stage: "Germination", duration: "Day 6–10", description: "Seeds germinate; re-irrigate if not germinated by day 6–7." },
            { stage: "Vegetative Growth", duration: "Nov–Jan (Day 1–60)", description: "Cool dry growth period; monitor for downy mildew/powdery mildew; 2nd irrigation at 30 DAS." },
            { stage: "Reproductive / Grain Fill", duration: "Jan–Mar (Day 60–120)", description: "Flowering and seed fill; 3rd irrigation at 70 DAS; ensure dry conditions; no more irrigation." },
            { stage: "Maturity & Harvest", duration: "5–6 months after sowing (Apr–May)", description: "Capsules open; harvest in early morning close to ground; heap and thresh after 2 days." }
        ],
        activities: [
            { month: 9, type: "sowing" },    // October — land prep / early sowing
            { month: 10, type: "sowing" },   // November — mid-Nov sowing (primary)
            { month: 11, type: "growing" },  // December — vegetative growth
            { month: 0, type: "growing" },   // January — vegetative/flowering
            { month: 1, type: "growing" },   // February — grain fill
            { month: 2, type: "growing" },   // March — maturation
            { month: 3, type: "harvesting" } // April — harvest
        ]
    },
    palmarosa: {
        id: "palmarosa",
        name: "Palmarosa",
        commonName: "Palmarosa (Gandabel / Rosha Grass)",
        botanicalName: "Cymbopogon martinii",
        family: "Poaceae",
        icon: "🌾",
        image: "/crops/palmarosa.jpg",
        regions: ["Madhya Pradesh", "Maharashtra"],
        duration: "1 July – 31 July (Central India)",
        introduction: {
            description: "Palmarosa is a wild aromatic grass native to South Asia whose fragrant leaves, stems and flowers are used to extract essential oil rich in geraniol. It has antiviral, antibacterial and antiseptic properties, widely used in aromatherapy, skin care, digestion, and fever/infection treatment. Commercial cultivation has expanded across Tamil Nadu, UP, Rajasthan, Karnataka, Maharashtra, MP, AP and Gujarat.",
            origin: "South Asia (India — wild in MP, Karnataka, UP, AP, Maharashtra forests)",
            areaInIndia: "Commercial: Tamil Nadu, UP, Rajasthan, Karnataka, Maharashtra, MP, AP, Gujarat",
            production: "Important aromatic/essential oil crop with growing international demand",
            productivity: "30–40 tonnes fresh yield per hectare per year",
            nutrition: {
                protein: "N/A — aromatic/oil crop",
                fiber: "N/A",
                fat: "Essential oil (primary product) — rich in geraniol",
                carbohydrates: "N/A"
            }
        },
        healthBenefits: [
            "Antiviral and antiseptic — reduces fevers and fights bacterial infections",
            "Aromatherapy uses: relaxes muscles, alleviates stress, fatigue, anxiety and nervousness",
            "Facial skin care: natural antiseptic — reduces wrinkles, sun damage, heals broken capillaries",
            "Promotes healthy digestion",
            "Antibacterial properties in wound care",
            "Geraniol-rich oil valued in perfumery and cosmetics"
        ],
        producingStates: ["Madhya Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "Uttar Pradesh", "Andhra Pradesh", "Rajasthan", "Gujarat"],
        highestYieldingState: "Madhya Pradesh",
        localNames: {
            English: "Palmarosa / Rosha Grass",
            Hindi: "Gandabel / Gandhej / Rosha",
            Tamil: "Palmarosa",
            Kannada: "Palmarosa",
            Gujarati: "Palmarosa"
        },
        climate: {
            conditions: "Requires high temperature, humidity and plenty of sunshine. Not suitable for frost-prone areas.",
            rainfall: "90–150 cm annually",
            temperature: "15–35°C ideal throughout growing period",
            additionalInfo: "Transplanted just before monsoon onset; grows well in both rainy and irrigated conditions. Harvest in dry weather only — not during monsoon or when dew is on ground."
        },
        soil: {
            types: ["Sandy loam soil", "Loamy soil", "Heavy fertile soil"],
            bestIn: "Well-drained loamy soil rich in organic matter and nutrients",
            drainage: "Good drainage essential — poor drainage reduces yield and oil content",
            phRange: "6.5–7.5",
            avoid: ["Poorly drained soil", "Frost-prone areas", "Soil with low fertility (reduces oil content)"]
        },
        landPreparation: [
            "Plough land 2–3 times to produce fine tilth",
            "Trowel and level field for proper water drainage",
            "Enrich soil with 8–10 tonnes of manure",
            "Remove all stubble and weeds before sowing"
        ],
        sowingSeasons: [
            { season: "Kharif (Central India)", months: "July", sowingTime: "July", optimumTime: "Just before monsoon onset (June–July)" }
        ],
        seedRate: {
            dibbling: "2 seedlings per hill (to prevent seedling mortality)",
            drilling: "Propagated by seeds for large-scale commercial; also by slips. Raise seedlings in nursery in lines 15–20 cm apart on raised beds; transplant in 3–4 weeks.",
            spacing: {
                row: "30–60 cm between rows",
                plant: "30–60 cm between seedlings within rows",
                depth: "Planted firmly but not deeply; transplant in evening to avoid transplantation shock"
            }
        },
        irrigation: {
            waterRequirement: "Every 10–12 days in dry summer heat; do not overwater; irrigate only when soil feels slightly dry",
            cycles: "10–12 day intervals in summer; flood irrigation for pest control (white grubs, termites)",
            criticalStages: ["After transplanting (light irrigation)", "Gap-filling at 10–12 days", "Summer growing period"],
            recommendations: [
                "Light irrigation immediately after transplanting",
                "Gap-filling (replace dead seedlings) after 10–12 days",
                "Irrigate every 10–12 days in dry summer heat",
                "Do NOT irrigate 7–8 days before harvest",
                "Flood irrigation to control white grubs and termites",
                "For severe termite: add Chlorpyriphos 20 EC to flood irrigation water"
            ]
        },
        nutrients: {
            fym: "8–10 t/ha manure during land preparation; fertilizers at 10 t/ha",
            nitrogen: "Applied as basal dose + 1 month after transplanting + 2 doses after each harvest",
            phosphorus: "Applied as basal dose + after first harvest (with K)",
            potassium: "Applied as basal dose + after first harvest (with P)",
            other: [
                "P and K: applied as basal dose and after first harvest",
                "N: basal + 1 month post-transplant + after each subsequent harvest (2 doses/harvest)",
                "Disease management: Ellisiella caudata (leaf blight) — spray 1% Bordeaux mixture every 15 days",
                "Curvularia blotch (premature leaf drying) — spray 1% Bordeaux mixture every 15 days",
                "Aphids/thrips: spray Azadirachtin 1%",
                "White grubs/termites: flood irrigation; severe cases add Chlorpyriphos 20 EC to water"
            ]
        },
        harvesting: {
            indicators: "Ready 3 months after planting when crop has fully flowered and is approaching seed production stage",
            methods: [
                "Harvest with sickle at 15–20 cm above ground surface",
                "Harvest in dry weather during daytime only — not in monsoon or when dew is present",
                "Do NOT irrigate 7–8 days before harvest",
                "Allow harvested plant to wilt in shade for 3–4 days before oil extraction processing",
                "Clean and chop into 5–10 cm pieces for oil extraction"
            ],
            drying: "Wilt in shade for 3–4 days; chop into 5–10 cm pieces for steam distillation oil extraction"
        },
        yield: {
            irrigated: { grain: "30–40 tonnes fresh yield per hectare per year", fodder: "N/A" },
            rainfed: { grain: "Moderate yield; depends on rainfall distribution", fodder: "N/A" }
        },
        timeline: [
            { stage: "Nursery Raising", duration: "3–4 weeks before monsoon", description: "Seeds sown in lines 15–20 cm apart on raised nursery beds." },
            { stage: "Transplanting", duration: "July — just before monsoon", description: "Seedlings transplanted in evening at 30–60×30–60 cm; 2 seedlings/hill; lightly irrigated." },
            { stage: "Establishment", duration: "Week 1–2", description: "Gap-filling at 10–12 days; light irrigation." },
            { stage: "Vegetative Growth", duration: "Month 1–3", description: "Rapid growth; N top-dress at 1 month; P+K basal; 10–12 day irrigation in dry spells." },
            { stage: "Flowering", duration: "Month 3", description: "Crop fully flowers — approaching seed stage; stop irrigation 7–8 days before harvest." },
            { stage: "First Harvest", duration: "Month 3+ (3 months after planting)", description: "Cut 15–20 cm above ground in dry daytime; wilt in shade 3–4 days; process for oil." },
            { stage: "Ratoon & Subsequent Harvests", duration: "After each harvest", description: "Apply N + P + K after each harvest; crop ratoons for multiple harvests per year." }
        ],
        activities: [
            { month: 5, type: "sowing" },    // June — nursery raising
            { month: 6, type: "sowing" },    // July — transplanting
            { month: 7, type: "growing" },   // August — establishment/growth
            { month: 8, type: "growing" },   // September — vegetative growth
            { month: 9, type: "harvesting" },// October — first harvest
            { month: 10, type: "growing" },  // November — ratoon growth
            { month: 11, type: "harvesting" }// December — subsequent harvest
        ]
    },
    redGram: {
        id: "redGram",
        name: "Red Gram",
        commonName: "Red Gram / Pigeon Pea (Arhar / Tur / Dal)",
        botanicalName: "Cajanus cajan L.",
        family: "Leguminosae (Fabaceae)",
        icon: "🫘",
        image: "/crops/red-gram.jpg",
        regions: ["Tamil Nadu", "Andhra Pradesh", "Maharashtra", "Madhya Pradesh", "Uttar Pradesh"],
        duration: "1 June – 31 July",
        introduction: {
            description: "Red gram (Pigeon Pea) is India's most significant pulse crop and the world's top producer and consumer. It is a high-protein staple forming the base of Dal-Chawal and Dal-Roti diet. Rich in lysine, riboflavin, thiamine, niacin and iron; the protein complements wheat/rice amino acids. It is drought-resistant, nitrogen-fixing, and commonly grown as an intercrop in dryland farming.",
            origin: "India / Tropical Africa",
            areaInIndia: "Tamil Nadu, Madhya Pradesh, Bihar, Maharashtra, Uttar Pradesh",
            production: "India is world's largest producer and consumer of red gram",
            productivity: "20–25 q/ha; up to 50–60 q/ha with improved technology",
            nutrition: {
                protein: "High protein — primary vegetarian protein source in India",
                fiber: "Good source of dietary fibre",
                fat: "Low",
                carbohydrates: "Rich in carbohydrates; eaten as split pulse (Dal)"
            }
        },
        healthBenefits: [
            "High protein — primary protein source for India's vegetarian population",
            "Rich in lysine, riboflavin, thiamine, niacin and iron",
            "Complements amino acids of wheat/rice for higher biological value",
            "Nitrogen-fixing — improves soil fertility",
            "Good source of dietary fibre supporting digestion",
            "Drought-resistant — supports food security in dryland regions"
        ],
        producingStates: ["Tamil Nadu", "Andhra Pradesh", "Maharashtra", "Madhya Pradesh", "Uttar Pradesh", "Bihar"],
        highestYieldingState: "Maharashtra",
        localNames: {
            English: "Pigeon Pea / Red Gram",
            Hindi: "Arhar / Tur",
            Tamil: "Thuvaram Paruppu",
            Telugu: "Kandulu",
            Kannada: "Thogari",
            Malayalam: "Tuvara Parippu",
            Gujarati: "Tuver",
            Marathi: "Tur",
            Bengali: "Arhar Dal"
        },
        climate: {
            conditions: "Tropical and subtropical climates only. Warm and damp during vegetative growth; cold sunny days needed at flowering/pod development. Grows up to 1500 m above sea level.",
            rainfall: "500–900 mm evenly spaced; cloudy conditions + heavy rain at flowering causes severe damage",
            temperature: "20–28°C ideal; up to 40°C tolerable; Summer: 20–30°C; Winter: 17–22°C",
            additionalInfo: "Drought-resistant with deep root system. Intercropping common in dryland farming. First 60 days highly susceptible to weed competition."
        },
        soil: {
            types: ["Sandy loam soil", "Clay loam soil", "Alluvial soil", "Loamy soil"],
            bestIn: "Rich, well-drained loamy soil; alluvial and loamy soils best",
            drainage: "Good drainage essential — highly vulnerable to waterlogging at seedling stage",
            phRange: "6.5–7.5",
            avoid: ["Waterlogged soil", "Heavy soils with poor drainage"]
        },
        landPreparation: [
            "Deep-plough with soil-turning plough to 15 cm depth",
            "2–3 discing and harrowing operations after deep ploughing",
            "Final planking to prepare fine, well-drained seedbed",
            "Level field to prevent water stagnation and ensure uniform irrigation and drainage"
        ],
        sowingSeasons: [
            { season: "Kharif (Primary)", months: "June–July", sowingTime: "June", optimumTime: "June to July" }
        ],
        seedRate: {
            dibbling: "Medium duration varieties: 5–10 kg/ha; Short duration varieties: 15–18 kg/ha",
            drilling: "Broadcasting, line sowing or dribbling; spacing depends on variety, hybrid and cropping system",
            spacing: {
                row: "As per variety and spacing recommendations",
                plant: "As per variety",
                depth: "Standard sowing depth"
            }
        },
        irrigation: {
            waterRequirement: "500–900 mm; rainfed primarily; irrigated as needed",
            cycles: "Spray fluchloralin 1.5 L/ha or pendimethalin 2 L/ha 3 days after planting followed by irrigation for weed control",
            criticalStages: ["Seedling stage (highly vulnerable to waterlogging)", "Flowering", "Pod development"],
            recommendations: [
                "Ensure no waterlogging especially at seedling stage",
                "Weed management: spray fluchloralin 1.5 L/ha or pendimethalin 2 L/ha at day 3 after planting + irrigate",
                "First 60 days: protect from weed competition (weeds reduce yield by 21–97%)",
                "No irrigation in rainy season; irrigate as needed for irrigated conditions"
            ]
        },
        nutrients: {
            fym: "FYM/compost 12.5 t/ha or vermicompost 5.0 t/ha as basal dressing",
            nitrogen: "Rainfed: 12.5 kg N/ha; Irrigated: 25 kg N/ha; Starter dose: 15–20 kg N/ha for early seedlings",
            phosphorus: "Rainfed: 25 kg P/ha; Irrigated: 50 kg P/ha",
            potassium: "As per soil test",
            other: [
                "Rainfed: 12.5:25 kg N:P per ha",
                "Irrigated: 25:50 kg N:P per ha",
                "Starter N dose: 15–20 kg N/ha for early-stage seedlings",
                "Being a legume, relies on soil nitrogen and biological N-fixation",
                "Weed spray: fluchloralin 1.5 L/ha or pendimethalin 2 L/ha at 3 DAS + irrigation"
            ]
        },
        harvesting: {
            indicators: "Harvest when 75–80% of pods are brown/fully developed. Stack plants for a few days after cutting.",
            methods: [
                "Cut with sickle 75–250 cm above ground when 75% pods become brown",
                "Stack plants and allow sun-drying for a few days",
                "Thresh with sticks or mechanical thresher",
                "Remove husk from grains; dry to 10–12% moisture"
            ],
            drying: "Sun-dry harvested plants before threshing; dry grain to 10–12% moisture for safe storage (storage losses up to 7.5% from insects, rodents, birds)"
        },
        yield: {
            irrigated: { grain: "50–60 quintals/ha with improved technology", fodder: "Moderate stover yield" },
            rainfed: { grain: "20–25 quintals/ha", fodder: "Moderate stover yield" }
        },
        timeline: [
            { stage: "Sowing", duration: "June–July", description: "Seeds sown by broadcasting/line sowing; FYM/vermicompost as basal; weed spray at day 3." },
            { stage: "Germination & Seedling", duration: "Week 1–2", description: "Seedlings emerge; starter N dose applied; protect from waterlogging and weed competition." },
            { stage: "Vegetative Growth", duration: "Month 1–3", description: "Rapid vegetative growth; first 60 days critical for weed control; warm humid conditions ideal." },
            { stage: "Flowering", duration: "Month 3–4", description: "Flowering begins; cold sunny days enhance pod development; avoid heavy rain/cloudy conditions." },
            { stage: "Pod Development", duration: "Month 4–5", description: "Pods form and fill; reduce irrigation; guard against pod borer (H. armigera) and pod fly." },
            { stage: "Harvest", duration: "Month 5–6 (when 75–80% pods brown)", description: "Cut with sickle; sun-dry; thresh with sticks/machine; dry to 10–12% moisture." }
        ],
        activities: [
            { month: 5, type: "sowing" },    // June — primary sowing
            { month: 6, type: "sowing" },    // July — sowing
            { month: 7, type: "growing" },   // August — vegetative
            { month: 8, type: "growing" },   // September — vegetative
            { month: 9, type: "growing" },   // October — flowering
            { month: 10, type: "growing" },  // November — pod development
            { month: 11, type: "harvesting" }// December — harvest
        ]
    },
    brinjal: {
        id: "brinjal",
        name: "Brinjal",
        commonName: "Brinjal / Eggplant (Baingan)",
        botanicalName: "Solanum melongena L.",
        family: "Solanaceae",
        icon: "🍆",
        image: "/crops/brinjal.jpg",
        regions: ["Haryana", "Chhattisgarh", "Bihar", "Madhya Pradesh", "West Bengal", "Odisha", "Karnataka", "Maharashtra", "Andhra Pradesh"],
        duration: "1 June – 31 July (North India); 1 July – 31 August (South India)",
        introduction: {
            description: "Brinjal is the most common tropical vegetable grown in India, cultivated year-round in plains and best in Rabi season. It is grown in rainy (Jun–Jul), winter (Oct–Nov) and summer (Feb–Mar) seasons. West Bengal is India's largest producer with 3027.75 thousand tonnes production. Immature fruits are widely used in curries and various dishes.",
            origin: "Tropical Asia / India",
            areaInIndia: "West Bengal (largest), Orissa, Karnataka, Bihar, Maharashtra, UP, Andhra Pradesh",
            production: "West Bengal leads with ~3027.75 thousand tonnes production",
            productivity: "20–30 t/ha depending on variety",
            nutrition: {
                protein: "Moderate — varies by variety",
                fiber: "Good source of dietary fibre",
                fat: "Low",
                carbohydrates: "Moderate"
            }
        },
        healthBenefits: [
            "Good source of vitamins and minerals",
            "Rich in calcium and phosphorus",
            "Low calorie vegetable — good for weight management",
            "Rich in antioxidants (nasunin in skin)",
            "Supports heart health and cholesterol management",
            "Good source of dietary fibre for digestive health"
        ],
        producingStates: ["West Bengal", "Orissa", "Karnataka", "Bihar", "Maharashtra", "Uttar Pradesh", "Andhra Pradesh"],
        highestYieldingState: "West Bengal",
        localNames: {
            English: "Brinjal / Eggplant / Aubergine",
            Hindi: "Baingan",
            Tamil: "Kathiri",
            Telugu: "Venkaya",
            Kannada: "Badane",
            Malayalam: "Vashuthana",
            Gujarati: "Ringna",
            Marathi: "Vange",
            Bengali: "Begun",
            Kashmiri: "Waangum"
        },
        climate: {
            conditions: "Warm season crop needing long warm growing season. Very vulnerable to frost. Can grow at up to 1200 m elevation.",
            rainfall: "Moderate; best in rainy and summer seasons",
            temperature: "13–21°C most favourable; below 17°C critically affects growth; frost sensitive",
            additionalInfo: "Grown year-round in plains. Rainy: Jun–Jul; Winter: Oct–Nov; Summer: Feb–Mar. Best season is Rabi."
        },
        soil: {
            types: ["Light sandy soil", "Heavy clay soil", "Clay loam soil", "Silt loam soil"],
            bestIn: "Clay loam and silt loam for higher yield; light soils for early yield",
            drainage: "Well-drained soil rich in organic matter",
            phRange: "6.5–7.5",
            avoid: ["Waterlogged soil", "Frost-prone areas"]
        },
        landPreparation: [
            "Plough to fine tilth with 4–5 plowings with adequate intervals",
            "Divide field into beds and channels after ploughing",
            "Thoroughly incorporate well-decomposed FYM at land preparation",
            "Give pre-soaking irrigation 3–4 days before transplanting",
            "Transplant seedlings dipped in Bavistin (2g/litre water) solution; transplant in evening"
        ],
        sowingSeasons: [
            { season: "Kharif / Rainy (North India)", months: "June–July", sowingTime: "June", optimumTime: "June to July" },
            { season: "Kharif (South India)", months: "July–August", sowingTime: "July", optimumTime: "July to August" },
            { season: "Rabi / Winter", months: "October–November", sowingTime: "October", optimumTime: "October to November" },
            { season: "Zaid / Summer", months: "February–March", sowingTime: "February", optimumTime: "February to March" }
        ],
        seedRate: {
            dibbling: "Varieties: 400 g/ha; Hybrids: 200 g/ha; Average: 370–500 g/ha",
            drilling: "Raise seedlings in nursery; transplant to field",
            spacing: {
                row: "Long fruited: 60 cm; Round varieties: 75 cm; High yielding: 90 cm",
                plant: "Long fruited: 45 cm; Round: 60 cm; High yielding: 90 cm",
                depth: "Transplant in evening; dip in Bavistin 2g/L before transplanting"
            }
        },
        irrigation: {
            waterRequirement: "Continuous moisture at root zone; moderate requirement",
            cycles: "After transplanting: light irrigation on Day 1 and Day 3; then every 8–10 days (winter) or 5–6 days (summer)",
            criticalStages: ["Transplanting establishment", "Flowering", "Fruit development"],
            recommendations: [
                "Light irrigation on Day 1 and Day 3 after transplanting",
                "Winter: irrigate every 8–10 days",
                "Summer: irrigate every 5–6 days",
                "Maintain continuous moisture around root zone"
            ]
        },
        nutrients: {
            fym: "15–20 tonnes/ha decomposed FYM incorporated into soil",
            nitrogen: "150 kg N/ha; half at planting + remaining half in 3 equal split doses at 1.5, 2.5 and 3.5 months after transplanting",
            phosphorus: "100 kg P₂O₅/ha — full dose at planting",
            potassium: "50 kg K₂O/ha — full dose at planting",
            other: [
                "Half N + full P + full K at planting as basal",
                "1st N split: 1.5 months after transplanting",
                "2nd N split: 1 month after first application (2.5 months total)",
                "3rd N split: 3.5 months after transplanting",
                "Seed treatment: Trichoderma viridae/T. harzianum at 2g/100g seed",
                "OR Carboxin 37.5% + Thiram 37.5% at 1.5g/kg OR Carbendazim 1.0g + Thiram 1.5g/kg"
            ]
        },
        harvesting: {
            indicators: "First picking 120–130 DAS; harvest when fruit has good size and colour. Greenish yellow/brown skin and dry tough flesh = overripe. Thumb-press test: if fruit springs back = immature.",
            methods: [
                "Harvest when fruit has good size and colour",
                "Thumb-press test: fruit should not spring back (maturity indicator)",
                "Retain some calyx and stem on fruit during harvest",
                "Harvest at 8–10 day intervals — all fruits don't mature together"
            ],
            drying: "N/A — consumed fresh; handle carefully to avoid bruising"
        },
        yield: {
            irrigated: { grain: "20–30 t/ha depending on variety", fodder: "N/A" },
            rainfed: { grain: "15–20 t/ha", fodder: "N/A" }
        },
        timeline: [
            { stage: "Seed Treatment & Nursery", duration: "Day 0–30", description: "Seeds treated with Trichoderma/fungicide; raised in nursery for ~30 days." },
            { stage: "Transplanting", duration: "Day 30", description: "Seedlings dipped in Bavistin 2g/L; transplanted in evening at appropriate spacing; pre-soaking irrigation done 3–4 days before." },
            { stage: "Establishment", duration: "Day 30–37", description: "Light irrigation on Day 1 and Day 3 post-transplanting; half N + full P + K applied." },
            { stage: "Vegetative Growth", duration: "Day 37–75", description: "Regular irrigation (8–10 days winter; 5–6 days summer); 1st N split at 1.5 months." },
            { stage: "Flowering & Fruit Set", duration: "Day 75–100", description: "Flowers appear; 2nd N split at 2.5 months from transplanting." },
            { stage: "First Harvest", duration: "Day 120–130 (from seed sowing)", description: "First fruits ready; thumb-press maturity test; calyx retained; harvest every 8–10 days." },
            { stage: "Continued Harvest + Final N", duration: "Month 3.5+", description: "3rd and final N split at 3.5 months; regular harvest at 8–10 day intervals." }
        ],
        activities: [
            { month: 1, type: "sowing" },    // February — summer nursery
            { month: 5, type: "sowing" },    // June — Kharif (North) nursery/transplanting
            { month: 6, type: "sowing" },    // July — Kharif (South) sowing
            { month: 7, type: "growing" },   // August — vegetative growth
            { month: 8, type: "growing" },   // September — flowering/fruit set
            { month: 9, type: "sowing" },    // October — Rabi/winter sowing
            { month: 10, type: "growing" },  // November — growing (Rabi)
            { month: 11, type: "harvesting" },// December — first harvest
            { month: 0, type: "harvesting" } // January — continued harvest
        ]
    },
    ladyFinger: {
        id: "ladyFinger",
        name: "Lady Finger",
        commonName: "Lady Finger / Okra (Bhindi)",
        botanicalName: "Abelmoschus esculentus (L.)",
        family: "Malvaceae",
        icon: "🌿",
        image: "/crops/lady-finger.jpg",
        regions: ["Bihar", "Odisha", "Uttar Pradesh", "West Bengal", "Andhra Pradesh", "Karnataka"],
        duration: "1 June – 31 August (Kharif); January–March (Zaid Summer)",
        introduction: {
            description: "Lady Finger or Okra (Bhindi) is a multipurpose, important vegetable crop of tropical and subtropical regions. It accounts for 65% of India's fresh vegetable exports. It is grown in both tropical and sub-tropical regions and warmer parts of moderate regions. Cultivated area is ~0.35 mt/ha with production of 3.5 mt/ha and productivity of 9.6 mt/ha.",
            origin: "Africa / Tropical Asia",
            areaInIndia: "UP, Bihar, Orissa, West Bengal, Andhra Pradesh, Karnataka are major producing states",
            production: "Accounts for 65% of India's fresh vegetable exports",
            productivity: "Summer: 5–7 t/ha; Rainy season: 8–10 t/ha",
            nutrition: {
                protein: "1.9g per 100g edible okra",
                fiber: "1.2g per 100g",
                fat: "0.2g per 100g",
                carbohydrates: "6.4g per 100g"
            }
        },
        healthBenefits: [
            "Good source of dietary fibre (1.2g/100g)",
            "Low fat (0.2g/100g) — heart-healthy vegetable",
            "Rich in vitamins A, C and K",
            "Good source of folate and calcium",
            "Supports blood sugar regulation",
            "Antioxidant-rich mucilage supports digestive health"
        ],
        producingStates: ["Uttar Pradesh", "Bihar", "Odisha", "West Bengal", "Andhra Pradesh", "Karnataka"],
        highestYieldingState: "West Bengal",
        localNames: {
            English: "Lady Finger / Okra / Bhindi",
            Hindi: "Bhindi",
            Tamil: "Vendakkai",
            Telugu: "Bendakaya",
            Kannada: "Bende",
            Malayalam: "Vendakka",
            Gujarati: "Bhinda",
            Marathi: "Bhendi",
            Bengali: "Dherosh"
        },
        climate: {
            conditions: "Requires long warm season during growing period; grows best in rainy season and heavy rainfall areas. Highly susceptible to frost.",
            rainfall: "Heavy rainfall / humid conditions give good yield",
            temperature: "22–35°C optimal; below 20°C seeds fail to germinate; frost sensitive",
            additionalInfo: "Kharif season: June–August. Zaid season: January–March. Best results in humid, rainy conditions."
        },
        soil: {
            types: ["Sandy loam soil", "Clay loam soil", "All kinds of soils"],
            bestIn: "Sandy loam and clay-loam soils with good organic matter and internal drainage",
            drainage: "Good internal drainage required",
            phRange: "6.0–6.8",
            avoid: ["Waterlogged soil", "Very acidic soil", "Frost-prone areas"]
        },
        landPreparation: [
            "2–3 plowings needed for well-prepared land",
            "Integrate 25 t/ha well-decomposed FYM into soil at land preparation",
            "Sow on flat soil or ridges; ridges preferred for heavy soil",
            "Neem cake and poultry manures improve growth and yield; can reduce mineral fertilizer use",
            "Pre-soaking irrigation 3–4 days before sowing is very beneficial"
        ],
        sowingSeasons: [
            { season: "Kharif (Rainy)", months: "June–August", sowingTime: "June", optimumTime: "June to August" },
            { season: "Zaid (Summer)", months: "January–March", sowingTime: "January", optimumTime: "January to March" }
        ],
        seedRate: {
            dibbling: "Summer: 5–5.5 kg/ha; Rainy season: 8–10 kg/ha",
            drilling: "Dibbled at 60×30 cm (Kharif) or 30×30 cm (summer); Hybrid: 75×30 or 60×45 cm",
            spacing: {
                row: "Kharif: 60 cm; Summer: 30 cm; Hybrid: 75 cm",
                plant: "Kharif: 30 cm; Summer: 30 cm",
                depth: "Standard dibbling depth; seeds germinate in 4–5 days"
            }
        },
        irrigation: {
            waterRequirement: "Daily: 2.4 L/plant (early stage); 7.6 L/plant (peak stage); drip irrigation preferred",
            cycles: "Early stage: daily for 75 min; Peak stage: daily for 228 min at 2 lph conductor capacity",
            criticalStages: ["Germination", "Early vegetative growth", "Flowering", "Pod development"],
            recommendations: [
                "Drip irrigation provides consistent moisture throughout season — most effective",
                "Early growth: irrigate daily for 75 minutes",
                "Peak growth: irrigate daily for 228 minutes at 2 lph",
                "Summer: ensure adequate moisture in soil for faster growth",
                "Pre-soaking irrigation 3–4 days before sowing beneficial"
            ]
        },
        nutrients: {
            fym: "25 t/ha at land preparation + 30 t/ha FYM in rows before sowing",
            nitrogen: "300 kg Ammonium Sulphate/ha; apply N in 3 split doses via fertigation",
            phosphorus: "350 kg Super Phosphate/ha before sowing",
            potassium: "125 kg Muriate of Potash/ha before sowing",
            other: [
                "Seed treatment: soak seeds in Bavistin 0.2% solution for 6 hours before sowing; dry in shade before sowing",
                "Neem cake and poultry manure can partially replace mineral fertilizers",
                "Apply all FYM, super phosphate and MoP in rows before sowing",
                "Nitrogen in 3 split doses through fertigation for maximum uptake"
            ]
        },
        harvesting: {
            indicators: "Pods ready at 55–65 days after planting; harvest when pods are 2–3 inches long and tender",
            methods: [
                "Harvest every 2–3 days — okra pods grow very fast",
                "Do not let pods mature on plant — reduces further pod production",
                "Handle carefully — pods blemish easily",
                "Flowering starts 35–40 days after planting; harvesting begins at 55–65 DAS"
            ],
            drying: "Store fresh pods at 7–10°C with 90–95% humidity for 7–10 days; below 7°C causes chilling injury (discoloration, pitting, decay)"
        },
        yield: {
            irrigated: { grain: "Summer: 5–7 t/ha; Hybrid varieties: up to 11.5 t/ha", fodder: "N/A" },
            rainfed: { grain: "Rainy season: 8–10 t/ha; Parbhani Kranti: 8.5–11.5 t/ha", fodder: "N/A" }
        },
        timeline: [
            { stage: "Seed Treatment & Sowing", duration: "Day 0", description: "Soak seeds in Bavistin 0.2% for 6h; dry in shade; pre-soak irrigation 3–4 days before; dibble at season-appropriate spacing." },
            { stage: "Germination", duration: "Day 4–5", description: "Seeds germinate in 4–5 days; daily drip irrigation at 75 min/day." },
            { stage: "Vegetative Growth", duration: "Day 5–35", description: "Rapid vegetative growth; 2.4 L/plant/day water; apply N via fertigation split doses." },
            { stage: "Flowering", duration: "Day 35–55", description: "Flowering starts 35–40 DAS; peak water demand 7.6 L/plant/day; irrigate 228 min/day." },
            { stage: "Pod Development & Harvest", duration: "Day 55–65", description: "Pods reach 2–3 inches; harvest every 2–3 days; handle gently to avoid blemishing." },
            { stage: "Continued Harvest", duration: "Day 65–120+", description: "Regular 2–3 day harvests; do not allow pods to mature on plant." }
        ],
        activities: [
            { month: 0, type: "sowing" },    // January — Zaid summer sowing
            { month: 1, type: "growing" },   // February — vegetative growth (Zaid)
            { month: 2, type: "harvesting" },// March — harvest (Zaid)
            { month: 5, type: "sowing" },    // June — Kharif sowing
            { month: 6, type: "growing" },   // July — vegetative / flowering
            { month: 7, type: "growing" },   // August — pod development
            { month: 8, type: "harvesting" } // September — harvest (Kharif)
        ]
    },
    bitterGourd: {
        id: "bitterGourd",
        name: "Bitter Gourd",
        commonName: "Bitter Gourd (Karela)",
        botanicalName: "Momordica charantia",
        family: "Cucurbitaceae (Cucurbits)",
        icon: "🥒",
        image: "/crops/bitter-gourd.jpg",
        regions: ["Maharashtra", "West Bengal", "Karnataka", "Punjab", "Tamil Nadu", "Gujarat", "Rajasthan", "Kerala", "Uttar Pradesh", "Bihar"],
        duration: "1 June – 31 July (Plains); 1 March – 30 April (Hilly regions)",
        introduction: {
            description: "Bitter gourd is an important vegetable crop well known for its medicinal value. It is a monoecious plant widely grown in India, Japan, China, Singapore, Malaysia, Tropical Africa and South America. Its bitter taste is due to the presence of momordicin. It is ideal for treating diseases like diabetes, asthma and blood disorders.",
            origin: "Tropical Asia",
            areaInIndia: "Punjab, Tamil Nadu, Kerala, Maharashtra, West Bengal, Karnataka, Gujarat, Rajasthan, UP, Bihar",
            production: "Widely cultivated across India; year-round in South and Central India",
            productivity: "8–10 tonnes per hectare",
            nutrition: {
                protein: "Good source of protein",
                fiber: "Rich in dietary fibre",
                fat: "Low in fat",
                carbohydrates: "Good source of carbohydrates"
            }
        },
        healthBenefits: [
            "Ideal vegetable for managing diabetes",
            "Helps in treating asthma and blood diseases",
            "Rich in vitamins, minerals, fibre, calcium, phosphorus and iron",
            "Good source of Vitamin C and Vitamin A",
            "Antioxidant and anti-inflammatory properties",
            "Supports immune system and digestive health"
        ],
        producingStates: ["Punjab", "Tamil Nadu", "Kerala", "Maharashtra", "West Bengal", "Karnataka", "Gujarat", "Rajasthan", "Uttar Pradesh", "Bihar"],
        highestYieldingState: "West Bengal",
        localNames: {
            English: "Bitter Gourd / Bitter Melon",
            Hindi: "Karela",
            Tamil: "Pavakkai",
            Telugu: "Kakarakaya",
            Kannada: "Hagalakayi",
            Malayalam: "Pavakka",
            Gujarati: "Karela",
            Marathi: "Karle",
            Bengali: "Uchhe / Korola",
            Punjabi: "Karela"
        },
        climate: {
            conditions: "Warm season crop; tropical and sub-tropical climates suitable. Cultivated year-round in South and Central India.",
            rainfall: "Monsoon rain well distributed (July–September) is sufficient; no irrigation needed in rainy season",
            temperature: "25–30°C optimal; below 20°C or above 37°C results in poor yield; tolerant to low temp but sensitive to frost",
            additionalInfo: "Sowing in hills: April–July. Sowing in plains / North India: January–March. Monsoon and summer are primary seasons."
        },
        soil: {
            types: ["Rich organic soil", "Well-drained soil"],
            bestIn: "Soil rich in organic matter with good drainage",
            drainage: "Good drainage essential",
            phRange: "5.5–6.7 (tolerant to alkaline up to pH 8.0)",
            avoid: ["Waterlogged soil", "Poor organic matter soil", "Frost-prone areas"]
        },
        landPreparation: [
            "Plough land to fine tilth",
            "Open furrows at 1.5–2.5 m distance depending on adopted cultivation system",
            "Apply well-decomposed FYM during ploughing",
            "Prepare bower system or long furrow system as per planting method"
        ],
        sowingSeasons: [
            { season: "Plains (Kharif)", months: "June–July", sowingTime: "June", optimumTime: "June to July" },
            { season: "Hilly Regions", months: "March–April", sowingTime: "March", optimumTime: "March to April" },
            { season: "Hills (Extended)", months: "April–July", sowingTime: "April", optimumTime: "April to July" },
            { season: "Plains / North India", months: "January–March", sowingTime: "January", optimumTime: "January to March" }
        ],
        seedRate: {
            dibbling: "4–5 kg/ha",
            drilling: "4–5 kg/ha; soak seeds overnight in water before sowing for better germination",
            spacing: {
                row: "Bower system: 2.5 m; Long furrow (60 cm width): 2 m",
                plant: "1 m (bower system)",
                depth: "Standard sowing depth"
            }
        },
        irrigation: {
            waterRequirement: "Monsoon: no irrigation needed if rainfall well distributed; Summer: irrigate immediately after planting",
            cycles: "As needed; monsoon season: rely on natural rainfall (July–September)",
            criticalStages: ["After planting (summer)", "Flowering", "Fruit set"],
            recommendations: [
                "Summer season: irrigate immediately after planting",
                "Monsoon season: ensure well-distributed rainfall (July–September); no additional irrigation needed",
                "Do not apply fertilizer when fruit sets"
            ]
        },
        nutrients: {
            fym: "Well-decomposed FYM applied during ploughing",
            nitrogen: "50–100 kg/ha; balanced dose required at flowering time",
            phosphorus: "40–60 kg/ha",
            potassium: "30–60 kg/ha potassium oxide",
            other: [
                "Fertilizer quantity depends on variety, climate, season and soil quality",
                "Do NOT apply any fertilizer when fruit sets",
                "Balanced nitrogen required at time of flowering"
            ]
        },
        harvesting: {
            indicators: "First harvest at 55–60 DAS; harvest when fruits are tender and slightly immature — avoid yellowing",
            methods: [
                "Harvest in early morning hours",
                "Harvest at tender, slightly immature stage to prevent yellowing during transport",
                "Subsequent pickings at 2–3 day intervals",
                "Store harvested crop in shade immediately after harvest"
            ],
            drying: "N/A — consumed fresh; store in shade / cool conditions"
        },
        yield: {
            irrigated: { grain: "8–10 tonnes/ha", fodder: "N/A" },
            rainfed: { grain: "8–10 tonnes/ha (monsoon season)", fodder: "N/A" }
        },
        timeline: [
            { stage: "Seed Soaking & Sowing", duration: "Day 0", description: "Soak seeds overnight; sow at 4–5 kg/ha in bower system (2.5×1 m) or furrow system (2×0.6 m)." },
            { stage: "Germination & Establishment", duration: "Day 1–15", description: "Seedlings emerge; summer: irrigate immediately after planting." },
            { stage: "Vegetative Growth & Vine Training", duration: "Day 15–40", description: "Vines trained onto bower; apply FYM and balanced fertilizers." },
            { stage: "Flowering", duration: "Day 40–55", description: "Flowers appear; apply balanced nitrogen; do NOT apply fertilizer at fruit set." },
            { stage: "First Harvest", duration: "Day 55–60", description: "First harvest of tender fruits in early morning; subsequent pickings every 2–3 days." },
            { stage: "Continued Harvest", duration: "Day 60–90+", description: "Regular 2–3 day interval pickings; harvest before yellowing." }
        ],
        activities: [
            { month: 2, type: "sowing" },    // March — hilly region sowing
            { month: 3, type: "sowing" },    // April — hilly/extended sowing
            { month: 4, type: "growing" },   // May — vegetative growth (hills)
            { month: 5, type: "sowing" },    // June — plains Kharif sowing
            { month: 6, type: "sowing" },    // July — plains sowing / harvesting (hills)
            { month: 7, type: "growing" },   // August — growing (plains)
            { month: 8, type: "harvesting" },// September — harvest (plains)
            { month: 9, type: "harvesting" } // October — harvest continues
        ]
    },
    cabbage: {
        id: "cabbage",
        name: "Cabbage",
        commonName: "Cabbage (Patta Gobhi)",
        botanicalName: "Brassica oleracea var. capitata",
        family: "Brassicaceae (Cruciferae)",
        icon: "🥬",
        image: "/crops/cabbage.jpg",
        regions: ["Uttar Pradesh", "Odisha", "Bihar", "Assam", "Karnataka", "West Bengal", "Andhra Pradesh"],
        duration: "1 September – 31 October (Northern); 1 June – 31 July (Southern)",
        introduction: {
            description: "Cabbage is a leafy biennial plant grown as an annual vegetable for its dense globular head of crinkled and smooth leaves. It is descended from wild cabbage and is closely related to broccoli, cauliflower, and Brussels sprouts. Leaves are low in carbohydrates and calories, and are an excellent source of protein with all necessary amino acids (especially sulphur-containing). Its flavor comes from glycoside sinigrin.",
            origin: "Mediterranean region / Wild cabbage (Europe)",
            areaInIndia: "UP, Odisha, Bihar, Assam, Karnataka, West Bengal, Andhra Pradesh",
            production: "Important cool-season vegetable crop, grown across India",
            productivity: "Early varieties: 25–30 t/ha; Late varieties: 40–60 t/ha",
            nutrition: {
                protein: "Good source of protein with all essential amino acids (especially sulphur-containing)",
                fiber: "Good source of dietary fibre",
                fat: "Low in fat",
                carbohydrates: "Low in carbohydrates and calories"
            }
        },
        healthBenefits: [
            "Excellent source of minerals: calcium, iron, magnesium, potassium, sodium, phosphorus",
            "Rich in Vitamin C and Vitamin K",
            "Low calorie, low carbohydrate — ideal for weight management",
            "Good source of protein with all necessary amino acids",
            "Anti-inflammatory properties",
            "Supports gut health through dietary fibre"
        ],
        producingStates: ["Uttar Pradesh", "Odisha", "Bihar", "Assam", "Karnataka", "West Bengal", "Andhra Pradesh"],
        highestYieldingState: "West Bengal",
        localNames: {
            English: "Cabbage",
            Hindi: "Patta Gobhi / Band Gobhi",
            Tamil: "Muttaikose",
            Telugu: "Cabbage Koora",
            Kannada: "Ele Kosu",
            Malayalam: "Muttakos",
            Gujarati: "Kobi",
            Marathi: "Kobi",
            Bengali: "Badhakopi"
        },
        climate: {
            conditions: "Cold moist climate is most suitable. Can grow in a wide range of environmental conditions.",
            rainfall: "Moderate; irrigation at 10–15 day intervals",
            temperature: "Germination: 22–26°C; Growth: 25.2–34.2°C; growth arrested above 43.2°C; min. above 0°C",
            additionalInfo: "Cold treatment at 4–10°C for 7–9 weeks promotes earlier, more copious flowering. Plants must complete juvenile phase before cold treatment. High hills summer crop: seeds sown May–June."
        },
        soil: {
            types: ["Sandy soil", "Heavy soil", "Wide range of soils"],
            bestIn: "Well-drained soil; light soils for early cultivars, heavy soils for late maturing varieties",
            drainage: "Well-drained soil gives larger yields",
            phRange: "6.0–6.5",
            avoid: ["Saline soils (causes die-back and black leg disease)", "Waterlogged soil"]
        },
        landPreparation: [
            "Plough field 4–5 times with adequate intervals to achieve fine tilth",
            "Planking for proper leveling",
            "Rainy areas: transplant on ridges for early planting",
            "Saline soils: transplant in furrows on flat beds",
            "Dry areas: transplant on flat beds"
        ],
        sowingSeasons: [
            { season: "Northern Region", months: "September–October", sowingTime: "September", optimumTime: "September to October" },
            { season: "Southern India", months: "June–July", sowingTime: "June", optimumTime: "June to July" },
            { season: "High Hills (Summer)", months: "May–June", sowingTime: "May", optimumTime: "May to June" },
            { season: "Plains of North India (late)", months: "August–November", sowingTime: "August", optimumTime: "August to November" }
        ],
        seedRate: {
            dibbling: "200–500 g/ha",
            drilling: "200–500 g/ha",
            spacing: {
                row: "Early: 45–60 cm · Mid: 60 cm · Late: 60–75 cm",
                plant: "Early: 30–45 cm · Mid: 45 cm · Late: 60 cm",
                depth: "Standard transplanting depth"
            }
        },
        irrigation: {
            waterRequirement: "Moderate; first irrigation immediately after transplanting",
            cycles: "Every 10–15 days depending on soil and season",
            criticalStages: ["Transplanting", "Head formation", "Head maturity"],
            recommendations: [
                "First irrigation immediately after transplanting",
                "Subsequent irrigations every 10–15 days",
                "Maintain consistent moisture from head formation to head maturity — avoid water stress",
                "Avoid excess irrigation at crop maturity — causes head splitting"
            ]
        },
        nutrients: {
            fym: "15–20 tonnes/ha well-decomposed FYM incorporated 4 weeks before transplanting",
            nitrogen: "80–120 kg N/ha; half at transplanting + half at earthing up (6 weeks after transplanting)",
            phosphorus: "60–100 kg P₂O₅/ha — entire dose at transplanting",
            potassium: "60–120 kg K₂O/ha — entire dose at transplanting",
            other: [
                "Half N + full P + full K at transplanting as basal",
                "Remaining half of N at earthing up / 6 weeks after transplanting",
                "Dose varies with soil fertility and organic manure applied"
            ]
        },
        harvesting: {
            indicators: "Ready in 90–120 days; harvest when heads are mature, firm and dense",
            methods: [
                "Harvest promptly at maturity — delay causes field disease and split heads",
                "Bend head to one side and cut with a knife flat near the head",
                "Retain 2–4 wrapper leaves on stalk",
                "Do NOT snap or twist heads — damages head and gives uneven stalk length",
                "Store harvested produce in shade before packing"
            ],
            drying: "N/A — consumed fresh; refrigerate for storage"
        },
        yield: {
            irrigated: { grain: "Early varieties: 25–30 t/ha; Late varieties: 40–60 t/ha", fodder: "N/A" },
            rainfed: { grain: "Moderate; depends on maturity group and season", fodder: "N/A" }
        },
        timeline: [
            { stage: "Nursery / Seed Sowing", duration: "4–6 weeks before transplanting", description: "Seeds sown in nursery; seedlings raised for 4–6 weeks." },
            { stage: "Transplanting", duration: "Day 0", description: "Seedlings transplanted at appropriate spacing; FYM + half N + full P + K applied." },
            { stage: "Establishment & Vegetative Growth", duration: "Day 1–45", description: "First irrigation immediately after transplanting; irrigate every 10–15 days." },
            { stage: "Earthing Up + N Top-dress", duration: "~Day 42 (6 weeks)", description: "Earthing up done; remaining N applied as top-dressing." },
            { stage: "Head Formation", duration: "Day 45–90", description: "Head forms; maintain consistent moisture; avoid water stress and excess irrigation." },
            { stage: "Maturity & Harvest", duration: "Day 90–120", description: "Head firms up; harvest promptly when firm; cut with knife, retain 2–4 wrapper leaves." }
        ],
        activities: [
            { month: 5, type: "sowing" },    // June — Southern sowing
            { month: 6, type: "growing" },   // July — Southern growing
            { month: 7, type: "growing" },   // August — growing (Northern nursery starts)
            { month: 8, type: "sowing" },    // September — Northern transplanting
            { month: 9, type: "sowing" },    // October — Northern transplanting
            { month: 10, type: "growing" },  // November — head formation
            { month: 11, type: "harvesting" },// December — harvest (early varieties)
            { month: 0, type: "harvesting" } // January — harvest (late varieties)
        ]
    },
    turmeric: {
        id: "turmeric",
        name: "Turmeric",
        commonName: "Turmeric (Haldi)",
        botanicalName: "Curcuma longa",
        family: "Zingiberaceae",
        icon: "🌿",
        image: "/crops/turmeric.jpg",
        regions: ["Karnataka", "Tamil Nadu", "Andhra Pradesh", "Telangana"],
        duration: "1 March – 30 April (Southern India); August–October (secondary)",
        introduction: {
            description: "Turmeric is a perennial herbaceous plant of the ginger family (Zingiberaceae). The rhizomes are used fresh or boiled, then dried and ground into a deep orange-yellow powder. It is used as a seasoning, dye, drug, and in cosmetics. India is the major producer and exporter of turmeric in the world. Andhra Pradesh alone accounts for 35% of area and 47% of production.",
            origin: "South Asia (India)",
            areaInIndia: "Andhra Pradesh (35% area, 47% production), Tamil Nadu, Orissa, Karnataka, West Bengal, Gujarat, Meghalaya, Maharashtra, Assam",
            production: "India is the world's largest producer and exporter of turmeric",
            productivity: "8000–10,000 kg/acre (pure crop); up to 12,000 kg/acre with heavy manuring and irrigation",
            nutrition: {
                protein: "Moderate",
                fiber: "Good source of dietary fibre",
                fat: "Essential oil (3.2–7%); Oleoresin (4–15%)",
                carbohydrates: "Rich in starch (rhizome)"
            }
        },
        healthBenefits: [
            "Curcumin — powerful anti-inflammatory and antioxidant compound (3.2–7.3%)",
            "Used in diverse medicinal applications and Ayurveda",
            "Antibacterial and antifungal properties",
            "Supports liver health and digestion",
            "Used in cosmetics for skin care",
            "Natural dye and food coloring agent"
        ],
        producingStates: ["Andhra Pradesh", "Tamil Nadu", "Karnataka", "Orissa", "West Bengal", "Gujarat", "Meghalaya", "Maharashtra", "Assam", "Telangana"],
        highestYieldingState: "Andhra Pradesh",
        localNames: {
            English: "Turmeric",
            Hindi: "Haldi",
            Tamil: "Manjal",
            Telugu: "Pasupu",
            Kannada: "Arishina",
            Malayalam: "Manjal",
            Gujarati: "Haladhar",
            Marathi: "Halad",
            Bengali: "Halud",
            Odia: "Haladi"
        },
        climate: {
            conditions: "Tropical herb growing in tropics and subtropics; requires humid climatic conditions.",
            rainfall: "1500 mm or more annually; grown under rainfed or irrigated conditions",
            temperature: "20–35°C; grows from sea level to 1500 m altitude",
            additionalInfo: "Two cultivation seasons in India: February–May and August–October. Requires humid conditions."
        },
        soil: {
            types: ["Sandy loam soil", "Light black soil", "Clay loam soil", "Red soil"],
            bestIn: "Well-drained sandy or clayey loam with slightly higher sand content; rich and friable",
            drainage: "Good drainage essential; good organic status required",
            phRange: "4.5–7.5",
            avoid: ["Poorly drained soil", "Waterlogged areas"]
        },
        landPreparation: [
            "Adopt minimum tillage operations",
            "Prepare beds 15 cm high, 1 m wide, with at least 50 cm spacing between beds",
            "For irrigated crops: plant rhizomes in shallow pits on ridges; prepare ridge-and-furrow system",
            "Solarize beds with polythene sheets to check pests and diseases before planting",
            "Remove polythene sheets safely after solarization"
        ],
        sowingSeasons: [
            { season: "Southern India (Primary)", months: "March–April", sowingTime: "March", optimumTime: "March to April (with pre-monsoon showers)" },
            { season: "Secondary Season", months: "August–October", sowingTime: "August", optimumTime: "August to October" },
            { season: "Early Crop (Pre-monsoon)", months: "April–May", sowingTime: "April", optimumTime: "April to May" }
        ],
        seedRate: {
            dibbling: "2500 kg/ha of rhizomes",
            drilling: "N/A — rhizome planting only",
            spacing: {
                row: "Beds: 25 cm row-to-row; Ridge/furrow: 45–60 cm",
                plant: "Beds: 30 cm; Ridge/furrow: 25 cm between plants",
                depth: "Small pits made with hand hoe; covered with soil or dry powdered cattle manure"
            }
        },
        irrigation: {
            waterRequirement: "1500 mm+; medium heavy soils: 15–25 irrigations; light red soils: 35–40 irrigations",
            cycles: "Depends on soil type and climatic conditions",
            criticalStages: ["Rhizome sprouting", "Active growth", "Rhizome formation"],
            recommendations: [
                "Medium heavy soils: 15–25 irrigations depending on rainfall",
                "Light textured red soils: 35–40 irrigations needed",
                "Adjust irrigation frequency based on soil type and weather"
            ]
        },
        nutrients: {
            fym: "2–3 tonnes/acre of well-rotted cow dung and compost as basal dose at planting",
            nitrogen: "As per soil test; prefer natural/organic sources",
            phosphorus: "As per soil test",
            potassium: "As per soil test",
            other: [
                "Natural fertilizers and animal dung preferred; avoid harmful chemicals",
                "Apply well-rotted cow dung and farm compost (2–3 t/acre) as basal dose in pits",
                "Copious manuring can push yield to 12,000 kg/acre",
                "Separate mother and finger rhizomes before curing"
            ]
        },
        harvesting: {
            indicators: "Leaves turn yellow and start drying — crop ready for harvest. Early varieties: 7–8 months; medium: 8–9 months.",
            methods: [
                "Cut leaves close to ground at maturity",
                "Plough land well and collect rhizomes by handpicking or with spade/clumps",
                "Clean collected rhizomes; separate mother rhizomes from finger rhizomes before curing"
            ],
            drying: "Boil fresh rhizomes in water, then sun-dry; grind into deep orange-yellow powder. Store rhizomes in pits with sawdust, covered with wooden planks with 1–2 aeration holes."
        },
        yield: {
            irrigated: { grain: "Up to 12,000 kg/acre (heavy manuring + copious irrigation)", fodder: "N/A" },
            rainfed: { grain: "8000–10,000 kg/acre (pure crop)", fodder: "N/A" }
        },
        timeline: [
            { stage: "Planting (Rhizome)", duration: "Mar–Apr", description: "Rhizomes planted in beds/ridges at 25–30 cm spacing; cow dung compost as basal." },
            { stage: "Sprouting & Establishment", duration: "Month 1–2", description: "Rhizome sprouts; beds kept moist; solarization prevents disease." },
            { stage: "Active Vegetative Growth", duration: "Month 2–6", description: "Rapid leaf and stem growth; irrigation as per soil type." },
            { stage: "Rhizome Development", duration: "Month 6–8", description: "Underground rhizomes swell and develop; curcumin content builds up." },
            { stage: "Maturity & Harvest", duration: "Jan–Apr (7–9 months from planting)", description: "Leaves yellow and dry; plough and collect rhizomes; separate mother from finger rhizomes." }
        ],
        activities: [
            { month: 2, type: "sowing" },    // March — Primary planting
            { month: 3, type: "sowing" },    // April — planting
            { month: 4, type: "growing" },   // May — sprouting & growth
            { month: 5, type: "growing" },   // June — vegetative growth
            { month: 6, type: "growing" },   // July — vegetative growth
            { month: 7, type: "sowing" },    // August — secondary season planting
            { month: 8, type: "growing" },   // September — rhizome development
            { month: 9, type: "growing" },   // October — rhizome development
            { month: 10, type: "growing" },  // November — maturation
            { month: 11, type: "harvesting" },// December — early varieties harvest
            { month: 0, type: "harvesting" } // January–April — harvest window
        ]
    },
    groundnut: {
        id: "groundnut",
        name: "Groundnut",
        commonName: "Groundnut / Peanut (Moongfali)",
        botanicalName: "Arachis hypogaea",
        family: "Fabaceae (Leguminosae)",
        icon: "🥜",
        image: "/crops/groundnut.jpg",
        regions: ["Gujarat", "Rajasthan", "Andhra Pradesh", "Maharashtra", "Tamil Nadu", "Karnataka"],
        duration: "1 June – 31 July (Western); 25 June – 31 July (Peninsular)",
        introduction: {
            description: "Groundnut is one of the most important seed crops, extensively grown in India. The kernels contain almost 45% oil and 25% protein, and are a good source of Vitamins B and E. It is cultivated in 4 seasons: Kharif, Rabi, Summer, and Spring. Cultivation is prominent in southern states like Andhra Pradesh, Gujarat, Karnataka and Maharashtra.",
            origin: "Brazil, South America",
            areaInIndia: "Major producing states: Andhra Pradesh, Gujarat, Karnataka, Maharashtra, Tamil Nadu, Rajasthan",
            production: "One of India's most important oilseed crops",
            productivity: "Spreading variety: 1500–2000 kg/ha; Bunch variety: 1000–1500 kg/ha",
            nutrition: {
                protein: "25% protein in kernels",
                fiber: "Good source of dietary fibre",
                fat: "45% oil in kernels",
                carbohydrates: "Moderate"
            }
        },
        healthBenefits: [
            "45% oil content — rich source of edible oil",
            "25% protein — excellent plant protein source",
            "Rich in Vitamins B and E",
            "Good source of niacin, folate, and magnesium",
            "Heart-healthy monounsaturated fats",
            "Rich in antioxidants (resveratrol, flavonoids)"
        ],
        producingStates: ["Andhra Pradesh", "Gujarat", "Karnataka", "Maharashtra", "Tamil Nadu", "Rajasthan"],
        highestYieldingState: "Gujarat",
        localNames: {
            English: "Groundnut / Peanut / Earthnut",
            Hindi: "Moongfali",
            Tamil: "Verkadalai",
            Telugu: "Pallelu / Palleelu",
            Kannada: "Kadalekai",
            Malayalam: "Nilakkadalai",
            Gujarati: "Sing",
            Marathi: "Shenga",
            Bengali: "Chinabadam"
        },
        climate: {
            conditions: "Warm season crop; cannot withstand extreme frost, drought or water stagnation.",
            rainfall: "600–1500 mm; adequate and well-distributed especially during flowering, pegging and pod formation",
            temperature: "26–30°C optimal for germination and seedling development",
            additionalInfo: "Kharif sowing at monsoon onset; Rabi Sep–Dec; Summer Jan–Feb; Spring 2nd fortnight Feb – 1st week Mar."
        },
        soil: {
            types: ["Sandy soil", "Sandy loam soil"],
            bestIn: "Well-drained sandy and sandy-loam soils",
            drainage: "Well-drained; clayey soils not suitable",
            phRange: "6.0–7.5",
            avoid: ["Clayey soil", "Waterlogged soil", "Frost-prone areas"]
        },
        landPreparation: [
            "One ploughing with soil-turning plough followed by 2 harrowing to achieve tilth of 12–18 cm",
            "Apply FYM or compost at 5 tonnes/ha and incorporate before sowing",
            "Apply Gypsum at 250 kg/ha at 20–25 DAS (days after sowing)"
        ],
        sowingSeasons: [
            { season: "Kharif (Western India)", months: "June–July", sowingTime: "Onset of monsoon / last week of May – first week of June (irrigated)", optimumTime: "June to July" },
            { season: "Kharif (Peninsular India)", months: "25 June – 31 July", sowingTime: "25 June", optimumTime: "Late June to July" },
            { season: "Rabi", months: "September–December", sowingTime: "September", optimumTime: "September to December" },
            { season: "Summer", months: "January–February", sowingTime: "January", optimumTime: "January to February" },
            { season: "Spring", months: "2nd fortnight of February – 1st week of March", sowingTime: "Mid-February", optimumTime: "Feb 15 – Mar 7" }
        ],
        seedRate: {
            dibbling: "Spreading variety: 80–100 kg/ha at 60×10 cm; Bunch type: 100–125 kg/ha at 45×10 cm",
            drilling: "Via seed drill / dibbling / behind country plough",
            spacing: {
                row: "Spreading: 60 cm; Bunch: 45 cm",
                plant: "10 cm (both varieties)",
                depth: "Standard sowing depth"
            }
        },
        irrigation: {
            waterRequirement: "600–1500 mm rainfall; first irrigation before sowing",
            cycles: "Every 10–15 days depending on soil and weather; critical at flowering, pegging, pod formation",
            criticalStages: ["Flowering", "Pegging", "Pod formation"],
            recommendations: [
                "First irrigation before sowing",
                "Subsequent irrigations every 10–15 days",
                "Critical stages: flowering, pegging and pod formation — do not miss irrigation",
                "First weeding at 3–4 weeks after sowing",
                "Apply Pendimethalin or Metachlor as pre-emergence weedicide alternatively"
            ]
        },
        nutrients: {
            fym: "5 tonnes/ha FYM or compost incorporated before sowing",
            nitrogen: "20–40 kg/ha at initial stages",
            phosphorus: "40 kg/ha in furrows before sowing; apply as Single Super Phosphate (SSP) — 30 kg/ha meets requirement",
            potassium: "40 kg/ha in furrows before sowing",
            other: [
                "Seed treatment: Thiram 3g/kg OR Mancozeb 3g/kg OR Carbendazim 2g/kg of seeds",
                "Inoculate with Chlorpyriphos 20EC at 25 ml/kg to control white grubs",
                "Gypsum at 250 kg/ha applied at 20–25 DAS",
                "Fertilizer mixed into furrows — seeds must NOT come in direct contact with fertilizer",
                "Keep pod moisture <9% and kernel moisture <8% post-harvest to prevent aflatoxin (liver cancer risk)"
            ]
        },
        harvesting: {
            indicators: "Yellow foliage, spotting of leaves, dropping of old leaves indicate maturity",
            methods: [
                "Uprooting by hand (compact varieties for easy uprooting)",
                "Harvest when foliage yellows and leaves begin to drop"
            ],
            drying: "Reduce pod moisture to <9% and kernel moisture to <8% — higher moisture promotes aflatoxin (liver cancer)"
        },
        yield: {
            irrigated: { grain: "Spreading type: 1500–2000 kg/ha; TG-17: 20–27 quintals/ha", fodder: "N/A" },
            rainfed: { grain: "Bunch type: 1000–1500 kg/ha; Kadiri 3: 17–20 quintals/ha", fodder: "N/A" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–7", description: "Treated seeds sown by drill/dibbling at appropriate spacing; fertilizers in furrows." },
            { stage: "Germination & Establishment", duration: "Day 7–20", description: "Seedlings establish; first weeding at 3–4 weeks." },
            { stage: "Vegetative Growth & Gypsum", duration: "Day 20–40", description: "Active vegetative growth; Gypsum applied at 20–25 DAS @ 250 kg/ha." },
            { stage: "Flowering & Pegging", duration: "Day 40–65", description: "Critical stage — flowers form and pegs enter soil; irrigation essential." },
            { stage: "Pod Formation & Fill", duration: "Day 65–90", description: "Pods develop underground; critical irrigation; adequate moisture needed." },
            { stage: "Maturity & Harvest", duration: "Day 100–110", description: "Foliage yellows, leaves drop; uproot plants; dry to <9% pod moisture." }
        ],
        activities: [
            { month: 5, type: "sowing" },    // June — Kharif sowing (Western)
            { month: 6, type: "sowing" },    // July — Kharif sowing (Peninsular)
            { month: 7, type: "growing" },   // August — vegetative/flowering
            { month: 8, type: "growing" },   // September — pod formation
            { month: 9, type: "growing" },   // October — pod fill
            { month: 10, type: "harvesting" }// November — harvest
        ]
    },
    sesame: {
        id: "sesame",
        name: "Sesame",
        commonName: "Sesame (Til / Gingelly)",
        botanicalName: "Sesamum indicum",
        family: "Pedaliaceae",
        icon: "🌻",
        image: "/crops/sesame.jpg",
        regions: ["West Bengal", "Karnataka", "Andhra Pradesh", "Rajasthan", "Madhya Pradesh", "Tamil Nadu", "Maharashtra"],
        duration: "1 May – 15 July",
        introduction: {
            description: "Sesame is one of the oldest crops and an important oil-yielding crop with 40–50% oil content, popularly known as Til or Gingelly. It is the oldest indigenous oilseed crop in India, with the longest history of cultivation. India ranks first globally with 19.47 lakh ha area and 8.66 lakh tonnes production. Sesame seeds and oil are widely used as a flavoring agent in Indian cuisine.",
            origin: "India (indigenous; oldest oilseed crop in India)",
            areaInIndia: "More than 85% of production from West Bengal, MP, UP, Telangana, Andhra Pradesh",
            production: "India ranks 1st globally — 19.47 lakh ha area, 8.66 lakh tonnes production",
            productivity: "Irrigated: 1200–1500 kg/ha; Rainfed: 800–1000 kg/ha",
            nutrition: {
                protein: "Rich in protein",
                fiber: "Good source of dietary fibre",
                fat: "40–50% oil content — primary oilseed crop",
                carbohydrates: "Moderate"
            }
        },
        healthBenefits: [
            "40–50% high-quality edible oil content",
            "Rich in calcium, iron, and magnesium",
            "Good source of protein and amino acids",
            "Anti-inflammatory properties (sesaminol antioxidants)",
            "Supports bone health and heart health",
            "Used as flavoring agent in traditional Indian cuisine"
        ],
        producingStates: ["West Bengal", "Madhya Pradesh", "Uttar Pradesh", "Telangana", "Andhra Pradesh", "Karnataka", "Tamil Nadu", "Rajasthan", "Maharashtra"],
        highestYieldingState: "West Bengal",
        localNames: {
            English: "Sesame / Gingelly / Til",
            Hindi: "Til",
            Tamil: "Ellu",
            Telugu: "Nuvvulu / Manchi Nuvvulu",
            Kannada: "Ellu",
            Malayalam: "Ellu",
            Gujarati: "Tal",
            Marathi: "Til",
            Bengali: "Til",
            Punjabi: "Til"
        },
        climate: {
            conditions: "Grown as Kharif crop in arid and semi-arid tropics; Rabi crop in cooler areas. Requires high temperature during lifecycle.",
            rainfall: "Up to 1600 mm rainfall tolerance; optimal 1200 mm in India",
            temperature: "25–35°C optimal; >40°C reduces oil content; >45°C or <15°C causes major yield reduction",
            additionalInfo: "Hot winds at >40°C reduce oil content. Grown across the country — almost every part of India."
        },
        soil: {
            types: ["Light textured soil", "Medium textured soil", "Wide range of soils"],
            bestIn: "Well-drained light to medium textured soils",
            drainage: "Good drainage essential; alkaline or acidic soils not suitable",
            phRange: "5.5–8.0",
            avoid: ["Alkaline soil", "Acidic soil", "Waterlogged soil"]
        },
        landPreparation: [
            "Plough 2–4 times and break clods to prepare fine tilth",
            "Broadcast seeds evenly after preparation",
            "Mix seeds with sand or dry soil (ratio 1:4) for even distribution",
            "Apply well-decomposed FYM at 1:20 ratio with soil",
            "Cover seeds with harrow followed by wooden plank after broadcasting"
        ],
        sowingSeasons: [
            { season: "Kharif (Primary)", months: "May–July", sowingTime: "May", optimumTime: "May to July (at monsoon onset)" },
            { season: "Summer Irrigated", months: "2nd fortnight of February – 1st fortnight of March", sowingTime: "Mid-February", optimumTime: "Feb 15 – Mar 15 (for VRI (SV) 1)" },
            { season: "Rabi (Cooler areas)", months: "October–November", sowingTime: "October", optimumTime: "October" }
        ],
        seedRate: {
            dibbling: "5 kg/ha",
            drilling: "5 kg/ha; mix with 4× volume of dry sand and drop evenly along furrows",
            spacing: {
                row: "30 cm",
                plant: "30 cm (thinned to 11 plants/m²)",
                depth: "3 cm"
            }
        },
        irrigation: {
            waterRequirement: "Rainfed primarily; 2–4 irrigations when available significantly boost yield",
            cycles: "Every 15–20 days after thinning; stop irrigation just before pod maturity",
            criticalStages: ["4–5 leaf stage (branching)", "Flowering", "Pod formation"],
            recommendations: [
                "Irrigate to field capacity every 15–20 days when facilities available",
                "Critical stages: 4–5 leaf stage, branching, flowering, pod formation — 3 cm surface irrigation depth",
                "Two irrigations (3 cm each) at vegetative (branching) and reproductive (flowering/pod) stages give maximum yield",
                "Single irrigation: best given in reproductive phase (flowering/pod formation)",
                "Stop irrigation just before pods begin to mature",
                "Critical stage irrigation increases yield by 35–52%"
            ]
        },
        nutrients: {
            fym: "Well-decomposed FYM at 1:20 soil ratio during land preparation",
            nitrogen: "As per variety and zone requirements",
            phosphorus: "Fertilizers applied along furrows before sowing",
            potassium: "As per soil test",
            other: [
                "Seed treatment: Bavistin 2.0 g/kg seed to prevent seed-borne diseases",
                "If bacterial leaf spot: soak seeds 30 min in 0.025% Agrimycin-100 solution before sowing",
                "Apply Azadirachtin 0.03% at 5 ml/litre at 7th and 20th DAS for caterpillar/pod borer/phyllody",
                "Dust carbaryl 10% to control leaf and pod caterpillar",
                "Preventive spray with 0.2% carbaryl against gall fly"
            ]
        },
        harvesting: {
            indicators: "Harvest when leaves turn yellow and start dangling and bottom capsules turn lemon yellow",
            methods: [
                "Harvest in morning hours by pulling plants",
                "Cut root portion when leaves fall; pile in bundles for 3–4 days",
                "Spread in sun and beat with sticks so capsules open",
                "Repeat for 3 days; first-day collected seeds reserved for seed purposes"
            ],
            drying: "Sun-dry bundled plants for 3–4 days; beat to open capsules and collect seeds"
        },
        yield: {
            irrigated: { grain: "1200–1500 kg/ha", fodder: "N/A" },
            rainfed: { grain: "800–1000 kg/ha", fodder: "N/A" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–5", description: "Seeds mixed with dry sand (1:4); sown 3 cm deep in lines 30 cm apart." },
            { stage: "Germination", duration: "Day 5–10", description: "Seeds germinate; thinned to 11 plants/m² after establishment." },
            { stage: "4–5 Leaf Stage", duration: "Day 20–30", description: "First critical irrigation stage; apply 3 cm surface irrigation." },
            { stage: "Branching & Flowering", duration: "Day 30–55", description: "Branching begins; second critical irrigation at flowering (3 cm)." },
            { stage: "Pod Formation", duration: "Day 55–75", description: "Pods form; stop irrigation before pod maturity." },
            { stage: "Maturity & Harvest", duration: "Day 80–90", description: "Leaves yellow, bottom capsules lemon yellow; harvest in morning by pulling." }
        ],
        activities: [
            { month: 4, type: "sowing" },    // May — Kharif sowing
            { month: 5, type: "sowing" },    // June — Kharif sowing
            { month: 6, type: "growing" },   // July — vegetative growth
            { month: 7, type: "growing" },   // August — flowering/pod formation
            { month: 8, type: "harvesting" } // September — harvest
        ]
    },
    jowar: {
        id: "jowar",
        name: "Jowar",
        commonName: "Jowar / Sorghum",
        botanicalName: "Sorghum bicolor",
        family: "Poaceae",
        icon: "🌾",
        image: "/crops/jowar.jpg",
        regions: ["Maharashtra", "Karnataka", "Andhra Pradesh", "Tamil Nadu", "Gujarat", "Madhya Pradesh", "Rajasthan"],
        duration: "1 March – 15 August",
        introduction: {
            description: "Sorghum (Jowar) ranks as the fifth most significant cereal crop in the world after rice, wheat, maize, and barley. It is regarded as a staple grain in many tropical and subtropical regions. Jowar is grown for human food, animal feed, and green fodder. It can be grown in both the Kharif and Rabi seasons. It is an indigenous African crop known for drought resilience.",
            origin: "Africa",
            areaInIndia: "Maharashtra, Karnataka, Andhra Pradesh, Tamil Nadu, Gujarat, MP, Rajasthan",
            production: "One of the most significant crops after rice and wheat; 5th largest cereal globally",
            productivity: "150–200 quintals green fodder/acre (single-cut); 280–320 quintals/acre (multicut)",
            nutrition: {
                protein: "Moderate protein content",
                fiber: "Good source of dietary fibre",
                fat: "Low",
                carbohydrates: "Rich staple cereal; primary energy source"
            }
        },
        healthBenefits: [
            "Staple grain providing food security in drought-prone regions",
            "Good source of energy for rural populations",
            "Rich in fibre supporting digestive health",
            "Gluten-free alternative to wheat",
            "Good source of iron, magnesium and phosphorus",
            "Used as animal feed — supports rural livestock economy"
        ],
        producingStates: ["Maharashtra", "Karnataka", "Andhra Pradesh", "Tamil Nadu", "Gujarat", "Madhya Pradesh", "Rajasthan"],
        highestYieldingState: "Maharashtra",
        localNames: {
            English: "Sorghum / Great Millet",
            Hindi: "Jowar",
            Tamil: "Cholam",
            Telugu: "Jonna",
            Kannada: "Jola",
            Gujarati: "Jowari",
            Marathi: "Jwari",
            Rajasthani: "Jowar"
        },
        climate: {
            conditions: "Thrives in hot, humid weather. High temperatures year-round with humid conditions are ideal.",
            rainfall: "500–1000 mm annually; waterlogging from excessive rain is harmful",
            temperature: "20–40°C optimal; avoid extreme high temperatures that reduce yield; frost damaging",
            additionalInfo: "Can flourish in dry areas. Avoid exposure to cold or frost. Waterlogging from excessive rain is bad for crop. Can be sown year-round in South India and irrigated North India."
        },
        soil: {
            types: ["Clay soil", "Loam soil"],
            bestIn: "Clay or loam soils for best results",
            drainage: "Good drainage; waterlogging harmful",
            phRange: "5.5–8.0",
            avoid: ["Waterlogged soil", "Frost-prone areas"]
        },
        landPreparation: [
            "Prepare field by drilling (kera technique)",
            "Sow in lines 25–30 cm apart at 5–6 cm depth",
            "Apply FYM or urea as basal dose at planting",
            "Apply herbicide (atrazine 0.5 kg a.i./ha or propazine 1.0 kg a.i./ha) in 900–1000 L water before seedling emergence for weed control"
        ],
        sowingSeasons: [
            { season: "Kharif (Rainy)", months: "As soon as rains begin (June–July)", sowingTime: "June", optimumTime: "Start of monsoon rains" },
            { season: "Summer / Irrigated", months: "March–August", sowingTime: "March", optimumTime: "March to August" },
            { season: "Rabi (Post-monsoon)", months: "October–November", sowingTime: "October", optimumTime: "October" }
        ],
        seedRate: {
            dibbling: "16–20 kg/acre (single-cut varieties)",
            drilling: "8–10 kg/acre (multicut varieties); kera technique in lines 25–30 cm apart at 5–6 cm deep",
            spacing: {
                row: "25–30 cm",
                plant: "As thinned",
                depth: "5–6 cm"
            }
        },
        irrigation: {
            waterRequirement: "500–1000 mm annually",
            cycles: "Summer: every 10–15 days; Post-monsoon: every 20–25 days; Rainy season: as needed",
            criticalStages: ["Germination", "Vegetative growth", "Boot stage (single-cut harvest)", "After each cutting (multicut)"],
            recommendations: [
                "Irrigate every 10–15 days during summer",
                "Irrigate every 20–25 days in post-monsoon season",
                "Water as needed during rainy season",
                "Apply first irrigation dose of urea (20 kg/acre) after first watering for multicut varieties"
            ]
        },
        nutrients: {
            fym: "Apply FYM before sowing; 110 kg urea/acre in two applications if no FYM used",
            nitrogen: "Single-cut: 110 kg urea/acre in two splits (half as basal + half after first irrigation); Multicut: 20 kg urea after first watering + 25 kg urea after each cutting",
            phosphorus: "As per soil test",
            potassium: "As per soil test",
            other: [
                "Half of urea as basal dose at seeding; remaining after first irrigation",
                "For multicut varieties: 20 kg urea after first watering; 25 kg urea after each subsequent cutting",
                "Weed management: atrazine (0.5 kg a.i./ha) or propazine (1.0 kg a.i./ha) before seedling emergence"
            ]
        },
        harvesting: {
            indicators: "Single-cut: boot stage, 70–90 DAS. Multicut: first cut at 55–60 DAS; subsequent cuts every 45–50 days.",
            methods: [
                "Single-cut varieties: harvest at boot stage (70–90 DAS)",
                "Multicut varieties: first cut at 55–60 DAS; additional cuts every 45–50 days",
                "Manual cutting with sickle"
            ],
            drying: "Grain varieties: sun-dried after harvest; fodder varieties: fed fresh or ensiled"
        },
        yield: {
            irrigated: { grain: "Grain crop yield — moderate to high", fodder: "280–320 quintals/acre (multicut)" },
            rainfed: { grain: "Moderate grain yield", fodder: "150–200 quintals/acre (single-cut)" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–7", description: "Drilled in lines (kera technique) 25–30 cm apart at 5–6 cm depth; herbicide applied pre-emergence." },
            { stage: "Germination & Establishment", duration: "Day 7–20", description: "Seedlings emerge; first irrigation applied; urea top-dressed." },
            { stage: "Vegetative Growth", duration: "Day 20–55", description: "Rapid stem and leaf growth; irrigate every 10–15 days (summer)." },
            { stage: "First Cut (Multicut)", duration: "Day 55–60", description: "First fodder cut; apply 20 kg urea after cutting." },
            { stage: "Boot Stage / Single-cut Harvest", duration: "Day 70–90", description: "Single-cut varieties harvested at boot stage for maximum yield." },
            { stage: "Subsequent Cuts (Multicut)", duration: "Every 45–50 days", description: "Next cuttings; apply 25 kg urea/acre after each cut." }
        ],
        activities: [
            { month: 2, type: "sowing" },    // March — summer/irrigated sowing
            { month: 3, type: "growing" },   // April — vegetative growth
            { month: 4, type: "growing" },   // May — growing
            { month: 5, type: "sowing" },    // June — Kharif sowing (monsoon onset)
            { month: 6, type: "growing" },   // July — Kharif growing
            { month: 7, type: "harvesting" },// August — harvest (single-cut) / end of sowing window
            { month: 8, type: "harvesting" } // September — harvest (Kharif)
        ]
    },
    amaranthus: {
        id: "amaranthus",
        name: "Amaranthus",
        commonName: "Amaranthus / Amaranth (Chaulai)",
        botanicalName: "Amaranthus spp.",
        family: "Amaranthaceae",
        icon: "🌱",
        image: "/crops/amaranthus.jpg",
        regions: ["Kerala", "Maharashtra", "Tamil Nadu", "Andhra Pradesh"],
        duration: "1 March – 30 April",
        introduction: {
            description: "Amaranthus is a herbaceous plant cultivated for over 8,000 years, considered a staple food of the Inca, Aztec, and Mayan civilizations. Though technically not a grain, it has similar nutrients and uses as wheat and oat. It is grown as a leafy vegetable, ornamental plant, and pseudocereal. Some varieties are annual, others perennial.",
            origin: "Central America (Inca/Aztec/Mayan civilizations); widely naturalized globally",
            areaInIndia: "Kerala, Tamil Nadu, Andhra Pradesh, Telangana, and Maharashtra are primary producers",
            production: "Important leafy vegetable crop in South India",
            productivity: "Multiple cuttings possible; yield depends on variety and management",
            nutrition: {
                protein: "Rich in protein — comparable to traditional cereals",
                fiber: "High dietary fibre content",
                fat: "Low",
                carbohydrates: "Rich in complex carbohydrates"
            }
        },
        healthBenefits: [
            "Naturally completely gluten-free",
            "Rich in protein, fibre, copper, selenium, magnesium, manganese, phosphorus, and iron",
            "Increases activity of antioxidants — protects liver against alcohol-induced damage",
            "Lowers inflammation caused by chronic diseases",
            "Aids in weight loss and cholesterol management",
            "Excellent alternative to wheat and oats for gluten-intolerant individuals"
        ],
        producingStates: ["Kerala", "Tamil Nadu", "Andhra Pradesh", "Telangana", "Maharashtra"],
        highestYieldingState: "Kerala",
        localNames: {
            English: "Amaranth / Amaranthus",
            Hindi: "Chaulai / Rajgira",
            Tamil: "Mulai Keerai / Thandu Keerai",
            Telugu: "Thotakura",
            Kannada: "Harive Soppu",
            Malayalam: "Cheera",
            Marathi: "Shravani Maath / Rajgira",
            Gujarati: "Rajgaro"
        },
        climate: {
            conditions: "Warm weather crop; frost-intolerant. Thrives in summer. Requires 4–5 hours of direct sunlight daily.",
            rainfall: "Moderate; sensitive to overwatering",
            temperature: "Warm soil required for germination; frost can damage even spring-established plants",
            additionalInfo: "Best grown in summer. Some varieties are annual and can be grown year-round. Cold and spring frosts are damaging."
        },
        soil: {
            types: ["Loamy soil", "Well-drained soil of all types"],
            bestIn: "Well-drained loamy soil that is slightly acidic",
            drainage: "Good drainage essential; overwatering leads to root rot and fungal disease",
            phRange: "Slightly acidic to neutral",
            avoid: ["Waterlogged soil", "Poorly drained heavy clay", "Frost-prone areas"]
        },
        landPreparation: [
            "Prepare soil to fine tilth by thorough ploughing",
            "Divide field into shallow trenches after ploughing",
            "Apply organic manure or balanced organic fertilizer before transplanting",
            "Soil should be well prepared days before transplanting seedlings"
        ],
        sowingSeasons: [
            { season: "Summer (Primary)", months: "March–April", sowingTime: "March", optimumTime: "March to April" },
            { season: "Annual varieties", months: "Year-round (suitable climate)", sowingTime: "As per regional conditions", optimumTime: "Warm months" }
        ],
        seedRate: {
            dibbling: "Transplanting method preferred — seedlings raised indoors first",
            drilling: "Seeds sown in indoor pots; transplanted once germination begins",
            spacing: {
                row: "20 cm between rows (2-row system)",
                plant: "10–15 cm between seedlings",
                depth: "Shallow — do not plant too deep (affects air circulation)"
            }
        },
        irrigation: {
            waterRequirement: "Moderate; water only when soil is slightly dry",
            cycles: "Even irrigation throughout; avoid both overwatering and underwatering",
            criticalStages: ["Transplanting", "Active vegetative growth", "After each harvest cutting"],
            recommendations: [
                "Water evenly throughout the field only when soil is slightly dry",
                "Avoid overwatering — causes root rot and fungal diseases",
                "Avoid underwatering — causes premature leaf drying and leaf fall",
                "Pump water evenly; do not create waterlogged patches"
            ]
        },
        nutrients: {
            fym: "Organic manure or balanced organic fertilizer applied before sowing/transplanting",
            nitrogen: "Nitrogen-rich fertilizer as topdressing during active growing stage at regular intervals; spray urea after each harvest to increase yield",
            phosphorus: "As part of balanced organic fertilizer",
            potassium: "As part of balanced organic fertilizer",
            other: [
                "Feed organic fertilizer to soil before sowing seeds",
                "Apply urea spray after each harvest to boost regrowth and yield",
                "Nitrogen-rich topdressing recommended during active growth stage",
                "Avoid chemical fungicides and insecticides — grown as leafy vegetable in India"
            ]
        },
        harvesting: {
            indicators: "Harvest leafy varieties when leaves are big and full of flavour. For cereal varieties, harvest when seeds fall away from cluster when gently rubbed.",
            methods: [
                "Harvest leaves when they are big and flavorful",
                "Cereal variety: harvest when seeds separate easily from cluster on gentle rubbing",
                "Multiple cuttings possible; spray urea after each cut to encourage regrowth"
            ],
            drying: "Cereal grain sun-dried after harvest; leaves consumed fresh"
        },
        yield: {
            irrigated: { grain: "Multiple harvests possible with proper management", fodder: "Abundant leafy biomass" },
            rainfed: { grain: "Good yield in warm dry conditions", fodder: "Moderate leaf yield" }
        },
        timeline: [
            { stage: "Seed Sowing (Indoor)", duration: "Day 0–10", description: "Seeds sown indoors in pots; kept warm for germination." },
            { stage: "Germination & Seedling", duration: "Day 10–21", description: "Seeds germinate; seedlings ready for transplanting." },
            { stage: "Transplanting", duration: "Day 21–25", description: "Seedlings transplanted in 2 rows, 20 cm apart, 10–15 cm between plants." },
            { stage: "Active Vegetative Growth", duration: "Day 25–50", description: "Rapid leaf growth; apply N fertilizer; water when soil is slightly dry." },
            { stage: "First Harvest", duration: "Day 40–50", description: "Leaves harvested when big and flavorful; spray urea after cutting for regrowth." },
            { stage: "Subsequent Cuttings", duration: "Every 3–4 weeks", description: "Multiple cuttings; apply urea after each harvest." }
        ],
        activities: [
            { month: 2, type: "sowing" },    // March — primary sowing/transplanting
            { month: 3, type: "growing" },   // April — active vegetative growth
            { month: 4, type: "harvesting" } // May — leaf harvest
        ]
    },
    moringa: {
        id: "moringa",
        name: "Moringa",
        commonName: "Moringa / Drumstick",
        botanicalName: "Moringa oleifera",
        family: "Moringaceae",
        icon: "🌿",
        image: "/crops/moringa.jpg",
        regions: ["Kerala", "Tamil Nadu", "Andhra Pradesh", "Karnataka", "Odisha", "West Bengal"],
        duration: "1 March – 1 October",
        introduction: {
            description: "Moringa oleifera, also known as the drumstick tree, ben oil tree, horseradish tree, and miracle tree, is a plant native to India used for centuries in cooking and as a topical medicine. It has antibacterial and antibiotic properties used to treat gastritis, ulcerative colitis, and constipation. Moringa seed oil keeps hair and skin healthy; the proteins protect skin cells from damage.",
            origin: "India (also grows in Asia, South America, and Africa)",
            areaInIndia: "Largely cultivated in southern states — Tamil Nadu, Andhra Pradesh, Karnataka, Kerala",
            production: "Major crop in South India; also cultivated in Odisha and West Bengal",
            productivity: "50–55 tonnes of pods per hectare",
            nutrition: {
                protein: "Rich in protein — protects skin cells",
                fiber: "Good source of dietary fibre",
                fat: "Low (seed oil extracted for topical use)",
                carbohydrates: "Moderate"
            }
        },
        healthBenefits: [
            "Rich in calcium, potassium, iron, magnesium, zinc, and phosphorus",
            "Rich in vitamins A, B1, B2, B3, B6, and C",
            "Antibacterial and antibiotic properties",
            "Anti-inflammatory — speeds wound healing and reduces scars",
            "Treats gastritis, ulcerative colitis, and constipation",
            "Moringa seed oil keeps hair and skin healthy",
            "Proteins protect skin cells from damage and skin infections"
        ],
        producingStates: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Kerala", "Odisha", "West Bengal"],
        highestYieldingState: "Tamil Nadu",
        localNames: {
            English: "Moringa / Drumstick Tree / Miracle Tree",
            Hindi: "Sajgan Shinga / Sajane Dauta / Savonjna",
            Tamil: "Murungai",
            Telugu: "Munagakaya",
            Kannada: "Nuggekai / Nugge",
            Malayalam: "Muringakka",
            Marathi: "Shevaga",
            Odia: "Sajana Chhuin"
        },
        climate: {
            conditions: "Summer crop; requires plenty of water and direct sunlight. Native to tropical and sub-tropical regions.",
            rainfall: "Moderate; drought tolerant once mature but needs consistent moisture when young",
            temperature: "25–30°C ideal; cannot thrive in extreme cold and is not frost resistant",
            additionalInfo: "Best time to grow moringa is between July and October. Cannot withstand frost."
        },
        soil: {
            types: ["Loamy soil", "Sandy soil", "Sandy loam soil"],
            bestIn: "Loamy or sandy soil; mixture of both types also works well",
            drainage: "Good drainage essential; sensitive to overwatering",
            phRange: "5–9 (ideal: 7.5 for high-quality yield)",
            avoid: ["Waterlogged soil", "Frost-prone areas", "Soggy or wet soil"]
        },
        landPreparation: [
            "Plough land thoroughly for large-scale cultivation",
            "Divide field into pits 1–1.5 m apart on all sides",
            "Pits should be 50 cm deep and wide",
            "Mix topsoil with 5 kg of organic compost or manure and fill pits (do not use excavated pit soil)",
            "Fill pits with water at least one day before sowing or transplanting seedlings"
        ],
        sowingSeasons: [
            { season: "Primary (South India)", months: "July–October", sowingTime: "July", optimumTime: "July to October" },
            { season: "Extended Season", months: "March–October", sowingTime: "March", optimumTime: "July to October" }
        ],
        seedRate: {
            dibbling: "25 kg/acre (3–5 seeds per hole, 2 inches apart, 0.5 inch deep)",
            drilling: "25 kg/acre",
            spacing: {
                row: "1–1.5 m on all sides (pit method)",
                plant: "1–1.5 m",
                depth: "0.5 inch (approx. 1.5 cm)"
            }
        },
        irrigation: {
            waterRequirement: "Moderate when young; mature plants are drought tolerant",
            cycles: "Consistent moisture without waterlogging; deep watering preferred over frequent light watering",
            criticalStages: ["Germination", "Seedling establishment", "Flowering"],
            recommendations: [
                "Do not water heavily for the first few days after sowing",
                "Soil should be moist but not soggy",
                "Deep watering preferred over frequent light watering",
                "Mature moringa is drought tolerant and can yield even in dry conditions",
                "Moringa is sensitive to overwatering — avoid waterlogging"
            ]
        },
        nutrients: {
            fym: "5 kg organic compost or manure mixed per pit at land preparation",
            nitrogen: "General all-purpose fertilizer application recommended",
            phosphorus: "As part of all-purpose fertilizer",
            potassium: "As part of all-purpose fertilizer",
            other: [
                "Add compost to soil before sowing seeds",
                "Mature plants do not require regular fertilization",
                "Add organic compost or manure to topsoil periodically for mature plants",
                "Organic methods preferred — neem and datura extract for pest control"
            ]
        },
        harvesting: {
            indicators: "Leaves harvestable after 6–12 months of planting depending on growth; pods harvested at maturity",
            methods: [
                "Harvest leaves after 6–12 months of planting",
                "Pods harvested at maturity (drumstick stage)",
                "Cuttings bloom within 8 months of planting"
            ],
            drying: "Leaves can be dried to make moringa powder; pods consumed fresh"
        },
        yield: {
            irrigated: { grain: "50–55 tonnes of pods/ha", fodder: "Abundant leaves for medicinal and nutritional use" },
            rainfed: { grain: "Good yield even in drought conditions once mature", fodder: "Moderate leaf yield" }
        },
        timeline: [
            { stage: "Planting / Sowing", duration: "Mar–Oct", description: "Seeds sown (3–5 per hole) or cuttings/seedlings transplanted in prepared pits." },
            { stage: "Seedling Establishment", duration: "Month 1–2", description: "Careful watering — moist but not soggy; root development phase." },
            { stage: "Vegetative Growth", duration: "Month 2–6", description: "Rapid growth; deep watering preferred; first leaf harvest possible." },
            { stage: "First Harvest (Leaves)", duration: "Month 6–12", description: "Leaves harvested; cuttings first bloom at 8 months." },
            { stage: "Pod Production", duration: "Month 8–12+", description: "Flowers and drumstick pods develop; 50–55 t/ha pod yield." }
        ],
        activities: [
            { month: 2, type: "sowing" },    // March — planting begins
            { month: 3, type: "growing" },   // April — seedling establishment
            { month: 4, type: "growing" },   // May — vegetative growth
            { month: 5, type: "growing" },   // June — vegetative growth
            { month: 6, type: "sowing" },    // July — primary sowing window
            { month: 7, type: "growing" },   // August — growing
            { month: 8, type: "growing" },   // September — growing
            { month: 9, type: "harvesting" } // October — leaf/pod harvest begins
        ]
    },
    cowpea: {
        id: "cowpea",
        name: "Cowpea",
        commonName: "Cowpea (Lobia)",
        botanicalName: "Vigna sinensis",
        family: "Leguminosae (Fabaceae)",
        icon: "🫘",
        image: "/crops/cowpea.jpg",
        regions: ["Karnataka", "Rajasthan", "Gujarat", "Maharashtra", "Tamil Nadu", "Kerala", "Punjab", "Haryana", "Uttar Pradesh"],
        duration: "1 March – 15 July",
        introduction: {
            description: "Cowpea is one of the most important food legume crops of Asia, Africa, southern Europe and South America. It is a Kharif season warm-weather crop with soil-improving properties (nitrogen fixation). It is used as grain, fodder (chara), and green vegetable pods. Cowpea is a self-pollinating crop of African origin.",
            origin: "Africa",
            areaInIndia: "Uttar Pradesh is the leading state in production; grown across Karnataka, Gujarat, Maharashtra, Tamil Nadu, Kerala, Punjab, Haryana and Rajasthan",
            production: "Africa has highest global production; India is a major producer in Asia",
            productivity: "Vegetable: 45–90 DAS harvest; Grain: 90–125 DAS harvest",
            nutrition: {
                protein: "23% — protein-rich grain legume",
                fiber: "Good source of dietary fibre",
                fat: "1.8%",
                carbohydrates: "60.3%"
            }
        },
        healthBenefits: [
            "Protein-rich grain (23%) — excellent plant protein source",
            "High carbohydrate content for energy (60.3%)",
            "Good source of dietary fibre for digestion",
            "Rich in essential amino acids",
            "Improves soil fertility through nitrogen fixation",
            "Low fat (1.8%) — heart-friendly legume"
        ],
        producingStates: ["Uttar Pradesh", "Karnataka", "Rajasthan", "Gujarat", "Maharashtra", "Tamil Nadu", "Kerala", "Punjab", "Haryana"],
        highestYieldingState: "Uttar Pradesh",
        localNames: {
            English: "Cowpea / Black-eyed Pea",
            Hindi: "Lobia / Chawali",
            Tamil: "Karamani",
            Telugu: "Alasandalu",
            Kannada: "Alasande",
            Malayalam: "Vanpayar",
            Gujarati: "Chola",
            Marathi: "Chawali",
            Punjabi: "Rongi / Lobia"
        },
        climate: {
            conditions: "Warm-weather crop; can survive in drought conditions. Cannot survive in cold climate.",
            rainfall: "300–400 mm water requirement; drought tolerant",
            temperature: "Germination: 12–15°C; Optimal growth: 25–35°C",
            additionalInfo: "Summer crop requires more irrigation (4–5) due to high temperature and low humidity. Kharif season crop primarily."
        },
        soil: {
            types: ["Sandy loam soil"],
            bestIn: "Sandy loam soil with good water drainage",
            drainage: "Good drainage capacity essential",
            phRange: "4.5–8.0",
            avoid: ["Waterlogged soil", "Heavy clay soil with poor drainage"]
        },
        landPreparation: [
            "Prepare well-drained seedbed",
            "Apply FYM during land preparation",
            "Land should be leveled and weed-free before sowing"
        ],
        sowingSeasons: [
            { season: "Summer", months: "February–March", sowingTime: "February", optimumTime: "February to March" },
            { season: "Rainy / Kharif", months: "June–July", sowingTime: "June", optimumTime: "June to July" }
        ],
        seedRate: {
            dibbling: "15–20 kg/ha (grain); 20–25 kg/ha (green pod); 35–40 kg/ha (fodder)",
            drilling: "15–20 kg/ha (grain); 35–40 kg/ha (fodder crop)",
            spacing: {
                row: "Summer: 30 cm; Rainy season: 45 cm",
                plant: "10 cm (both seasons)",
                depth: "Standard sowing depth"
            }
        },
        irrigation: {
            waterRequirement: "300–400 mm total water requirement",
            cycles: "Summer: 4–5 irrigations; General: 3–4 irrigations",
            criticalStages: ["Germination", "Flowering", "Pod development"],
            recommendations: [
                "3–4 irrigations generally sufficient",
                "Summer crop needs 4–5 irrigations due to high temperature and low humidity",
                "Soil and climate are major factors determining irrigation frequency"
            ]
        },
        nutrients: {
            fym: "10–15 tonnes/ha",
            nitrogen: "20 kg/ha (being a legume, fixes atmospheric nitrogen)",
            phosphorus: "40–50 kg/ha",
            potassium: "As per soil test",
            other: [
                "Being a legume, cowpea fixes atmospheric nitrogen and improves soil fertility",
                "Low N requirement due to symbiotic nitrogen fixation"
            ]
        },
        harvesting: {
            indicators: "Vegetable: 45–90 DAS; Grain: 90–125 DAS; Fodder cutting: 40–45 DAS",
            methods: [
                "Harvest green pods for vegetable use at 45–90 DAS",
                "Harvest for grain at 90–125 DAS when pods are dry",
                "Fodder cutting done at 40–45 days after sowing"
            ],
            drying: "Before storage, threshed crop must be sun-dried thoroughly"
        },
        yield: {
            irrigated: { grain: "Varies by variety (CO1: 135d; CO2: 90d)", fodder: "High fodder yield at 35–40 kg/ha seed rate" },
            rainfed: { grain: "Suitable for rainfed — CO1 and Paiyur 1 recommended", fodder: "Good fodder yield even rainfed" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–7", description: "Seeds sown at appropriate spacing (30×10 cm summer; 45×10 cm rainy)." },
            { stage: "Germination & Establishment", duration: "Day 7–20", description: "Seedlings emerge; nitrogen fixation starts via root nodules." },
            { stage: "Vegetative Growth", duration: "Day 20–40", description: "Rapid vegetative growth; first irrigation critical in summer." },
            { stage: "Fodder Cutting (if fodder use)", duration: "Day 40–45", description: "Fodder crop cut at 40–45 DAS." },
            { stage: "Flowering & Pod Development", duration: "Day 45–90", description: "Flowers and green pods develop; vegetable harvest begins at 45 DAS." },
            { stage: "Grain Maturity & Harvest", duration: "Day 90–125", description: "Pods dry for grain harvest; sun-dry before storage." }
        ],
        activities: [
            { month: 1, type: "sowing" },    // February — summer sowing
            { month: 2, type: "sowing" },    // March — summer sowing
            { month: 3, type: "growing" },   // April — vegetative growth (summer)
            { month: 4, type: "growing" },   // May — flowering (summer)
            { month: 5, type: "harvesting" },// June — harvest (summer) + rainy sowing
            { month: 6, type: "sowing" },    // July — rainy sowing
            { month: 7, type: "growing" },   // August — growing (rainy)
            { month: 8, type: "harvesting" } // September — grain harvest (rainy)
        ]
    },
    spinach: {
        id: "spinach",
        name: "Spinach",
        commonName: "Spinach (Palak)",
        botanicalName: "Spinacia oleracea",
        family: "Amaranthaceae",
        icon: "🥬",
        image: "/crops/spinach.jpg",
        regions: ["Maharashtra", "Kerala", "West Bengal", "Karnataka", "Tamil Nadu", "Andhra Pradesh", "Gujarat", "Uttar Pradesh", "Telangana"],
        duration: "16 February – 31 March (Rabi); 1 September – 31 October (Kharif)",
        introduction: {
            description: "Spinach is a perennial leaf vegetable grown throughout the world and across India. The name of spinach stands equal with the term 'health' due to its excellent nutritional value. It is an annual, cross-pollinated crop that is comparatively easy to grow — in pots, containers, and backyards alike.",
            origin: "Persia (Iran)",
            areaInIndia: "Maharashtra, West Bengal, Gujarat, AP, Telangana, Kerala, Tamil Nadu, Karnataka, UP",
            production: "Major leafy vegetable crop across India; grown throughout the year",
            productivity: "60–80 quintals per hectare on average",
            nutrition: {
                protein: "Sufficient protein content",
                fiber: "Good source of dietary fibre",
                fat: "Very low",
                carbohydrates: "Low calorie"
            }
        },
        healthBenefits: [
            "Very good source of Vitamins A and C",
            "Rich in iron and calcium",
            "Excellent antioxidant content",
            "Supports eye health (beta-carotene)",
            "Aids in building immunity",
            "Supports bone health (calcium & Vitamin K)"
        ],
        producingStates: ["Maharashtra", "West Bengal", "Gujarat", "Andhra Pradesh", "Telangana", "Kerala", "Tamil Nadu", "Karnataka", "Uttar Pradesh"],
        highestYieldingState: "West Bengal",
        localNames: {
            English: "Spinach",
            Hindi: "Palak",
            Tamil: "Pasalai Keerai",
            Telugu: "Palakura",
            Kannada: "Palak Soppu",
            Malayalam: "Cheera",
            Gujarati: "Palakh",
            Bengali: "Palong Shaak",
            Marathi: "Palak"
        },
        climate: {
            conditions: "Rabi season crop but can be cultivated year-round. Leaves are frost resistant compared to other crops.",
            rainfall: "Moderate; irrigation important in dry periods",
            temperature: "Moderate temperatures ideal; tolerant to warm weather but bolting may occur",
            additionalInfo: "Warm weather can reduce productivity and cause premature bolting. Best in cool, mild conditions. Rabi crop primarily."
        },
        soil: {
            types: ["Sandy loam soil", "Wide range of soils with good fertility"],
            bestIn: "Sandy loam soil with good drainage and fertility",
            drainage: "Well-drained soil essential",
            phRange: "6.0–7.5",
            avoid: ["Poorly drained soil", "Highly acidic soil"]
        },
        landPreparation: [
            "Plough field 5–6 times to achieve soft soil and fine tilth",
            "Land should be weed-free and leveled",
            "Add micronutrients in case of soil deficiency",
            "Prepare proper irrigation channels in the field",
            "Mix FYM, phosphorus, and half dose of nitrogen during land preparation"
        ],
        sowingSeasons: [
            { season: "Rabi (Winter)", months: "February–March", sowingTime: "16 February", optimumTime: "February to March" },
            { season: "Kharif (Late Monsoon)", months: "September–October", sowingTime: "September", optimumTime: "September to October" }
        ],
        seedRate: {
            dibbling: "4–6 kg/acre (winter); 10–15 kg/acre (summer)",
            drilling: "4–6 kg/acre (winter); 10–15 kg/acre (summer)",
            spacing: {
                row: "25–35 cm",
                plant: "10–12 cm",
                depth: "1.5–2.0 cm"
            }
        },
        irrigation: {
            waterRequirement: "Based on soil moisture availability and climatic conditions",
            cycles: "Winter: every 10–12 days; Rainy season: minimal irrigation needed",
            criticalStages: ["After sowing", "After each cutting"],
            recommendations: [
                "Irrigate at 10–12 day intervals in winter season",
                "Apply light irrigation after each cutting along with fertilizer top-dress",
                "Minimal irrigation required in rainy season"
            ]
        },
        nutrients: {
            fym: "25 tonnes/ha of farmyard manure mixed at land preparation",
            nitrogen: "Half dose at land preparation + two divided doses after each cutting (with light irrigation)",
            phosphorus: "90 kg/ha at land preparation",
            potassium: "30 kg/ha potassium oxide at land preparation",
            other: [
                "Soil clinical test recommended to determine exact fertilizer requirement",
                "Second half of N split into two doses — one after each cutting",
                "Add micronutrients if soil deficiency is detected"
            ]
        },
        harvesting: {
            indicators: "First harvest in 25–30 days from sowing; subsequent cuttings every 20–25 days",
            methods: [
                "Broadcast or line-sown crop facilitates easy cutting",
                "Cut at ground level with sharp tool",
                "Multiple cuttings possible depending on variety"
            ],
            drying: "N/A — consumed fresh; refrigerate to extend shelf life"
        },
        yield: {
            irrigated: { grain: "60–80 quintals/ha", fodder: "N/A" },
            rainfed: { grain: "40–60 quintals/ha", fodder: "N/A" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–5", description: "Broadcast or line sowing at 1.5–2.0 cm depth; rows 25–35 cm apart." },
            { stage: "Germination & Establishment", duration: "Day 5–15", description: "Seedlings emerge and establish; maintain soil moisture." },
            { stage: "Vegetative Growth", duration: "Day 15–25", description: "Rapid leaf growth; apply fertilizer and irrigate." },
            { stage: "First Harvest", duration: "Day 25–30", description: "First cutting; apply N top-dress with light irrigation after cutting." },
            { stage: "Subsequent Cuttings", duration: "Every 20–25 days", description: "Regular cuttings; apply fertilizer after each cut." }
        ],
        activities: [
            { month: 1, type: "sowing" },    // February — Rabi sowing
            { month: 2, type: "growing" },   // March — vegetative growth
            { month: 3, type: "harvesting" },// April — harvest
            { month: 8, type: "sowing" },    // September — Kharif sowing
            { month: 9, type: "growing" },   // October — vegetative growth
            { month: 10, type: "harvesting" }// November — harvest
        ]
    },
    barnyardMillet: {
        id: "barnyardMillet",
        name: "Barnyard Millet",
        commonName: "Barnyard Millet (Sanwa / Oodalu)",
        botanicalName: "Echinochloa frumentacea",
        family: "Poaceae (Subfamily: Panicoideae)",
        icon: "🌾",
        image: "/crops/barnyard-millet.jpg",
        regions: ["Tamil Nadu", "Andhra Pradesh", "Madhya Pradesh", "Uttar Pradesh", "Karnataka", "Bihar", "Maharashtra"],
        duration: "1 February – 31 March",
        introduction: {
            description: "Barnyard millet is a food crop domesticated in India, used for both grain and fodder. Also known as Japanese Barnyard Millet, Oodalu, Ooda, Sanwa, Sawan, and Sanwank. It is the best source of digestible protein with a good balance of soluble and insoluble dietary fibre. It can survive waterlogging in addition to being drought resistant, and is typically cultivated as a rainfed crop.",
            origin: "Central Asia (then spread to Europe, America, China and India)",
            areaInIndia: "Tamil Nadu, Andhra Pradesh, Karnataka, Maharashtra, Madhya Pradesh, Uttar Pradesh, Bihar",
            production: "Cultivated in Malaysia, East Indies, China, Japan, India, Africa and USA",
            productivity: "400–600 kg grain/ha; up to 10–12 quintals/ha with improved techniques",
            nutrition: {
                protein: "Best source of digestible protein among millets",
                fiber: "Good balance of soluble and insoluble dietary fibre",
                fat: "Low",
                carbohydrates: "Good supply of complex carbohydrates"
            }
        },
        healthBenefits: [
            "Best source of digestible protein",
            "Good balance of soluble and insoluble dietary fibre",
            "Gluten-free alternative grain",
            "Suitable for diabetics due to low glycemic index",
            "Rich in iron and calcium",
            "Supports digestive health"
        ],
        producingStates: ["Tamil Nadu", "Andhra Pradesh", "Madhya Pradesh", "Uttar Pradesh", "Karnataka", "Bihar", "Maharashtra", "Uttarakhand"],
        highestYieldingState: "Uttarakhand",
        localNames: {
            English: "Barnyard Millet / Japanese Barnyard Millet",
            Hindi: "Sanwa / Sawan / Sanwank",
            Tamil: "Kuthiraivali",
            Telugu: "Udalu",
            Kannada: "Oodalu / Ooda",
            Gujarati: "Banti",
            Marathi: "Vari / Bhagar"
        },
        climate: {
            conditions: "Warm, somewhat humid climate. Highly drought resistant; also tolerates waterlogging.",
            rainfall: "Rainfed crop; tolerates variable rainfall including waterlogged conditions",
            temperature: "Warm conditions preferred; can grow from sea level to 2000 m altitude on Himalayan slopes",
            additionalInfo: "Resilient crop that endures harsh weather better than most grains. Grown on Himalayan slopes from sea level to 2000 m. In hills, dry seeding before monsoon onset is practised."
        },
        soil: {
            types: ["Sandy loam soil", "Loam soil", "Marginally fertile soils", "Partially waterlogged soils"],
            bestIn: "Sandy loam to loam soil with significant organic matter",
            drainage: "Tolerates partial waterlogging; drain excess water after heavy storms",
            phRange: "Moderate; grows on marginal soils",
            avoid: ["Poorly fertile soils", "Stony and gravelly soils"]
        },
        landPreparation: [
            "Only minimal preparation needed due to marginal soil cultivation",
            "Two passes of local plow followed by harrowing and planking",
            "Seedbed preparation is light — fine tilth not mandatory"
        ],
        sowingSeasons: [
            { season: "Tamil Nadu – Rainfed", months: "September–October", sowingTime: "September", optimumTime: "September–October" },
            { season: "Tamil Nadu – Irrigated", months: "February–March", sowingTime: "February", optimumTime: "February–March" },
            { season: "Uttaranchal / North Eastern States", months: "April–May", sowingTime: "April", optimumTime: "April–May" },
            { season: "Hills – Dry Seeding", months: "Before monsoon onset", sowingTime: "Pre-monsoon", optimumTime: "First two weeks of July (plains)" }
        ],
        seedRate: {
            dibbling: "8–10 kg/ha (broadcast)",
            drilling: "8–10 kg/ha (drilled in furrows 3–4 cm deep)",
            spacing: {
                row: "25 cm",
                plant: "As thinned after germination",
                depth: "3–4 cm"
            }
        },
        irrigation: {
            waterRequirement: "Generally no irrigation required (rainfed crop)",
            cycles: "One irrigation at panicle initiation stage if prolonged dry spell occurs",
            criticalStages: ["Panicle initiation (if dry spell occurs)"],
            recommendations: [
                "No irrigation required under normal monsoon conditions",
                "Apply one irrigation at panicle start stage during prolonged drought",
                "Drain excess water from field after heavy storms",
                "Field should be weed-free for first 25–30 days"
            ]
        },
        nutrients: {
            fym: "5–10 tonnes/ha of farmyard manure or compost",
            nitrogen: "40 kg/ha; half top-dressed 25–30 days after planting if irrigation is available",
            phosphorus: "30 kg P₂O₅/ha; incorporated at planting",
            potassium: "50 kg/ha; fully incorporated at planting",
            other: [
                "All fertilizer incorporated into soil during planting",
                "Top-dress remaining half of N at 25–30 days after planting (if irrigated)"
            ]
        },
        harvesting: {
            indicators: "Harvest when crop is fully mature; grain firm and hard",
            methods: [
                "Chopped with sickles from ground level at full maturity",
                "Left in field for roughly one week before threshing",
                "Threshed by bullocks' feet (traditional method)"
            ],
            drying: "Field-dried for ~1 week post-cutting before threshing"
        },
        yield: {
            irrigated: { grain: "10–12 quintals/ha (improved techniques)", fodder: "1200 kg/ha straw" },
            rainfed: { grain: "400–600 kg/ha", fodder: "1200 kg/ha straw" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–7", description: "Broadcast or drill sown at 8–10 kg/ha in rows 25 cm apart; 3–4 cm depth." },
            { stage: "Germination & Establishment", duration: "Day 7–25", description: "Seedlings establish; field kept weed-free; two weedings done by Day 30." },
            { stage: "Vegetative Growth", duration: "Day 25–55", description: "Active vegetative growth; top-dress N at 25–30 DAS if irrigated." },
            { stage: "Panicle Initiation", duration: "Day 55–75", description: "Panicle initiation; irrigate only if dry spell occurs." },
            { stage: "Maturity & Harvest", duration: "Day 75–90", description: "Full maturity; cut with sickle, field-dry for 1 week, then thresh." }
        ],
        activities: [
            { month: 1, type: "sowing" },    // February — irrigated sowing (TN)
            { month: 2, type: "growing" },   // March — vegetative growth
            { month: 3, type: "growing" },   // April — panicle initiation / NE sowing
            { month: 4, type: "harvesting" },// May — harvest
            { month: 8, type: "sowing" },    // September — rainfed sowing (TN)
            { month: 9, type: "growing" },   // October — vegetative growth
            { month: 10, type: "growing" },  // November — panicle stage
            { month: 11, type: "harvesting" }// December — harvest
        ]
    },
    ridgeGourd: {
        id: "ridgeGourd",
        name: "Ridge Gourd",
        commonName: "Ridge Gourd (Tori / Chinese Okra)",
        botanicalName: "Luffa acutangula",
        family: "Cucurbitaceae",
        icon: "🥒",
        image: "/crops/ridge-gourd.jpg",
        regions: ["Maharashtra", "Madhya Pradesh", "Odisha"],
        duration: "1 January – 30 June",
        introduction: {
            description: "Ridge Gourd, also known as Chinese okra and vegetable gourd, is an important Indian crop grown throughout the year. It is eaten raw, pickled, or cooked in stews and is a mainstay in Asian cooking. It is considered an important crop because it can be cultivated year-round.",
            origin: "South Asia",
            areaInIndia: "Maharashtra, Madhya Pradesh, and Odisha are leading producers",
            production: "Year-round production; important vegetable crop across South Asia",
            productivity: "Harvested in about 2 months from sowing",
            nutrition: {
                protein: "Moderate",
                fiber: "Rich in dietary fibre",
                fat: "Very low (low saturated fats and cholesterol)",
                carbohydrates: "Low calorie"
            }
        },
        healthBenefits: [
            "Rich source of Vitamins A and C",
            "Good source of magnesium, folate, sodium, potassium, phosphorus, calcium and beta-carotene",
            "Low in calories, saturated fats, and cholesterol",
            "Rich in dietary fibre — aids digestion and bowel regularity",
            "Supports immune health",
            "Good for weight management"
        ],
        producingStates: ["Maharashtra", "Madhya Pradesh", "Odisha"],
        highestYieldingState: "Madhya Pradesh",
        localNames: {
            English: "Ridge Gourd / Chinese Okra / Vegetable Gourd",
            Hindi: "Tori / Torai",
            Telugu: "Beerakaya",
            Tamil: "Peerkangai",
            Malayalam: "Peechinga",
            Kannada: "Heerekai",
            Marathi: "Dodka / Shirala"
        },
        climate: {
            conditions: "Warm and humid climate preferred. Best sowing months are January or July.",
            rainfall: "Moderate; thrives in humid conditions",
            temperature: "25–30°C optimal for growth and development",
            additionalInfo: "Can be grown throughout the year. Suitable for tropical and subtropical regions."
        },
        soil: {
            types: ["Sandy loam soil"],
            bestIn: "Sandy loam soil rich in organic matter",
            drainage: "Well-drained soil; adequate moisture essential",
            phRange: "6.5–7.5",
            avoid: ["Overly wet or waterlogged conditions"]
        },
        landPreparation: [
            "Plough field to fine tilth before sowing",
            "Remove all weeds prior to sowing",
            "Apply organic manure before sowing",
            "Maintain row-to-row spacing of 1.5–2.5 m",
            "Apply Basalin @ 2–2.5 litres/ha for pre-sowing weed control"
        ],
        sowingSeasons: [
            { season: "Summer / Rabi", months: "January", sowingTime: "January", optimumTime: "January" },
            { season: "Monsoon / Kharif", months: "July", sowingTime: "July", optimumTime: "July" }
        ],
        seedRate: {
            dibbling: "1–2 kg/ha (5 seeds per pit; thin to 2 per pit after 15 days)",
            drilling: "1–2 kg/ha",
            spacing: {
                row: "1.5–2.5 m",
                plant: "As per variety requirement",
                depth: "Standard sowing depth; 3–5 seeds per pit"
            }
        },
        irrigation: {
            waterRequirement: "Moderate; weekly watering recommended to maintain soil moisture",
            cycles: "Weekly irrigation; avoid overwatering and underwatering",
            criticalStages: ["Germination", "Vine development", "Flowering", "Fruit development"],
            recommendations: [
                "Maintain soil moisture through weekly watering",
                "Do not overwater — causes root rot and hinders growth",
                "Thrives in humid conditions; avoid water stress"
            ]
        },
        nutrients: {
            fym: "Organic manure applied before sowing",
            nitrogen: "250 kg/ha (split application across cropping period)",
            phosphorus: "100 kg/ha (split application)",
            potassium: "100 kg/ha (split application)",
            other: [
                "NPK 250:100:100 kg/ha applied in splits — at sowing (Day 10), vegetative stage, flowering, and harvest",
                "Small dose of fertilizer applied 10 days after crop establishment",
                "Organic manure applied before sowing as basal dose"
            ]
        },
        harvesting: {
            indicators: "Fruit ready in about 2 months (60 days) from sowing; harvest at immature and tender stage",
            methods: [
                "Harvest fruits in immature, tender stage",
                "Do not delay harvest — quality reduces significantly with delay",
                "Can be eaten raw, pickled, or cooked"
            ],
            drying: "N/A — consumed fresh"
        },
        yield: {
            irrigated: { grain: "Good yield in about 60 days", fodder: "N/A" },
            rainfed: { grain: "Moderate yield", fodder: "N/A" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–7", description: "5 seeds sown per pit; organic manure applied as basal." },
            { stage: "Thinning & Establishment", duration: "Day 7–15", description: "Seedlings thinned to 2 per pit at 15 days; first fertilizer dose applied at Day 10." },
            { stage: "Vine Growth", duration: "Day 15–40", description: "Rapid vine growth; maintain weekly irrigation and support structure." },
            { stage: "Flowering", duration: "Day 40–55", description: "Flower blooming stage; split NPK dose applied." },
            { stage: "Harvest", duration: "Day 55–60+", description: "Immature tender fruits harvested; harvest regularly to maintain quality." }
        ],
        activities: [
            { month: 0, type: "sowing" },    // January — summer sowing
            { month: 1, type: "growing" },   // February — vine growth
            { month: 2, type: "growing" },   // March — flowering
            { month: 3, type: "harvesting" },// April — harvest
            { month: 4, type: "harvesting" },// May — continued harvest
            { month: 5, type: "harvesting" },// June — end of season
            { month: 6, type: "sowing" },    // July — monsoon sowing
            { month: 7, type: "growing" },   // August — vine growth
            { month: 8, type: "harvesting" } // September — harvest
        ]
    },
    bottleGourd: {
        id: "bottleGourd",
        name: "Bottle Gourd",
        commonName: "Bottle Gourd (Lauki)",
        botanicalName: "Lagenaria siceraria",
        family: "Cucurbitaceae",
        icon: "🫙",
        image: "/crops/bottle-gourd.jpg",
        regions: ["Bihar", "Haryana", "Uttar Pradesh", "Punjab", "Chhattisgarh", "Odisha", "Assam", "Andhra Pradesh", "Telangana", "Madhya Pradesh"],
        duration: "1 January – 28 February (Summer); 1 June – 31 July (Monsoon)",
        introduction: {
            description: "Bottle Gourd is one of the world's first cultivated plants, grown as a vine for its fruit. In India it is an important vegetable crop. In the green stage, the vegetables and leaves with stem are used as food. The hard shell is used as containers, utensils, and even musical instruments.",
            origin: "Africa (one of the oldest cultivated plants)",
            areaInIndia: "Grown in almost all states; Bihar has the largest production",
            production: "Major vegetable crop across India",
            productivity: "100–120 quintals per hectare",
            nutrition: {
                protein: "Low",
                fiber: "Good source",
                fat: "Very low",
                carbohydrates: "Low"
            }
        },
        healthBenefits: [
            "Low calorie and highly hydrating",
            "Good source of dietary fiber",
            "Supports digestive health",
            "Helps in weight management",
            "Good for heart health",
            "Rich in vitamins and minerals"
        ],
        producingStates: ["Bihar", "Uttar Pradesh", "Haryana", "Madhya Pradesh", "Chhattisgarh", "Odisha", "Punjab", "Assam", "Andhra Pradesh", "Telangana"],
        highestYieldingState: "Bihar",
        localNames: {
            English: "Bottle Gourd / White-flowered Gourd",
            Hindi: "Ghia / Lauki",
            Telugu: "Sorakya / Anapakaya",
            Tamil: "Soreikai / Chorakkai",
            Malayalam: "Chorakaa",
            Kannada: "Sorekai",
            Kashmiri: "Zeeth"
        },
        climate: {
            conditions: "Moist and hot climatic conditions required. Cannot withstand frost.",
            rainfall: "Moderate; rainy season crops need no irrigation",
            temperature: "20–32°C optimal; frost-free period of at least 4 months required",
            additionalInfo: "Best grown in Summer and Monsoon seasons. Frost is fatal to the crop."
        },
        soil: {
            types: ["Sandy loam soil", "Wide range of soils"],
            bestIn: "Sandy loam soil with good drainage",
            drainage: "Good drainage system essential",
            phRange: "6.5–7.5",
            avoid: ["Waterlogged soil", "Heavy clay without drainage"]
        },
        landPreparation: [
            "6–7 plowings followed by harrowing to bring soil to fine tilth",
            "Soil pH should be 6.5–7.5",
            "Add organic matter or FYM to enrich soil before sowing",
            "Apply Azospirillum, Phosphobacteria (2 kg/ha) and Pseudomonas (3 kg/ha) before last plowing",
            "Apply 50 kg FYM and 100 kg neem cake before last plowing"
        ],
        sowingSeasons: [
            { season: "Summer (Plains)", months: "January–February", sowingTime: "January", optimumTime: "January to end of February" },
            { season: "Monsoon/Rainy (Plains)", months: "June–July", sowingTime: "June", optimumTime: "June to July" },
            { season: "Hills", months: "April", sowingTime: "April", optimumTime: "April" }
        ],
        seedRate: {
            dibbling: "3.5–6.0 kg/ha",
            drilling: "3.5–6.0 kg/ha",
            spacing: {
                row: "2–3 m",
                plant: "1.0–1.5 m",
                depth: "2.5–3.0 cm (2–3 seeds per pit)"
            }
        },
        irrigation: {
            waterRequirement: "Immediate irrigation required after sowing",
            cycles: "Summer: every 3–4 days; Winter: as needed; Rainy season: no irrigation needed",
            criticalStages: ["Immediately after sowing", "Vine development", "Fruit set"],
            recommendations: [
                "Summer crop: irrigate every 3–4 days",
                "Winter crops: irrigate only when required",
                "Rainy season crops: no irrigation needed",
                "Drip irrigation can be used for efficiency"
            ]
        },
        nutrients: {
            fym: "20 tonnes/ha (organic matter essential for quality)",
            nitrogen: "100 g NPK 6:2:12 as basal + 10 g N/pit after 30 days of sowing",
            phosphorus: "As part of NPK 6:2:12 basal application",
            potassium: "As part of NPK 6:2:12 basal application",
            other: [
                "Seed treatment: 10 g Pseudomonas fluorescens OR 4 g Trichoderma viridae OR 2 g Carbendazim per kg of seeds",
                "Apply Azospirillum + Phosphobacteria (2 kg/ha) and Pseudomonas (3 kg/ha) before last plowing",
                "100 kg neem cake per hectare"
            ]
        },
        harvesting: {
            indicators: "Crop ready in 60–70 days; harvest when fruits are still green and tender",
            methods: [
                "Cut fruits with a sharp knife",
                "Harvest medium and tender fruits based on market requirement",
                "Do not delay harvesting — overripe fruits become rotten or dry"
            ],
            drying: "Mature fruits can be dried and used as containers or utensils"
        },
        yield: {
            irrigated: { grain: "100–120 quintals/ha", fodder: "N/A" },
            rainfed: { grain: "80–100 quintals/ha", fodder: "N/A" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–7", description: "Seeds treated and sown at 2.5–3 cm depth in pits (2–3 seeds/pit)." },
            { stage: "Germination & Vine Growth", duration: "Day 7–30", description: "Seedlings emerge and vines begin to develop." },
            { stage: "Flowering", duration: "Day 30–45", description: "White flowers appear; pollination occurs." },
            { stage: "Fruit Development", duration: "Day 45–65", description: "Fruits develop and grow to marketable size." },
            { stage: "Harvest", duration: "Day 60–70", description: "Green tender fruits harvested with sharp knife." }
        ],
        activities: [
            { month: 0, type: "sowing" },    // January — summer sowing
            { month: 1, type: "sowing" },    // February — summer sowing
            { month: 2, type: "growing" },   // March — vine growth (summer crop)
            { month: 3, type: "harvesting" },// April — harvest (summer crop)
            { month: 5, type: "sowing" },    // June — monsoon sowing
            { month: 6, type: "sowing" },    // July — monsoon sowing
            { month: 7, type: "growing" },   // August — vine growth (monsoon crop)
            { month: 8, type: "harvesting" } // September — harvest (monsoon crop)
        ]
    },
    ber: {
        id: "ber",
        name: "Ber",
        commonName: "Ber (Indian Jujube)",
        botanicalName: "Ziziphus mauritiana",
        family: "Buckthorns (Rhamnaceae)",
        icon: "🫐",
        image: "/crops/ber.jpg",
        regions: ["Haryana", "Punjab", "Uttar Pradesh", "Rajasthan", "Gujarat", "Maharashtra", "Andhra Pradesh", "Tamil Nadu", "Bihar", "Madhya Pradesh", "Telangana"],
        duration: "1 February – 31 March (Sowing); 1 July – 30 September (Growing)",
        introduction: {
            description: "Ber is a hardy fruit crop also known as 'poor man's fruit'. It is quite common in India and is easy to cultivate with less maintenance, making its commercial cultivation highly viable. Ber is resistant to drought and waterlogging, suitable for arid conditions.",
            origin: "India and China",
            areaInIndia: "Haryana, Maharashtra, Gujarat, Punjab, Rajasthan, MP, Bihar, AP, Telangana, Tamil Nadu",
            production: "Major fruit crop in arid and semi-arid regions of India",
            productivity: "114–200 kg per tree depending on variety",
            nutrition: {
                protein: "Moderate",
                fiber: "Good source",
                fat: "Very low",
                carbohydrates: "Rich"
            }
        },
        healthBenefits: [
            "Rich in Vitamin A, B and C",
            "Good source of minerals",
            "Improves immune system",
            "Helpful in treating insomnia and anxiety",
            "Good source of protein",
            "Supports overall nutrition in arid-region communities"
        ],
        producingStates: ["Haryana", "Maharashtra", "Gujarat", "Punjab", "Rajasthan", "Madhya Pradesh", "Bihar", "Andhra Pradesh", "Telangana", "Tamil Nadu"],
        highestYieldingState: "Haryana",
        localNames: {
            English: "Indian Jujube / Ber",
            Hindi: "Ber / Bor",
            Tamil: "Ilanthai",
            Telugu: "Regi Pandu",
            Kannada: "Bor",
            Gujarati: "Bor",
            Marathi: "Bor"
        },
        climate: {
            conditions: "Arid and semi-arid conditions are best. Hot and dry climate with sufficient moisture at fruiting time.",
            rainfall: "Low; drought tolerant",
            temperature: "Hot and dry; requires dryness in atmosphere during development",
            additionalInfo: "Being a hardy plant, ber can grow even in unfavorable climates. Excessive humidity negatively affects productivity."
        },
        soil: {
            types: ["Sandy loam soil", "Saline soil", "Alkaline soil", "Clayey soil", "Sandy soil"],
            bestIn: "Sandy loam soil",
            drainage: "Resistant to both drought and waterlogging",
            phRange: "Wide range; tolerates saline and alkaline soils",
            avoid: ["Excessively humid conditions"]
        },
        landPreparation: [
            "Proper ploughing, harrowing and leveling before cultivation",
            "Land should be free from weeds",
            "Pits of 60 cm × 60 cm × 60 cm should be prepared",
            "Plant spacing: 7×7 metres"
        ],
        sowingSeasons: [
            { season: "Monsoon (Primary)", months: "June–July", sowingTime: "Beginning of monsoon", optimumTime: "June" },
            { season: "Irrigated Areas", months: "January–March", sowingTime: "January", optimumTime: "January to March" }
        ],
        seedRate: {
            dibbling: "One plant per pit",
            drilling: "N/A (transplanted)",
            spacing: {
                row: "7 metres",
                plant: "7 metres",
                depth: "60 cm × 60 cm × 60 cm pits"
            }
        },
        irrigation: {
            waterRequirement: "Low; drought tolerant once established",
            cycles: "Essential at dormancy stage and fruit development stage; stop in second fortnight of March",
            criticalStages: ["Dormancy", "Fruit set", "Fruit development"],
            recommendations: [
                "Irrigate when plant is in stage of dormancy",
                "Established trees do not require frequent irrigation",
                "Ensure proper irrigation at fruit development stage",
                "Stop irrigation in second fortnight of March"
            ]
        },
        nutrients: {
            fym: "Rainfed: 30 kg/tree; Irrigated: 60 kg/tree",
            nitrogen: "Rainfed: 100 g/tree; Irrigated: 500 g/tree",
            phosphorus: "Rainfed: 50 g/tree; Irrigated: 400 g/tree",
            potassium: "Rainfed: 50 g/tree; Irrigated: 400 g/tree (as Potassium oxide)",
            other: ["Fertilizer amounts differ by cultivation method and climatic conditions"]
        },
        harvesting: {
            indicators: "Harvest at right time of maturity; late harvesting causes fruit ripening and affects taste",
            methods: ["First harvest within 2–3 years of plantation", "Hand-pick at maturity"],
            drying: "Pre-cooling at 10°C required to increase storage life"
        },
        yield: {
            irrigated: { grain: "150–200 kg/tree (Umran, ZG 2, Sanaur 2)", fodder: "N/A" },
            rainfed: { grain: "114–150 kg/tree (Wallaiti, ZG 2)", fodder: "N/A" }
        },
        timeline: [
            { stage: "Planting / Sowing", duration: "Feb–Mar or Monsoon onset", description: "Pits prepared and saplings planted at 7×7 m spacing." },
            { stage: "Vegetative Growth", duration: "Jul–Sep (Months 1–6)", description: "Active vegetative growth during monsoon season." },
            { stage: "Flowering", duration: "Oct–Nov", description: "Flowering commences after monsoon in hot dry conditions." },
            { stage: "Fruit Development", duration: "Nov–Feb", description: "Fruit set and development; critical irrigation stage." },
            { stage: "Harvest", duration: "Feb–Mar (from 2–3 years after planting)", description: "Matured fruits harvested by handpicking." }
        ],
        activities: [
            { month: 1, type: "sowing" },    // February — sowing/planting
            { month: 2, type: "sowing" },    // March — sowing in irrigated areas
            { month: 6, type: "growing" },   // July — monsoon vegetative growth
            { month: 7, type: "growing" },   // August — vegetative growth
            { month: 8, type: "growing" },   // September — vegetative growth
            { month: 9, type: "growing" },   // October — flowering
            { month: 10, type: "growing" },  // November — fruit development
            { month: 0, type: "harvesting" } // January/Feb — harvest
        ]
    },
    watermelon: {
        id: "watermelon",
        name: "Watermelon",
        commonName: "Watermelon",
        botanicalName: "Citrullus lanatus",
        family: "Cucurbitaceae",
        icon: "🍉",
        image: "/crops/watermelon.jpg",
        regions: ["Andhra Pradesh", "Karnataka", "West Bengal", "Rajasthan", "Odisha", "Tamil Nadu"],
        duration: "1 January – 28 February",
        introduction: {
            description: "Watermelon is one of the flowering plant species grown commercially in long frost-free warm periods. It is suitable for long distance transport and common in all tropical and subtropical areas of the world. Serotonin is a toxic substance present in watermelon, while cucurbitacin is the bitter molecule found in it.",
            origin: "Tropical Africa",
            areaInIndia: "Grown across tropical and subtropical regions",
            production: "Asia grows three-fourths of world production; China is the largest producer",
            productivity: "150–220 quintals per hectare",
            nutrition: {
                protein: "Low",
                fiber: "Moderate",
                fat: "Very low",
                carbohydrates: "Moderate"
            }
        },
        healthBenefits: [
            "Good source of zinc, manganese, magnesium and phosphorus",
            "Very low sodium and cholesterol",
            "Hydrating due to high water content",
            "Rich in antioxidants (lycopene)",
            "Supports heart health",
            "Aids in digestion"
        ],
        producingStates: ["Andhra Pradesh", "Karnataka", "West Bengal", "Rajasthan", "Odisha", "Tamil Nadu"],
        highestYieldingState: "Andhra Pradesh",
        localNames: {
            English: "Watermelon",
            Hindi: "Tarbooz",
            Tamil: "Tharboosani",
            Telugu: "Puchcha Kaya",
            Kannada: "Kallangadi",
            Bengali: "Tarbuz"
        },
        climate: {
            conditions: "Warm season crop; dry weather and long days are ideal. Abundant sunshine is essential.",
            rainfall: "Moderate; excessive humidity is harmful",
            temperature: "Germination: 20°C min; Early growth: 25–30°C; Fruit development: 30–35°C",
            additionalInfo: "Excessive humid conditions cause viruses, insects and mildew. Common in tropical and sub-tropical areas."
        },
        soil: {
            types: ["Sandy soil", "Sandy loam soil"],
            bestIn: "Sandy loam soil",
            drainage: "Good drainage is essential; poor drainage is not suitable",
            phRange: "6–7",
            avoid: ["Waterlogged soil", "Heavy clay soil", "Poor drainage soil"]
        },
        landPreparation: [
            "Fine tilth required for cultivation",
            "Seeds are normally sown directly in the field",
            "Can also be seeded in nurseries or greenhouses to prevent frost damage",
            "Apply 25 tonnes of FYM per hectare during land preparation"
        ],
        sowingSeasons: [
            { season: "North India", months: "February–March", sowingTime: "February", optimumTime: "February to March" },
            { season: "Western States", months: "Winter", sowingTime: "Winter season", optimumTime: "Winter" },
            { season: "South/East India", months: "January–February", sowingTime: "January", optimumTime: "January to February" }
        ],
        seedRate: {
            dibbling: "3.5–5.0 kg/ha",
            drilling: "3.5–5.0 kg/ha",
            spacing: {
                row: "Furrow: 2–3 m apart; Pit: 2–3.5 m apart",
                plant: "Hill method: 1–1.5 m apart",
                depth: "Standard sowing depth"
            }
        },
        irrigation: {
            waterRequirement: "Moderate; deep tap roots reduce frequency",
            cycles: "10–14 day intervals",
            criticalStages: ["Germination", "Vine development", "Fruit set", "Fruit development"],
            recommendations: [
                "Avoid excessive irrigation to prevent fruit cracking",
                "Avoid irrigation in the evening and at night to protect from foliar diseases",
                "10–14 days interval is recommended"
            ]
        },
        nutrients: {
            fym: "25 tonnes/ha during land preparation",
            nitrogen: "100 kg/ha",
            phosphorus: "60 kg/ha",
            potassium: "60 kg/ha (as Potassium oxide)",
            other: ["Apply FYM well in advance of sowing"]
        },
        harvesting: {
            indicators: "Harvest 95–120 days after sowing when the rind becomes hard and cannot be separated with a thumbnail",
            methods: ["Hand harvest when fully matured", "Check rind hardness before harvesting"],
            drying: "No drying needed; cool immediately after harvest to 12–15°C within 24 hours for long-term storage"
        },
        yield: {
            irrigated: { grain: "150–220 quintals/ha", fodder: "N/A" },
            rainfed: { grain: "150–180 quintals/ha", fodder: "N/A" }
        },
        timeline: [
            { stage: "Sowing", duration: "Day 0–10", description: "Land preparation and direct sowing or transplanting from nursery." },
            { stage: "Vine Development", duration: "Day 10–40", description: "Vine growth and establishment; requires sunlight and space." },
            { stage: "Flowering", duration: "Day 40–60", description: "Flowering stage; dry weather and abundant sunshine required." },
            { stage: "Fruit Development", duration: "Day 60–100", description: "Fruit set and development; temperature 30–35°C optimal." },
            { stage: "Maturity & Harvest", duration: "Day 95–120", description: "Fruit matures; rind hardens. Ready for harvest." }
        ],
        activities: [
            { month: 0, type: "sowing" },    // January — sowing
            { month: 1, type: "sowing" },    // February — sowing
            { month: 2, type: "growing" },   // March — vine growth
            { month: 3, type: "growing" },   // April — flowering
            { month: 4, type: "harvesting" } // May — harvest
        ]
    },
    tomato: {
        id: "tomato",
        name: "Tomato",
        commonName: "Tomato",
        botanicalName: "Solanum lycopersicum",
        family: "Solanaceae",
        icon: "🍅",
        image: "/crops/tomato.jpg",
        regions: ["Andhra Pradesh", "Karnataka", "MP"],
        duration: "Year-round (Mainly Aug-Oct)",
        activities: [
            { month: 7, type: "sowing" },
            { month: 8, type: "sowing" },
            { month: 9, type: "growing" },
            { month: 10, type: "growing" },
            { month: 11, type: "harvesting" },
            { month: 0, type: "harvesting" }
        ],
        // Placeholders
        introduction: { description: "", origin: "", areaInIndia: "", production: "", productivity: "", nutrition: { protein: "", fiber: "", fat: "", carbohydrates: "" } },
        healthBenefits: [], producingStates: [], highestYieldingState: "", localNames: {}, climate: { conditions: "", rainfall: "", temperature: "", additionalInfo: "" }, soil: { types: [], bestIn: "", drainage: "", phRange: "", avoid: [] }, landPreparation: [], sowingSeasons: [], seedRate: { dibbling: "", drilling: "", spacing: { row: "", plant: "", depth: "" } }, irrigation: { waterRequirement: "", cycles: "", criticalStages: [], recommendations: [] }, nutrients: { fym: "", nitrogen: "", phosphorus: "", potassium: "", other: [] }, harvesting: { indicators: "", methods: [], drying: "" }, yield: { irrigated: { grain: "", fodder: "" }, rainfed: { grain: "", fodder: "" } }, timeline: [],
    }
};

export const MONTHLY_CROPS: Record<string, string[]> = {
    January: ["Wheat", "Mustard", "Potato"],
    February: ["Green Gram", "Summer Maize"],
    March: ["Summer Bajra", "Moong"],
    April: ["Cowpea", "Sesame"],
    May: ["Pigeon Pea", "Jowar"],
    June: ["Bajra", "Maize", "Cotton", "Rice"],
    July: ["Soybean", "Groundnut"],
    August: ["Black Gram", "Green Gram"],
    September: ["Potato", "Toria"],
    October: ["Wheat", "Mustard", "Chickpea"],
    November: ["Barley", "Linseed"],
    December: ["Sugarbeet", "Tobacco"]
};
