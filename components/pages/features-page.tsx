"use client"

import { motion } from "framer-motion"
import { Leaf, Upload, TrendingUp, Droplets, BookOpen, Smartphone, Globe, Zap } from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      icon: Leaf,
      title: "Multilingual Voice & Text Queries",
      description:
        "Ask questions in Hindi, Marathi, Tamil, Telugu, Kannada, and English. Our AI understands your language.",
      color: "from-green-400 to-green-600",
    },
    {
      icon: Upload,
      title: "Crop Disease Diagnosis from Images",
      description:
        "Upload photos of diseased plants and get instant AI-powered diagnosis with treatment recommendations.",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: Droplets,
      title: "Fertilizer & Irrigation Recommendations",
      description: "Get personalized advice on water management, fertilizer types, and application schedules.",
      color: "from-cyan-400 to-cyan-600",
    },
    {
      icon: TrendingUp,
      title: "Market Price & Weather Updates",
      description: "Real-time market prices, weather forecasts, and crop advisory based on local conditions.",
      color: "from-amber-400 to-amber-600",
    },
    {
      icon: BookOpen,
      title: "Smart Agricultural Tips & Advisory",
      description: "Access to comprehensive farming guides, best practices, and seasonal recommendations.",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: Smartphone,
      title: "Available 24×7 on Web and Mobile",
      description: "Access KrishiMitra AI anytime, anywhere. Responsive design works on all devices.",
      color: "from-pink-400 to-pink-600",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50 dark:from-gray-950 dark:to-gray-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 px-4">Platform Features</h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
            Comprehensive tools and capabilities designed specifically for modern Indian farmers
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-200 dark:border-gray-800 overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                />
                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-900 rounded-2xl p-8 sm:p-12 shadow-lg border border-gray-200 dark:border-gray-800"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-gray-900 dark:text-white">Why Choose KrishiMitra AI?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <Icon className="w-8 h-8 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
