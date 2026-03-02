"use client"

import { motion } from "framer-motion"
import { Calendar, Sprout, ChevronRight } from "lucide-react"
import { CalendarView } from "../pages/crop-calendar-page"

interface CalendarLandingProps {
    onNavigate: (view: CalendarView) => void
    isGujarati: boolean
}

export default function CalendarLanding({ onNavigate, isGujarati }: CalendarLandingProps) {
    const content = {
        title: isGujarati ? "🌾 પાક કેલેન્ડર – સ્માર્ટ ફાર્મિંગ પ્લાનર" : "🌾 Crop Calendar – Smart Farming Planner",
        subtitle: isGujarati
            ? "વિગતવાર સ્ટેજ-વાર માર્ગદર્શન સાથે આખા વર્ષ માટે તમારી પાક પ્રવૃત્તિઓનું આયોજન કરો."
            : "Plan your crop activities for the entire year with detailed stage-wise guidance.",
        monthOption: isGujarati ? "મહિના મુજબનું આયોજન જુઓ" : "View Month-wise Planning",
        cropOption: isGujarati ? "પાક મુજબની વિગતો જુઓ" : "View Crop-wise Details"
    }

    return (
        <div className="flex flex-col items-center justify-center py-10 text-center max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
            >
                <h2 className="text-3xl md:text-4xl font-extrabold text-green-800 dark:text-green-400 mb-4">
                    {content.title}
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 px-4">
                    {content.subtitle}
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mt-6 px-4">
                {/* Month-wise Planning Card */}
                <motion.button
                    whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate("month-wise")}
                    className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-green-100 dark:border-green-900/30 flex flex-col items-center gap-6 group transition-all text-center"
                >
                    <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        <Calendar size={40} />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-blue-600 transition-colors">
                            {content.monthOption}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            {isGujarati ? "જાન્યુઆરીથી ડિસેમ્બર સુધીના શ્રેષ્ઠ પાકો શોધો" : "Explore best crops month by month from Jan to Dec"}
                        </p>
                    </div>
                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600">
                        <ChevronRight size={20} />
                    </div>
                </motion.button>

                {/* Crop-wise Details Card */}
                <motion.button
                    whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate("crop-wise")}
                    className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-green-100 dark:border-green-900/30 flex flex-col items-center gap-6 group transition-all text-center"
                >
                    <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                        <Sprout size={40} />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-green-600 transition-colors">
                            {content.cropOption}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            {isGujarati ? "દરેક પાક માટે સંપૂર્ણ કૃષિ વિષયક વિગતો મેળવો" : "Get full agronomic details for each specific crop type"}
                        </p>
                    </div>
                    <div className="w-10 h-10 bg-green-50 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600">
                        <ChevronRight size={20} />
                    </div>
                </motion.button>
            </div>
        </div>
    )
}
