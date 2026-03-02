"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CROPS_DATA } from "../../lib/crops-data"
import { ArrowBigRightDash, Info, Sparkles } from "lucide-react"

interface SowingMatrixProps {
    onSelectCrop: (cropId: string) => void
    isGujarati: boolean
}

export default function SowingMatrix({ onSelectCrop, isGujarati }: SowingMatrixProps) {
    const [selectedRow, setSelectedRow] = useState<string | null>(null)

    const months = isGujarati
        ? ["જાન્યુ", "ફેબ્રુ", "માર્ચ", "એપ્રિલ", "મે", "જૂન", "જુલાઈ", "ઓગસ્ટ", "સપ્ટે", "ઓક્ટો", "નવે", "ડિસે"]
        : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

    const monthAbbr = isGujarati
        ? ["જાન્યુ", "ફેબ્રુ", "માર્ચ", "એપ્રિલ", "મે", "જૂન", "જુલાઈ", "ઓગસ્ટ", "સપ્ટે", "ઓક્ટો", "નવે", "ડિસે"]
        : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    const crops = Object.values(CROPS_DATA)

    const getActivitySymbol = (type: "sowing" | "growing" | "harvesting") => {
        switch (type) {
            case "sowing": return "↗"
            case "growing": return "─"
            case "harvesting": return "↯"
            default: return ""
        }
    }

    const getActivityColor = (type: "sowing" | "growing" | "harvesting") => {
        switch (type) {
            case "sowing": return "text-green-700 bg-green-50"
            case "growing": return "text-green-500 bg-green-50/20"
            case "harvesting": return "text-orange-700 bg-orange-50"
            default: return ""
        }
    }

    const getActivityLabel = (type: "sowing" | "growing" | "harvesting") => {
        if (isGujarati) {
            switch (type) {
                case "sowing": return "વાવણી"
                case "growing": return "વિકાસ"
                case "harvesting": return "લણણી"
            }
        }
        return type.charAt(0).toUpperCase() + type.slice(1)
    }

    const handleRowClick = (cropId: string) => {
        if (selectedRow === cropId) {
            onSelectCrop(cropId)
        } else {
            setSelectedRow(cropId)
        }
    }

    return (
        <div className="bg-[#fefdf9] dark:bg-slate-900 rounded-[2.5rem] p-4 md:p-8 shadow-sm border border-[#ede9df] dark:border-slate-800 my-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div className="space-y-1">
                    <h3 className="font-black text-2xl text-[#3d3935] dark:text-slate-100 uppercase tracking-tight flex items-center gap-3">
                        <Sparkles className="text-green-600" size={24} />
                        {isGujarati ? "૧૨ મહિનાનો વાવણી પ્લાનર" : "12 Month Sowing Planner"}
                    </h3>
                    <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Info size={12} className="text-green-600" />
                        {isGujarati ? "પાક પસંદ કરો અને તેની વિગતો જુઓ" : "Click a crop to highlight its life cycle"}
                    </p>
                </div>

                <div className="flex flex-wrap gap-3 text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-[#eeebe3] dark:border-slate-700 shadow-sm transition-all hover:shadow-md">
                        <span className="w-5 h-5 rounded-lg bg-green-100 flex items-center justify-center text-green-700">↗</span>
                        {isGujarati ? "વાવણી" : "Sowing"}
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-[#eeebe3] dark:border-slate-700 shadow-sm transition-all hover:shadow-md">
                        <span className="w-5 h-5 rounded-lg bg-green-50 flex items-center justify-center text-green-500">─</span>
                        {isGujarati ? "વિકાસ" : "Growing"}
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-[#eeebe3] dark:border-slate-700 shadow-sm transition-all hover:shadow-md">
                        <span className="w-5 h-5 rounded-lg bg-orange-100 flex items-center justify-center text-orange-700">↯</span>
                        {isGujarati ? "લણણી" : "Harvest"}
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-[#e5e0d5] dark:border-slate-700 bg-white dark:bg-slate-900/50 relative no-scrollbar">
                <table className="w-full border-collapse min-w-[840px]">
                    <thead>
                        <tr>
                            <th className="p-5 text-left border-r border-b border-[#e5e0d5] dark:border-slate-700 bg-[#fbf9f4] dark:bg-slate-800/80 font-black text-xs uppercase text-[#6d675b] min-w-[200px] w-[200px] sticky left-0 z-40 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.1)]">
                                {isGujarati ? "પાક / વેજીટેબલ" : "Vegetable / Crop"}
                            </th>
                            {monthAbbr.map((m, i) => (
                                <th key={i} className="p-4 border-r border-b border-[#e5e0d5] last:border-r-0 dark:border-slate-700 text-center bg-[#fbf9f4] dark:bg-slate-800/80 text-[10px] font-black text-[#8a8479] min-w-[70px]">
                                    {m}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="relative">
                        {crops.map((crop) => (
                            <tr
                                key={crop.id}
                                onClick={() => setSelectedRow(selectedRow === crop.id ? null : crop.id)}
                                className={`group cursor-pointer transition-all border-t border-[#e5e0d5] dark:border-slate-700 relative
                  ${selectedRow === crop.id ? "bg-green-50/20 dark:bg-green-900/10" : "hover:bg-slate-50 dark:hover:bg-slate-800/20"}`}
                            >
                                <td
                                    onDoubleClick={() => onSelectCrop(crop.id)}
                                    className={`p-4 border-r border-[#e5e0d5] dark:border-slate-700 bg-white dark:bg-slate-900 sticky left-0 z-30 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.1)] transition-colors min-w-[200px] w-[200px]
                  ${selectedRow === crop.id ? "bg-green-50/30 dark:bg-green-900/20" : ""}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="text-3xl transition-transform group-hover:scale-125 duration-300 drop-shadow-sm">{crop.icon}</span>
                                        <span className={`text-[13px] font-black uppercase tracking-tight transition-colors
                      ${selectedRow === crop.id ? "text-green-700 dark:text-green-400" : "text-slate-700 dark:text-slate-300 group-hover:text-green-700"}`}
                                        >
                                            {isGujarati && crop.name === "Bajra" ? "બાજરો" : crop.name}
                                        </span>
                                    </div>
                                </td>

                                {Array.from({ length: 12 }).map((_, monthIndex) => {
                                    const activity = crop.activities.find(a => a.month === monthIndex)
                                    return (
                                        <td key={monthIndex} className="p-0 border-r border-[#e5e0d5] last:border-r-0 dark:border-slate-700 text-center h-16 relative z-10 transition-colors">
                                            {activity ? (
                                                <div className="group/cell w-full h-full flex items-center justify-center">
                                                    <motion.div
                                                        initial={false}
                                                        animate={{
                                                            scale: 1,
                                                            backgroundColor: selectedRow === crop.id ? "rgba(255,255,255,0.8)" : "transparent"
                                                        }}
                                                        className={`w-full h-full flex items-center justify-center font-black text-lg ${getActivityColor(activity.type)} transition-all`}
                                                    >
                                                        <span className="relative">
                                                            {getActivitySymbol(activity.type)}

                                                            {/* Selection Floating Indicator Arrows */}
                                                            <AnimatePresence>
                                                                {selectedRow === crop.id && (
                                                                    <motion.div
                                                                        initial={{ opacity: 0, scale: 0, y: 0 }}
                                                                        animate={{
                                                                            opacity: 1,
                                                                            scale: 1,
                                                                            y: activity.type === 'sowing' ? 10 : activity.type === 'growing' ? 0 : -10
                                                                        }}
                                                                        exit={{ opacity: 0, scale: 0, y: 0 }}
                                                                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-40 pointer-events-none"
                                                                    >
                                                                        <div className={`text-white text-[8px] px-3 py-1 rounded-full font-black whitespace-nowrap shadow-xl border border-white/10
                                                                          ${activity.type === 'sowing' ? 'bg-green-600' : activity.type === 'growing' ? 'bg-blue-600' : 'bg-orange-600'}`}
                                                                        >
                                                                            {getActivityLabel(activity.type)}
                                                                        </div>
                                                                        <div className={`w-2 h-2 rotate-45 -mt-1 shadow-lg
                                                                          ${activity.type === 'sowing' ? 'bg-green-600' : activity.type === 'growing' ? 'bg-blue-600' : 'bg-orange-600'}`}
                                                                        />
                                                                    </motion.div>
                                                                )}
                                                            </AnimatePresence>
                                                        </span>
                                                    </motion.div>

                                                    {/* Tooltip */}
                                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-slate-900/95 backdrop-blur-md text-white text-[10px] px-3 py-2 rounded-xl opacity-0 group-hover/cell:opacity-100 pointer-events-none z-50 whitespace-nowrap shadow-2xl font-black border border-white/10 transition-all scale-75 group-hover/cell:scale-100">
                                                        {getActivityLabel(activity.type)} • {months[monthIndex]}
                                                    </div>
                                                </div>
                                            ) : (
                                                selectedRow === crop.id && (
                                                    <div className="w-full h-0.5 bg-green-500/10 absolute bottom-0 left-0" />
                                                )
                                            )}
                                        </td>
                                    )
                                })}

                                {/* Animated Marching Ants Border - Month Grid Only */}
                                <AnimatePresence>
                                    {selectedRow === crop.id && (
                                        <motion.div
                                            className="absolute inset-y-0 right-0 pointer-events-none z-10"
                                            style={{ left: '200px' }} // Precise offset matching the sticky column width
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                        >
                                            <svg className="absolute inset-x-0 -inset-y-[1px] w-full h-[calc(100%+2px)] overflow-visible">
                                                <motion.rect
                                                    x="0"
                                                    y="0"
                                                    width="100%"
                                                    height="100%"
                                                    fill="none"
                                                    stroke="#16a34a"
                                                    strokeWidth="4"
                                                    strokeDasharray="12 12"
                                                    initial={{ strokeDashoffset: 0 }}
                                                    animate={{ strokeDashoffset: -48 }}
                                                    transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                                                />
                                            </svg>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-8 flex flex-col items-center gap-6">
                <AnimatePresence mode="wait">
                    {selectedRow ? (
                        <motion.div
                            key="cta-active"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20, scale: 0.9 }}
                            className="flex flex-col items-center gap-4"
                        >
                            <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-full border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 font-bold text-xs uppercase tracking-tight">
                                <ArrowBigRightDash size={16} className="animate-pulse" />
                                {isGujarati ? "આ પાકની બધી વિગતો જોવા માટે બટન પર ક્લિક કરો" : "Tap the button to open full crop catalogue"}
                            </div>
                            <button
                                onClick={() => onSelectCrop(selectedRow)}
                                className="group relative flex items-center gap-4 bg-slate-900 hover:bg-green-700 text-white px-8 py-3.5 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl transition-all active:scale-95 overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                {isGujarati ? "આ પાકની સંપૂર્ણ માહિતી જુઓ" : "Open Full Crop Catalogue"}
                                <ArrowBigRightDash size={20} className="group-hover:translate-x-2 transition-transform" />
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="cta-idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-slate-400 font-bold text-xs uppercase tracking-widest flex items-center gap-3 animate-bounce"
                        >
                            <ArrowBigRightDash size={16} />
                            {isGujarati ? "તારીખ જોવા માટે કોઈ પણ પાક પર ક્લિક કરો" : "Click any crop to see its timeline"}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
