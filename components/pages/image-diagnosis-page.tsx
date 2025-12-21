"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Upload, CheckCircle, AlertCircle, Loader } from "lucide-react"
import { toast } from "sonner"
import { apiClient } from "@/lib/api"

interface DiagnosisResult {
  disease: string
  confidence: number
  cause: string
  treatment: string[]
  prevention: string[]
}

export default function ImageDiagnosisPage() {
  const [image, setImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<DiagnosisResult | null>(null)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = async (event) => {
        setImage(event.target?.result as string)
        setIsAnalyzing(true)
        setResult(null)

        try {
          // Call real API
          toast.loading('Analyzing image...', { id: 'image-analysis' })
          const response = await apiClient.imageDiagnosis(file)

          setResult({
            disease: response.disease,
            confidence: response.confidence,
            cause: response.cause,
            treatment: response.treatment,
            prevention: [] // API doesn't return prevention, using empty array
          })
          toast.success('Analysis complete!', { id: 'image-analysis' })
        } catch (error) {
          console.error('Image diagnosis error:', error)
          toast.error('Failed to analyze image. Please try again.', { id: 'image-analysis' })
          setResult({
            disease: "Analysis Failed",
            confidence: 0,
            cause: "Unable to analyze image. Please try again.",
            treatment: ["Please upload a clear image of the plant"],
            prevention: []
          })
        } finally {
          setIsAnalyzing(false)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50 dark:from-gray-950 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 px-4">Crop Disease Diagnosis</h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 px-4">
            Upload a photo of your plant and get instant AI-powered diagnosis
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200 dark:border-gray-800"
          >
            <h2 className="text-xl sm:text-2xl font-bold mb-6 text-gray-900 dark:text-white">Upload Plant Image</h2>

            <label className="block">
              <div className="border-2 border-dashed border-green-300 dark:border-green-700 rounded-xl p-8 text-center cursor-pointer hover:border-green-500 transition-colors">
                {image ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt="Uploaded"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400">Click to change image</p>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="w-12 h-12 mx-auto text-green-600 dark:text-green-400" />
                    <div>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">Click to upload</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
                )}
              </div>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>

            {image && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => {
                  setImage(null)
                  setResult(null)
                }}
                className="w-full mt-4 px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
              >
                Clear Image
              </motion.button>
            )}
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200 dark:border-gray-800"
          >
            <h2 className="text-xl sm:text-2xl font-bold mb-6 text-gray-900 dark:text-white">Analysis Result</h2>

            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                >
                  <Loader className="w-12 h-12 text-green-600 dark:text-green-400" />
                </motion.div>
                <p className="text-gray-600 dark:text-gray-400">Analyzing your plant image...</p>
              </div>
            ) : result ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {/* Disease Info */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-lg p-4 border border-red-200 dark:border-red-800">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">{result.disease}</h3>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 bg-gray-300 dark:bg-gray-700 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: `${result.confidence}%` }} />
                        </div>
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          {result.confidence}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cause */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Cause</h4>
                  <p className="text-gray-600 dark:text-gray-400">{result.cause}</p>
                </div>

                {/* Treatment */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Treatment</h4>
                  <ul className="space-y-2">
                    {result.treatment.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                      >
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Prevention */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Prevention</h4>
                  <ul className="space-y-2">
                    {result.prevention.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                      >
                        <div className="w-5 h-5 rounded-full bg-green-600 dark:bg-green-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white dark:text-gray-900 text-xs font-bold">✓</span>
                        </div>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Upload className="w-12 h-12 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-400">Upload an image to see diagnosis results</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
