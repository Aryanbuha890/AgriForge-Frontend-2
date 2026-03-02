"use client"

import { motion } from "framer-motion"
import { CROPS_DATA } from "../../lib/crops-data"
import { Calendar, ChevronRight } from "lucide-react"

interface CropGridViewProps {
    onSelectCrop: (cropId: string) => void
    isGujarati: boolean
}

export default function CropGridView({ onSelectCrop, isGujarati }: CropGridViewProps) {
    const crops = Object.values(CROPS_DATA)

    const monthFullNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ]

    const getSowingMonths = (cropId: string) => {
        const crop = CROPS_DATA[cropId]
        const sowingMonths = crop.activities
            .filter(a => a.type === "sowing")
            .map(a => monthFullNames[a.month])

        return sowingMonths.join(", ")
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-4">
            {crops.map((crop) => (
                <motion.div
                    key={crop.id}
                    whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.15)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectCrop(crop.id)}
                    className="bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-green-100 dark:border-green-900/30 cursor-pointer group shadow-sm flex flex-col h-full"
                >
                    {/* Card Header / Image Placeholder */}
                    <div className="h-48 relative bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/40 dark:to-green-800/20 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10" />
                        <span className="text-7xl group-hover:scale-125 transition-transform duration-500 z-20">
                            {crop.icon}
                        </span>
                        <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase text-green-700 dark:text-green-400 z-20 border border-green-100/50">
                            {crop.duration}
                        </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex flex-col flex-1 gap-4">
                        <div>
                            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 group-hover:text-green-600 transition-colors">
                                {isGujarati && crop.name === "Bajra" ? "બાજરો" : crop.name}
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                                {crop.family}
                            </p>
                        </div>

                        <div className="flex-1 space-y-3">
                            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                <Calendar size={16} className="text-green-500" />
                                <span className="text-xs font-bold">{isGujarati ? "વાવણીનો સમય" : "Sowing Time"}</span>
                            </div>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200 line-clamp-2">
                                {getSowingMonths(crop.id) || (isGujarati ? "તમામ ઋતુમાં" : "Year-round")}
                            </p>
                        </div>

                        <div className="pt-4 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between group-hover:translate-x-1 transition-transform">
                            <span className="text-xs font-black uppercase text-green-600 dark:text-green-400 tracking-widest">
                                {isGujarati ? "વિગતો જુઓ" : "View Details"}
                            </span>
                            <div className="w-8 h-8 rounded-full bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-600">
                                <ChevronRight size={18} />
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}
