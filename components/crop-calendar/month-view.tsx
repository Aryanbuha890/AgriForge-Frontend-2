"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MONTHLY_CROPS } from "../../lib/crops-data"

interface MonthViewProps {
    onSelectMonth: (month: string) => void
    onSelectCrop: (cropId: string) => void
    isGujarati: boolean
}

export default function MonthView({ onSelectMonth, onSelectCrop, isGujarati }: MonthViewProps) {
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ]

    const gujaratiMonths = [
        "જાન્યુઆરી", "ફેબ્રુઆરી", "માર્ચ", "એપ્રિલ", "મે", "જૂન",
        "જુલાઈ", "ઓગસ્ટ", "સપ્ટેમ્બર", "ઓક્ટોબર", "નવેમ્બર", "ડિસેમ્બર"
    ]

    const [activeMonth, setActiveMonth] = useState<string | null>(null)

    const handleMonthClick = (month: string) => {
        setActiveMonth(month === activeMonth ? null : month)
        onSelectMonth(month)
    }

    return (
        <div className="py-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {months.map((month, index) => (
                    <motion.button
                        key={month}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleMonthClick(month)}
                        className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${activeMonth === month
                            ? "bg-green-600 border-green-600 text-white shadow-lg shadow-green-200 dark:shadow-none"
                            : "bg-white dark:bg-slate-900 border-green-50 dark:border-green-900/30 text-slate-700 dark:text-slate-300 hover:border-green-300"
                            }`}
                    >
                        <span className="text-2xl">📅</span>
                        <span className="font-bold text-sm sm:text-base">
                            {isGujarati ? gujaratiMonths[index] : month}
                        </span>
                    </motion.button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {activeMonth && (
                    <motion.div
                        key={activeMonth}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-10 p-6 bg-white dark:bg-slate-900 rounded-3xl border border-green-100 dark:border-green-900/30 shadow-sm"
                    >
                        <h3 className="text-2xl font-bold text-green-800 dark:text-green-400 mb-6 flex items-center gap-2">
                            <span className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">🌱</span>
                            {isGujarati ? "ભલામણ કરેલ પાકો – " : "Recommended Crops - "}
                            {isGujarati ? gujaratiMonths[months.indexOf(activeMonth)] : activeMonth}
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {MONTHLY_CROPS[activeMonth]?.map((crop) => (
                                <button
                                    key={crop}
                                    onClick={() => onSelectCrop(crop.toLowerCase())}
                                    className="p-4 bg-green-50 dark:bg-green-900/10 rounded-2xl border border-green-100 dark:border-green-800/20 text-left hover:bg-green-100 dark:hover:bg-green-900/30 transition-all group flex items-center justify-between"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">🌾</span>
                                        <span className="font-bold text-slate-700 dark:text-slate-200 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                                            {isGujarati && crop === "Bajra" ? "બાજરો" : crop}
                                        </span>
                                    </div>
                                    <svg className="w-5 h-5 text-green-300 group-hover:text-green-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
