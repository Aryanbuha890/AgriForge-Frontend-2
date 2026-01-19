"use client"

import { motion } from "framer-motion"
import { Leaf, Upload, TrendingUp, Droplets, BookOpen, Smartphone, Globe, Zap, Sparkles } from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      icon: Leaf,
      title: "Multilingual Voice & Text Queries",
      description:
        "Ask questions in Hindi, Marathi, Tamil, Telugu, Kannada, and English. Our AI understands your language.",
      color: "from-green-400 to-green-600",
      bgGradient: "from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10",
    },
    {
      icon: Upload,
      title: "Crop Disease Diagnosis from Images",
      description:
        "Upload photos of diseased plants and get instant AI-powered diagnosis with treatment recommendations.",
      color: "from-blue-400 to-blue-600",
      bgGradient: "from-blue-50 to-cyan-50 dark:from-blue-900/10 dark:to-cyan-900/10",
    },
    {
      icon: Droplets,
      title: "Fertilizer & Irrigation Recommendations",
      description: "Get personalized advice on water management, fertilizer types, and application schedules.",
      color: "from-cyan-400 to-cyan-600",
      bgGradient: "from-cyan-50 to-teal-50 dark:from-cyan-900/10 dark:to-teal-900/10",
    },
    {
      icon: TrendingUp,
      title: "Market Price & Weather Updates",
      description: "Real-time market prices, weather forecasts, and crop advisory based on local conditions.",
      color: "from-amber-400 to-amber-600",
      bgGradient: "from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10",
    },
    {
      icon: BookOpen,
      title: "Smart Agricultural Tips & Advisory",
      description: "Access to comprehensive farming guides, best practices, and seasonal recommendations.",
      color: "from-purple-400 to-purple-600",
      bgGradient: "from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10",
    },
    {
      icon: Smartphone,
      title: "Available 24×7 on Web and Mobile",
      description: "Access KrishiMitra AI anytime, anywhere. Responsive design works on all devices.",
      color: "from-pink-400 to-pink-600",
      bgGradient: "from-pink-50 to-rose-50 dark:from-pink-900/10 dark:to-rose-900/10",
    },
  ]

  const languages = [
    { code: "hi", name: "Hindi", nativeName: "हिंदी", flag: "🇮🇳", gradient: "from-orange-400 to-green-400" },
    { code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳", gradient: "from-yellow-400 to-orange-400" },
    { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳", gradient: "from-red-400 to-yellow-400" },
    { code: "te", name: "Telugu", nativeName: "తెలుగు", flag: "🇮🇳", gradient: "from-blue-400 to-purple-400" },
    { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", flag: "🇮🇳", gradient: "from-red-400 to-orange-400" },
    { code: "ml", name: "Malayalam", nativeName: "മലയാളം", flag: "🇮🇳", gradient: "from-green-400 to-teal-400" },
    { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", flag: "🇮🇳", gradient: "from-orange-400 to-red-400" },
    { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", gradient: "from-blue-400 to-red-400" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with Sparkle Effect */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-full mb-6"
          >
            <Sparkles className="w-5 h-5 text-green-600 dark:text-green-400" />
            <span className="text-sm font-semibold text-green-700 dark:text-green-300">Powered by AI</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 px-4">
            <span className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Platform Features
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto px-4 leading-relaxed">
            Comprehensive tools and multilingual capabilities designed to empower modern Indian farmers with cutting-edge technology
          </p>
        </motion.div>

        {/* Features Grid with Enhanced Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-24"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.02 }}
                className="group relative"
              >
                {/* Glow Effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-3xl opacity-0 group-hover:opacity-20 blur transition-all duration-500`} />

                {/* Card */}
                <div className={`relative bg-gradient-to-br ${feature.bgGradient} backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200/50 dark:border-gray-700/50 h-full`}>
                  {/* Icon with Animated Background */}
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-green-600 group-hover:to-blue-600 transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover Arrow */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="absolute bottom-6 right-6 text-green-600 dark:text-green-400"
                  >
                    →
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Languages Section with Enhanced Design */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full mb-6">
              <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">Multilingual Support</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Supported Languages
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Breaking language barriers to serve farmers across India in their native tongue
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            {languages.map((lang, index) => (
              <motion.div
                key={lang.code}
                variants={itemVariants}
                whileHover={{ scale: 1.08, y: -8 }}
                className="group relative"
              >
                {/* Gradient Glow */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${lang.gradient} rounded-2xl opacity-0 group-hover:opacity-30 blur transition-all duration-500`} />

                {/* Card */}
                <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 dark:border-gray-800 text-center">
                  <motion.div
                    className="text-5xl mb-3"
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {lang.flag}
                  </motion.div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">{lang.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{lang.nativeName}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Language Features with Modern Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-200 dark:border-gray-800"
          >
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-gray-900 dark:text-white">Language Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Voice Recognition",
                  desc: "Speak in your native language and get instant responses",
                  color: "from-green-400 to-emerald-400",
                },
                {
                  title: "Text Translation",
                  desc: "Automatic translation of agricultural content and advice",
                  color: "from-blue-400 to-cyan-400",
                },
                {
                  title: "Regional Context",
                  desc: "Recommendations tailored to your region and local farming practices",
                  color: "from-purple-400 to-pink-400",
                },
                {
                  title: "Cultural Sensitivity",
                  desc: "Advice respects local farming traditions and practices",
                  color: "from-amber-400 to-orange-400",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 8 }}
                  className="flex gap-4 p-4 rounded-2xl hover:bg-white/50 dark:hover:bg-gray-800/50 transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-1 text-lg">{feature.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Why Choose Section with Premium Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-gradient-to-br from-green-600 to-blue-600 rounded-3xl p-8 sm:p-12 shadow-2xl"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Why Choose KrishiMitra AI?</h2>
            <p className="text-green-100 mb-8 text-lg">Empowering farmers with intelligent, accessible, and sustainable solutions</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: Zap,
                  title: "Instant Responses",
                  desc: "Get answers to your farming questions in seconds, not hours",
                },
                {
                  icon: Globe,
                  title: "Local Language Support",
                  desc: "Communicate in your native language for better understanding",
                },
                {
                  icon: Leaf,
                  title: "Sustainable Farming",
                  desc: "Eco-friendly recommendations for long-term soil health",
                },
                {
                  icon: TrendingUp,
                  title: "Increased Yield",
                  desc: "Data-driven insights to maximize your crop productivity",
                },
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="flex gap-4 p-6 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all border border-white/20"
                  >
                    <Icon className="w-8 h-8 text-white flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-white mb-2 text-lg">{item.title}</h3>
                      <p className="text-green-100">{item.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
