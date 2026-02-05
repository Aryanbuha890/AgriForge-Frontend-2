"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import MarketHeader from "@/components/market/market-header"
import MarketStats from "@/components/market/market-stats"
import CommodityGrid from "@/components/market/commodity-grid"
import CropPriceDetails from "@/components/market/crop-price-details"
import { getCropsForMarket, getPriceForCrop, type MarketPrice } from "@/lib/market-api"
import { LANGUAGES, t } from "@/lib/translations"
import { Loader2 } from "lucide-react"

export default function MarketYardPage() {
    const router = useRouter()
    const [selectedLanguage, setSelectedLanguage] = useState('gu') // Default to Gujarati as per reference
    const [selectedState, setSelectedState] = useState('') // Default to Empty
    const [selectedDistrict, setSelectedDistrict] = useState('')
    const [selectedMarket, setSelectedMarket] = useState('')
    const [selectedCrop, setSelectedCrop] = useState('')
    const [searchTerm, setSearchTerm] = useState('')

    const [availableCrops, setAvailableCrops] = useState<string[]>([])
    const [marketPrices, setMarketPrices] = useState<MarketPrice[]>([])
    const [isLoadingCrops, setIsLoadingCrops] = useState(false)
    const [isLoadingPrices, setIsLoadingPrices] = useState(false)
    const [selectedCropPrice, setSelectedCropPrice] = useState<MarketPrice | null>(null)

    // Handle navigation from Navbar
    const handleNavigate = (page: string) => {
        if (page === 'market-yard') return
        router.push(`/?page=${page}`)
    }

    // Load crops when market is selected
    useEffect(() => {
        if (selectedState && selectedDistrict && selectedMarket) {
            loadCrops()
            setMarketPrices([])
            setSelectedCrop('')
            setSelectedCropPrice(null)
        } else {
            setAvailableCrops([])
        }
    }, [selectedState, selectedDistrict, selectedMarket])

    // Load prices for top crops when crops are loaded
    useEffect(() => {
        if (availableCrops.length > 0 && selectedState && selectedDistrict && selectedMarket) {
            loadInitialPrices()
        }
    }, [availableCrops, selectedState, selectedDistrict, selectedMarket])

    const loadCrops = async () => {
        setIsLoadingCrops(true)
        try {
            const crops = await getCropsForMarket(selectedState, selectedDistrict, selectedMarket)
            setAvailableCrops(crops)
        } catch (err) {
            console.error('Error loading crops:', err)
            setAvailableCrops([])
        } finally {
            setIsLoadingCrops(false)
        }
    }

    const loadInitialPrices = async () => {
        setIsLoadingPrices(true)
        // Fetch prices for first 7 crops to show "Today's Prices"
        const cropsToFetch = availableCrops.slice(0, 7)
        const prices: MarketPrice[] = []

        try {
            for (const crop of cropsToFetch) {
                const price = await getPriceForCrop(selectedState, selectedDistrict, selectedMarket, crop)
                if (price) prices.push(price)
            }
            setMarketPrices(prices)
        } catch (err) {
            console.error('Error loading prices:', err)
        } finally {
            setIsLoadingPrices(false)
        }
    }

    const handleCropSelect = async (crop: string) => {
        setSelectedCrop(crop)

        // Smooth scroll to top when crop is selected
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })

        // Find if we already have the price
        const existingPrice = marketPrices.find(p => p.commodity === crop)
        if (existingPrice) {
            setSelectedCropPrice(existingPrice)
        } else {
            // Reset price to null while loading new data
            setSelectedCropPrice(null)

            // Fetch if not available
            setIsLoadingPrices(true)
            try {
                const price = await getPriceForCrop(selectedState, selectedDistrict, selectedMarket, crop)
                if (price) {
                    setSelectedCropPrice(price)
                    // Don't add to the main list anymore, to keep "Top 5" static
                }
            } catch (err) {
                console.error('Error fetching single crop price:', err)
            } finally {
                setIsLoadingPrices(false)
            }
        }
    }

    const handleBackToGrid = () => {
        setSelectedCrop('')
        setSelectedCropPrice(null)
    }

    // Filter crops based on search term
    const filteredCrops = availableCrops.filter(crop =>
        crop.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="min-h-screen bg-[#FDFBF7] dark:bg-gray-900">
            <Navbar currentPage="market-yard" onNavigate={handleNavigate} />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Sticky Header - No Border/Shadow as requested */}
                <div className="sticky top-16 z-20 bg-[#FDFBF7] dark:bg-gray-900 pt-4 pb-2 -mt-4 transition-all duration-300">
                    <MarketHeader
                        selectedState={selectedState}
                        selectedDistrict={selectedDistrict}
                        selectedMarket={selectedMarket}
                        searchTerm={searchTerm}
                        selectedLanguage={selectedLanguage}
                        onStateChange={(state) => {
                            setSelectedState(state)
                            setSelectedDistrict('')
                            setSelectedMarket('')
                        }}
                        onDistrictChange={(district) => {
                            setSelectedDistrict(district)
                            setSelectedMarket('')
                        }}
                        onMarketChange={setSelectedMarket}
                        onSearchChange={setSearchTerm}
                        onLanguageChange={setSelectedLanguage}
                    />
                </div>

                {/* Main Content Area */}
                {selectedMarket ? (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {selectedCropPrice ? (
                            <CropPriceDetails
                                price={selectedCropPrice}
                                selectedLanguage={selectedLanguage}
                                onBack={handleBackToGrid}
                            />
                        ) : selectedCrop ? (
                            // Show "No Data" state for selected crop
                            <div className="flex flex-col items-center justify-center py-10 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 space-y-4 animate-in fade-in zoom-in-95 duration-300">
                                <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full">
                                    <h3 className="text-4xl">{/* We can try to get emoji if available, or just generic */}🌱</h3>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                                        {selectedCrop}
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                                        {/* Use translation key if available, else static fallback */}
                                        Price data not available for this crop in {selectedMarket}
                                    </p>
                                </div>
                                <button
                                    onClick={handleBackToGrid}
                                    className="text-sm text-green-600 hover:text-green-700 font-medium"
                                >
                                    {t('selectAnotherCrop', selectedLanguage)}
                                </button>
                            </div>
                        ) : (
                            /* Prices List */
                            <MarketStats
                                prices={marketPrices}
                                loading={isLoadingPrices && marketPrices.length === 0}
                                selectedLanguage={selectedLanguage}
                            />
                        )}

                        {/* Crop Grid - Always Visible */}
                        <CommodityGrid
                            crops={filteredCrops}
                            selectedCrop={selectedCrop}
                            onSelectCrop={handleCropSelect}
                            selectedLanguage={selectedLanguage}
                            loading={isLoadingCrops}
                        />
                    </div>
                ) : (
                    /* Empty State / Prompt */
                    <div className="w-full max-w-2xl mx-auto text-center py-20 px-6">
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-8 rounded-2xl border border-green-100 dark:border-green-900/30 shadow-sm relative overflow-hidden">
                            {/* Decorative elements */}
                            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-green-200 dark:bg-green-800 rounded-full opacity-20 blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-emerald-200 dark:bg-emerald-800 rounded-full opacity-20 blur-3xl"></div>

                            <div className="relative z-10">
                                <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-2xl shadow-sm mx-auto flex items-center justify-center mb-6 transform -rotate-3 transition-transform hover:rotate-0 duration-500">
                                    <span className="text-4xl">🌾</span>
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                                    {t('welcomeTitle', selectedLanguage)}
                                </h3>

                                <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto leading-relaxed">
                                    {t('welcomeDesc', selectedLanguage)}
                                </p>

                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg text-sm font-medium text-green-700 dark:text-green-400 border border-green-100 dark:border-green-900/30 shadow-sm">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                    {t('liveData', selectedLanguage)}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}
