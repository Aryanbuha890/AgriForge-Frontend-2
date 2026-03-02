"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import SowingMatrix from "../crop-calendar/sowing-matrix"
import CropGridView from "../crop-calendar/crop-grid-view"
import CropDetailView from "../crop-calendar/crop-detail-view"

export type CalendarView = "main" | "detail" | "month-wise" | "crop-wise"

export default function CropCalendarPage() {
    const [view, setView] = useState<CalendarView>("main")
    const [selectedCropId, setSelectedCropId] = useState<string | null>(null)
    const [isGujarati, setIsGujarati] = useState(false)

    const handleSelectCrop = (cropId: string) => {
        setSelectedCropId(cropId)
        setView("detail")
    }

    const handleBack = () => {
        setView("main")
    }

    return (
        <div className="min-h-screen bg-[#f8faf8] dark:bg-slate-950 pb-20">
            {/* Header with Navigation & Toggle */}
            <div className="sticky top-[64px] z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-green-100 dark:border-green-900/30 px-4 py-3">
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        {view === "detail" && (
                            <button
                                onClick={handleBack}
                                className="p-2 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-full transition-colors"
                            >
                                <svg className="w-5 h-5 text-green-700 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                        )}
                        <div>
                            <h1 className="text-xl font-black text-green-800 dark:text-green-400 flex items-center gap-2">
                                <span className="hidden sm:inline">🌾</span>
                                {isGujarati ? "પાક કેલેન્ડર" : "Crop Calendar"}
                            </h1>
                            {view === "main" && (
                                <p className="text-[10px] uppercase font-black tracking-tighter text-slate-400 hidden sm:block">
                                    {isGujarati ? "સ્માર્ટ ફાર્મિંગ પ્લાનર" : "Smart Farming Planner"}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setIsGujarati(!isGujarati)}
                            className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest transition-all border ${isGujarati
                                    ? "bg-green-600 text-white border-green-600 shadow-lg shadow-green-200 dark:shadow-none"
                                    : "bg-white dark:bg-slate-800 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800"
                                }`}
                        >
                            {isGujarati ? "EN" : "GUJ"}
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-8">
                <AnimatePresence mode="wait">
                    {view === "main" && (
                        <motion.div
                            key="main-view"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-12"
                        >
                            {/* 1. Matrix View (Top) */}
                            <section>
                                <div className="mb-6">
                                    <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 mb-2">
                                        {isGujarati ? "૧૨ મહિનાનું વાવણી આયોજન" : "12-Month Sowing Planner"}
                                    </h2>
                                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                                        {isGujarati
                                            ? "સમગ્ર વર્ષ માટે શ્રેષ્ઠ વાવણી, વિકાસ અને લણણીના સમયનો વિગતવાર અભ્યાસ કરો."
                                            : "Plan your agricultural activities with precision using our comprehensive yearly roadmap."}
                                    </p>
                                </div>
                                <SowingMatrix onSelectCrop={handleSelectCrop} isGujarati={isGujarati} />
                            </section>

                            {/* 2. Grid View (Below) */}
                            <section className="pt-8 border-t border-slate-200 dark:border-slate-800">
                                <div className="mb-8">
                                    <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2">
                                        {isGujarati ? "તમામ પાકો" : "Crop Catalogue"}
                                    </h2>
                                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                                        {isGujarati
                                            ? "દરેક પાક વિશે વિગતવાર કૃષિ વિષયક માહિતી માટે પાક પસંદ કરો."
                                            : "Explore deep agronomic profiles and lifecycle details for each crop."}
                                    </p>
                                </div>
                                <CropGridView onSelectCrop={handleSelectCrop} isGujarati={isGujarati} />
                            </section>
                        </motion.div>
                    )}

                    {view === "detail" && selectedCropId && (
                        <motion.div
                            key="detail"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                        >
                            <CropDetailView cropId={selectedCropId} isGujarati={isGujarati} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
