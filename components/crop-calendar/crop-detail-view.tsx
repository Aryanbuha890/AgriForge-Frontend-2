"use client"

import { motion } from "framer-motion"
import {
    Sprout, MapPin, Wind, Droplets, Landmark,
    Target, Info, Heart, Calendar, Layers, Activity
} from "lucide-react"
import { CROPS_DATA } from "../../lib/crops-data"

interface CropDetailViewProps {
    cropId: string
    isGujarati: boolean
}

export default function CropDetailView({ cropId, isGujarati }: CropDetailViewProps) {
    const crop = CROPS_DATA[cropId]

    if (!crop) {
        return (
            <div className="py-20 text-center">
                <p className="text-xl text-slate-500">Crop data not found.</p>
            </div>
        )
    }

    // Helper for Gujarati translations (simplified for mock)
    const t = (en: string, gu: string) => (isGujarati ? gu : en)

    return (
        <div className="pb-10 space-y-10">
            {/* 1. Header Section */}
            <section className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 md:p-10 shadow-sm border border-green-100 dark:border-green-900/30 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 dark:bg-green-900/10 rounded-full -mr-20 -mt-20 blur-3xl opacity-50" />

                <div className="relative flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                    <div className="w-40 h-40 bg-green-100 dark:bg-green-900/30 rounded-3xl flex items-center justify-center text-7xl shadow-inner">
                        🌾
                    </div>
                    <div className="flex-1 space-y-4">
                        <div>
                            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
                                {t(crop.name, "બાજરો")}
                            </h2>
                            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-slate-500 dark:text-slate-400">
                                <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-medium">
                                    <Info size={14} className="text-green-600" />
                                    {t("Botanical Name: ", "વનસ્પતિશાસ્ત્રીય નામ: ")} <i>{crop.botanicalName}</i>
                                </span>
                                <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-medium">
                                    <Layers size={14} className="text-green-600" />
                                    {t("Family: ", "કુટુંબ: ")} {crop.family}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap justify-center md:justify-start gap-3">
                            {crop.regions.map((region) => (
                                <span key={region} className="px-4 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-xl text-sm font-bold border border-green-100 dark:border-green-800/30">
                                    {region}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center justify-center md:justify-start gap-2 text-orange-600 dark:text-orange-400 font-bold bg-orange-50 dark:bg-orange-900/20 px-4 py-2 rounded-2xl w-fit">
                            <Calendar size={18} />
                            {t("Active Duration: ", "સક્રિય સમયગાળો: ")} {crop.duration}
                        </div>
                    </div>

                    <button className="md:absolute top-0 right-0 p-4 bg-green-600 text-white rounded-2xl flex items-center gap-2 hover:bg-green-700 transition-colors shadow-lg">
                        <Activity size={20} />
                        <span className="hidden lg:inline">{t("Voice explanation", "અવાજ સમજૂતી")}</span>
                    </button>
                </div>
            </section>

            {/* 2. Introduction Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-green-100 dark:border-green-900/30">
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-3">
                        <span className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">📖</span>
                        {t("Introduction", "પરિચય")}
                    </h3>
                    <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                        {crop.introduction.description}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: t("Origin", "ઉત્પત્તિ"), value: crop.introduction.origin },
                            { label: t("Area", "વિસ્તાર"), value: crop.introduction.areaInIndia },
                            { label: t("Production", "ઉત્પાદન"), value: crop.introduction.production },
                            { label: t("Productivity", "ઉત્પાદકતા"), value: crop.introduction.productivity }
                        ].map((stat) => (
                            <div key={stat.label} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
                                <p className="font-bold text-slate-800 dark:text-white">{stat.value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-[2rem] p-8 text-white shadow-xl">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                        <Activity className="text-green-200" />
                        {t("Nutritional Profile", "પોષણ પરિચય")}
                    </h3>
                    <div className="space-y-4">
                        {[
                            { label: t("Protein", "પ્રોટીન"), value: crop.introduction.nutrition.protein, color: "bg-green-500" },
                            { label: t("Fiber", "ફાઈબર"), value: crop.introduction.nutrition.fiber, color: "bg-green-400" },
                            { label: t("Fat", "ચરબી"), value: crop.introduction.nutrition.fat, color: "bg-green-500/80" },
                            { label: t("Carbs", "કાર્બોહાઇડ્રેટ્સ"), value: crop.introduction.nutrition.carbohydrates, color: "bg-green-400/80" }
                        ].map((nutri) => (
                            <div key={nutri.label}>
                                <div className="flex justify-between mb-1 text-sm font-semibold">
                                    <span>{nutri.label}</span>
                                    <span>{nutri.value}</span>
                                </div>
                                <div className="w-full bg-white/20 rounded-full h-2">
                                    <div className={`${nutri.color} h-2 rounded-full`} style={{ width: nutri.value }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Health Benefits Section */}
            <section className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-green-100 dark:border-green-900/30">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
                    <Heart className="text-red-500" />
                    {t("Health Benefits", "સ્વાસ્થ્ય લાભો")}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {crop.healthBenefits.map((benefit, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -5 }}
                            className="p-6 bg-red-50/50 dark:bg-red-900/10 rounded-3xl border border-red-100 dark:border-red-900/20 text-center flex flex-col items-center gap-4 group"
                        >
                            <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center text-red-500 shadow-sm group-hover:scale-110 transition-transform">
                                <Target size={28} />
                            </div>
                            <p className="font-bold text-slate-700 dark:text-slate-200 text-sm">
                                {benefit}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 4. Climate & Soil Requirements */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-blue-100 dark:border-blue-900/30">
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-3">
                        <Wind className="text-blue-500" />
                        {t("Climate Requirements", "આબોહવાની જરૂરિયાત")}
                    </h3>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
                                <Target size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-slate-800 dark:text-white">{t("Conditions", "પરિસ્થિતિઓ")}</p>
                                <p className="text-slate-600 dark:text-slate-400">{crop.climate.conditions}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                                <Droplets className="text-blue-500" />
                                <div>
                                    <p className="text-xs text-slate-500 uppercase">{t("Rainfall", "વરસાદ")}</p>
                                    <p className="font-bold">{crop.climate.rainfall}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                                <Info className="text-orange-500" />
                                <div>
                                    <p className="text-xs text-slate-500 uppercase">{t("Temp", "તાપમાન")}</p>
                                    <p className="font-bold">{crop.climate.temperature}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-orange-100 dark:border-orange-900/30">
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-3">
                        <Landmark className="text-orange-500" />
                        {t("Soil Requirements", "જમીનની જરૂરિયાત")}
                    </h3>
                    <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                            {crop.soil.types.map(type => (
                                <span key={type} className="px-4 py-1.5 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 rounded-xl text-sm font-bold border border-orange-100 dark:border-orange-800/30">
                                    {type}
                                </span>
                            ))}
                        </div>
                        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl border border-green-100 dark:border-green-800/30">
                            <p className="font-bold text-green-800 dark:text-green-400 flex items-center gap-2">
                                <Sprout size={16} />
                                {t("Best In: ", "શ્રેષ્ઠ પાકશે: ")} {crop.soil.bestIn}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                            <p className="text-slate-600 dark:text-slate-400 text-sm font-bold">{t("Avoid:", "ટાળો:")}</p>
                            <div className="flex flex-wrap gap-2">
                                {crop.soil.avoid.map(item => (
                                    <span key={item} className="px-3 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold border border-red-100 dark:border-red-900/20">
                                        ✕ {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Sowing & Seed Info */}
            <section className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-green-100 dark:border-green-900/30 overflow-hidden relative">
                <div className="flex flex-col lg:flex-row gap-10">
                    <div className="flex-1 space-y-8">
                        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3">
                            <Calendar className="text-green-600" />
                            {t("Sowing Season", "વાવણીનો સમય")}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {crop.sowingSeasons.map((s, i) => (
                                <div key={i} className="p-6 bg-green-50/50 dark:bg-green-900/10 rounded-3xl border border-green-100 dark:border-green-900/20 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-12 h-12 bg-green-600/10 rounded-bl-3xl flex items-center justify-center text-green-600 group-hover:scale-125 transition-transform">
                                        {i === 0 ? "🌧️" : i === 1 ? "❄️" : "☀️"}
                                    </div>
                                    <h4 className="font-extrabold text-green-800 dark:text-green-400 mb-2">{s.season}</h4>
                                    <p className="text-xs text-slate-500 uppercase mb-3">{s.months}</p>
                                    <p className="text-sm text-slate-700 dark:text-slate-300">
                                        <span className="block font-bold mt-2">{t("Sowing:", "વાવણી:")}</span> {s.sowingTime}
                                    </p>
                                    <p className="text-sm text-slate-700 dark:text-slate-300">
                                        <span className="block font-bold mt-2">{t("Optimum:", "શ્રેષ્ઠ સમય:")}</span> {s.optimumTime}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/3 bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 space-y-6">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                            <Target className="text-orange-500" />
                            {t("Seed Rate & Spacing", "બિયારણ દર અને અંતર")}
                        </h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm">
                                <span className="text-sm text-slate-500">{t("Dibbling Method", "ડિબ્લિંગ પદ્ધતિ")}</span>
                                <span className="font-bold text-green-600">{crop.seedRate.dibbling}</span>
                            </div>
                            <div className="flex justify-between items-center p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm">
                                <span className="text-sm text-slate-500">{t("Drilling Method", "ડ્રિલિંગ પદ્ધતિ")}</span>
                                <span className="font-bold text-green-600">{crop.seedRate.drilling}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mt-4">
                                <div className="text-center p-3 bg-white dark:bg-slate-900 rounded-2xl">
                                    <p className="text-[10px] text-slate-500 uppercase">{t("Row-to-Row", "હારમાં")}</p>
                                    <p className="font-bold">{crop.seedRate.spacing.row}</p>
                                </div>
                                <div className="text-center p-3 bg-white dark:bg-slate-900 rounded-2xl">
                                    <p className="text-[10px] text-slate-500 uppercase">{t("Plant-to-Plant", "છોડ વચ્ચે")}</p>
                                    <p className="font-bold">{crop.seedRate.spacing.plant}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Irrigation & Fertilizers */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-blue-100 dark:border-blue-900/30">
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
                        <Droplets className="text-blue-500" />
                        {t("Irrigation Plan", "સિંચાઈ આયોજન")}
                    </h3>
                    <div className="relative border-l-2 border-blue-100 dark:border-blue-900/30 ml-3 space-y-8">
                        {crop.irrigation.criticalStages.map((stage, i) => (
                            <div key={i} className="relative pl-8">
                                <div className="absolute -left-[11px] top-1 w-5 h-5 bg-blue-500 rounded-full border-4 border-white dark:border-slate-900 shadow-md shadow-blue-200" />
                                <h4 className="font-extrabold text-blue-700 dark:text-blue-400">{stage}</h4>
                                <p className="text-sm text-slate-500">
                                    {i === 0 ? t("Initial phase irrigation", "પ્રારંભિક તબક્કાની સિંચાઈ") : i === 1 ? t("Flowering stage care", "ફૂલ આવવાના તબક્કાની સંભાળ") : t("Critical water requirement", "પાણીની કટોકટીની જરૂરિયાત")}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/10 rounded-3xl border border-blue-100 dark:border-blue-800/20">
                        <p className="text-blue-800 dark:text-blue-400 font-bold text-sm leading-relaxed">
                            <span className="block mb-2 text-xs uppercase">{t("Total Requirement:", "કુલ જરૂરિયાત:")} {crop.irrigation.waterRequirement}</span>
                            {crop.irrigation.recommendations[0]}
                        </p>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-orange-100 dark:border-orange-900/30 overflow-hidden">
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
                        <Info className="text-orange-500" />
                        {t("Manures & Fertilizers", "ખાતરનું આયોજન")}
                    </h3>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 group">
                            <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center text-orange-600 flex-shrink-0 group-hover:rotate-12 transition-transform">
                                💩
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-700 dark:text-slate-200">{t("FYM (Organic)", "છાણિયું ખાતર")}</h4>
                                <p className="text-sm text-slate-500">{crop.nutrients.fym}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { label: "N", full: "Nitrogen", value: "50%", color: "text-blue-600" },
                                { label: "P", full: "Phosphorus", value: "100%", color: "text-purple-600" },
                                { label: "K", full: "Potassium", value: "100%", color: "text-orange-600" }
                            ].map(n => (
                                <div key={n.label} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                                    <p className={`text-2xl font-black ${n.color}`}>{n.label}</p>
                                    <p className="text-[10px] text-slate-500 uppercase mt-1">{n.value} {t("at Sowing", "વાવણી વખતે")}</p>
                                </div>
                            ))}
                        </div>

                        <ul className="space-y-2">
                            {crop.nutrients.other.map((o, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                                    <span className="text-green-500 font-bold">✓</span>
                                    {o}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* 7. Yield Calculator Section */}
            <section className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-green-100 dark:border-green-900/30">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-3">
                            <Target className="text-green-600" />
                            {t("Harvest & Yield", "લણણી અને ઉત્પાદન")}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <h4 className="font-bold text-blue-700 underline underline-offset-4">{t("Irrigated Conditions", "પિયત પરિસ્થિતિ")}</h4>
                                <div className="flex gap-4">
                                    <div className="w-1/2 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/30">
                                        <p className="text-[10px] text-slate-500 uppercase">{t("Grain", "દાણા")}</p>
                                        <p className="font-black text-xl text-blue-800 dark:text-blue-400">{crop.yield.irrigated.grain}</p>
                                    </div>
                                    <div className="w-1/2 p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl border border-green-100 dark:border-green-800/30">
                                        <p className="text-[10px] text-slate-500 uppercase">{t("Fodder", "ઘાસચારો")}</p>
                                        <p className="font-black text-xl text-green-800 dark:text-green-400">{crop.yield.irrigated.fodder}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <h4 className="font-bold text-orange-700 underline underline-offset-4">{t("Rainfed Conditions", "બિન-પિયત પરિસ્થિતિ")}</h4>
                                <div className="flex gap-4">
                                    <div className="w-1/2 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-2xl border border-orange-100 dark:border-orange-800/30">
                                        <p className="text-[10px] text-slate-500 uppercase">{t("Grain", "દાણા")}</p>
                                        <p className="font-black text-xl text-orange-800 dark:text-orange-400">{crop.yield.rainfed.grain}</p>
                                    </div>
                                    <div className="w-1/2 p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl border border-green-100 dark:border-green-800/30">
                                        <p className="text-[10px] text-slate-500 uppercase">{t("Fodder", "ઘાસચારો")}</p>
                                        <p className="font-black text-xl text-green-800 dark:text-green-400">{crop.yield.rainfed.fodder}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-80 bg-green-600 rounded-[2rem] p-8 text-white shadow-xl flex flex-col items-center text-center gap-6">
                        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                            💰
                        </div>
                        <div>
                            <h4 className="text-xl font-bold mb-2">{t("Yield Calculator", "ઉત્પાદન કેલ્ક્યુલેટર")}</h4>
                            <p className="text-sm text-green-100 mb-6">{t("Auto-calculate estimated yield per vigha/acre", "પ્રતિ વીઘા/એકર દીઠ અંદાજિત ઉત્પાદન")}</p>
                            <div className="bg-white/10 p-4 rounded-2xl w-full flex items-center justify-between gap-4 border border-white/20">
                                <input type="number" placeholder="Enter Area" className="bg-transparent text-white placeholder:text-white/50 w-full outline-none font-bold" />
                                <span className="text-xs font-bold uppercase">{t("Vigha", "વીઘા")}</span>
                            </div>
                        </div>
                        <button className="w-full py-4 bg-white text-green-700 font-black rounded-2xl hover:bg-green-50 transition-colors">
                            {t("Calculate Result", "પરિણામ ગણો")}
                        </button>
                    </div>
                </div>
            </section>

            {/* 8. Smart Timeline Summary */}
            <section className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-green-100 dark:border-green-900/30">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-10 flex items-center gap-3">
                    <Activity className="text-green-600" />
                    {t("Smart Lifecycle Timeline", "સ્માર્ટ લાઈફસાયકલ ટાઈમલાઈન")}
                </h3>

                <div className="relative pt-12 pb-6 overflow-x-auto">
                    {/* Horizontal Line */}
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-green-100 dark:bg-green-900/30 -translate-y-1/2" />

                    <div className="flex justify-between items-center min-w-[600px] px-10">
                        {crop.timeline.map((item, i) => (
                            <div key={i} className="relative flex flex-col items-center gap-4">
                                {/* Node */}
                                <div className="w-12 h-12 bg-white dark:bg-slate-900 border-4 border-green-600 rounded-full flex items-center justify-center text-green-600 z-10 shadow-lg group hover:scale-125 transition-transform cursor-pointer">
                                    {i === 0 ? "🌱" : i === 1 ? "🌿" : i === 2 ? "🌾" : i === 3 ? "✨" : "🧺"}
                                </div>
                                {/* Label */}
                                <div className="text-center">
                                    <p className="font-extrabold text-slate-800 dark:text-slate-100 text-sm whitespace-nowrap">{item.stage}</p>
                                    <p className="text-[10px] text-green-600 font-bold uppercase">{item.duration}</p>
                                </div>
                                {/* Callout */}
                                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-green-800 text-white px-3 py-1 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-8 after:border-transparent after:border-top-green-800">
                                    {item.description}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-8 flex justify-center">
                    <div className="px-8 py-4 bg-green-50 dark:bg-green-900/30 rounded-3xl border border-green-100 dark:border-green-800/30 flex items-center gap-4">
                        <span className="text-3xl">⏱️</span>
                        <div>
                            <p className="text-slate-500 text-xs font-bold uppercase">{t("Estimated Total Duration", "અંદાજિત કુલ સમયગાળો")}</p>
                            <p className="text-2xl font-black text-green-800 dark:text-green-400">90–100 {t("Days", "દિવસ")}</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
