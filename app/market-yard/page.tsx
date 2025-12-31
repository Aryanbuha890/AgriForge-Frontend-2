"use client"

import { useState, useEffect } from "react"
import { Search, TrendingUp, MapPin, Leaf, ChevronRight, Loader2, AlertCircle, ArrowLeft } from "lucide-react"
import { t } from "@/lib/translations"
import { getAllStates, getDistrictsForState, getMarketsForDistrict } from "@/lib/indian-markets-data"
import { getCropsForMarket, getPriceForCrop, findNearbyMarkets, type MarketPrice } from "@/lib/market-api"

export default function MarketYardPage() {
    const [currentStep, setCurrentStep] = useState(1)
    const [selectedState, setSelectedState] = useState('')
    const [selectedDistrict, setSelectedDistrict] = useState('')
    const [selectedMarket, setSelectedMarket] = useState('')
    const [selectedCrop, setSelectedCrop] = useState('')

    const [searchTerm, setSearchTerm] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [priceData, setPriceData] = useState<MarketPrice | null>(null)
    const [nearbyPrices, setNearbyPrices] = useState<MarketPrice[]>([])
    const [error, setError] = useState('')

    const [availableCrops, setAvailableCrops] = useState<string[]>([])

    useEffect(() => {
        if (selectedState && selectedDistrict && selectedMarket) {
            loadCrops()
        }
    }, [selectedMarket, selectedState, selectedDistrict])

    const loadCrops = async () => {
        setIsLoading(true)
        try {
            const crops = await getCropsForMarket(selectedState, selectedDistrict, selectedMarket)
            setAvailableCrops(crops)
        } catch (err) {
            console.error('Error loading crops:', err)
            setAvailableCrops([])
        } finally {
            setIsLoading(false)
        }
    }

    const handleStateSelect = (state: string) => {
        setSelectedState(state)
        setSelectedDistrict('')
        setSelectedMarket('')
        setSelectedCrop('')
        setPriceData(null)
        setError('')
        setCurrentStep(2)
        setSearchTerm('')
    }

    const handleDistrictSelect = (district: string) => {
        setSelectedDistrict(district)
        setSelectedMarket('')
        setSelectedCrop('')
        setPriceData(null)
        setError('')
        setCurrentStep(3)
        setSearchTerm('')
    }

    const handleMarketSelect = (market: string) => {
        setSelectedMarket(market)
        setSelectedCrop('')
        setPriceData(null)
        setError('')
        setCurrentStep(4)
        setSearchTerm('')
    }

    const handleCropSelect = async (crop: string) => {
        setSelectedCrop(crop)
        setIsLoading(true)
        setError('')
        setPriceData(null)
        setNearbyPrices([])

        try {
            const price = await getPriceForCrop(selectedState, selectedDistrict, selectedMarket, crop)

            if (price) {
                setPriceData(price)
            } else {
                setError(t('noPriceAvailable'))
                const nearby = await findNearbyMarkets(selectedState, selectedDistrict, crop)
                setNearbyPrices(nearby)
            }
        } catch (err) {
            console.error('Error fetching price:', err)
            setError('Error fetching price data')
        } finally {
            setIsLoading(false)
        }
    }

    const getCurrentOptions = () => {
        switch (currentStep) {
            case 1:
                return getAllStates()
            case 2:
                return getDistrictsForState(selectedState)
            case 3:
                return getMarketsForDistrict(selectedState, selectedDistrict)
            case 4:
                return availableCrops
            default:
                return []
        }
    }

    const getFilteredOptions = () => {
        const options = getCurrentOptions()
        if (!searchTerm) return options
        return options.filter(opt =>
            opt.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }

    const getStepLabel = () => {
        switch (currentStep) {
            case 1: return t('selectState')
            case 2: return t('selectDistrict')
            case 3: return t('selectMarket')
            case 4: return t('selectCrop')
            default: return ''
        }
    }

    const handleOptionClick = (option: string) => {
        switch (currentStep) {
            case 1: handleStateSelect(option); break
            case 2: handleDistrictSelect(option); break
            case 3: handleMarketSelect(option); break
            case 4: handleCropSelect(option); break
        }
    }

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1)
            setSearchTerm('')
            setPriceData(null)
            setError('')
        }
    }

    const resetAll = () => {
        setCurrentStep(1)
        setSelectedState('')
        setSelectedDistrict('')
        setSelectedMarket('')
        setSelectedCrop('')
        setPriceData(null)
        setNearbyPrices([])
        setError('')
        setSearchTerm('')
    }

    const filteredOptions = getFilteredOptions()

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        {t('pageTitle')}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300">
                        {t('pageSubtitle')}
                    </p>
                </div>

                {/* Progress Indicator */}
                <div className="mb-8">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            {t('step')} {currentStep} {t('of')} 4
                        </span>
                    </div>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4].map((step) => (
                            <div
                                key={step}
                                className={`h-2 flex-1 rounded-full transition-all ${step <= currentStep
                                        ? 'bg-green-600'
                                        : 'bg-gray-300 dark:bg-gray-700'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Breadcrumb */}
                {currentStep > 1 && (
                    <div className="mb-4 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        {selectedState && <span>{selectedState}</span>}
                        {selectedDistrict && <><ChevronRight className="w-4 h-4" /><span>{selectedDistrict}</span></>}
                        {selectedMarket && <><ChevronRight className="w-4 h-4" /><span>{selectedMarket}</span></>}
                    </div>
                )}

                {/* Main Card */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                    {/* Back Button */}
                    {currentStep > 1 && !priceData && (
                        <button
                            onClick={handleBack}
                            className="mb-4 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>
                    )}

                    {/* Step Header */}
                    {!priceData && !error && (
                        <>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                {getStepLabel()}
                            </h2>

                            {/* Search Bar */}
                            <div className="relative mb-4">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={t('searchPlaceholder')}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                            </div>

                            {/* Options List */}
                            <div className="max-h-96 overflow-y-auto space-y-2">
                                {isLoading ? (
                                    <div className="flex flex-col items-center justify-center py-12">
                                        <Loader2 className="w-8 h-8 text-green-600 animate-spin mb-2" />
                                        <p className="text-gray-600 dark:text-gray-400">{t('loading')}</p>
                                    </div>
                                ) : filteredOptions.length > 0 ? (
                                    filteredOptions.map((option, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleOptionClick(option)}
                                            className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all flex items-center justify-between group"
                                        >
                                            <span className="text-gray-900 dark:text-white font-medium">
                                                {option}
                                            </span>
                                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
                                        </button>
                                    ))
                                ) : (
                                    <div className="text-center py-12">
                                        <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                                        <p className="text-gray-600 dark:text-gray-400">No options found</p>
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {/* Price Results */}
                    {priceData && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {t('priceResults')}
                                </h2>
                                <button
                                    onClick={resetAll}
                                    className="text-sm text-green-600 hover:text-green-700 font-medium"
                                >
                                    {t('tryAgain')}
                                </button>
                            </div>

                            {/* Price Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500">
                                    <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">{t('minimumPrice')}</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{priceData.minPrice}</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">{t('perQuintal')}</p>
                                </div>

                                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-l-4 border-green-500">
                                    <p className="text-sm text-green-600 dark:text-green-400 mb-1">{t('averagePrice')}</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{priceData.modalPrice}</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">{t('perQuintal')}</p>
                                </div>

                                <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg border-l-4 border-amber-500">
                                    <p className="text-sm text-amber-600 dark:text-amber-400 mb-1">{t('maximumPrice')}</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{priceData.maxPrice}</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">{t('perQuintal')}</p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg space-y-2">
                                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                                    <Leaf className="w-4 h-4" />
                                    <span className="font-medium">Commodity:</span>
                                    <span>{priceData.commodity} ({priceData.variety})</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                                    <MapPin className="w-4 h-4" />
                                    <span className="font-medium">Market:</span>
                                    <span>{priceData.market}, {priceData.district}, {priceData.state}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                                    <TrendingUp className="w-4 h-4" />
                                    <span className="font-medium">{t('priceDate')}:</span>
                                    <span>{priceData.priceDate}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Error State */}
                    {error && (
                        <div className="space-y-4">
                            <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg border-l-4 border-amber-500">
                                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 mb-2">
                                    <AlertCircle className="w-5 h-5" />
                                    <p className="font-medium">{error}</p>
                                </div>
                            </div>

                            {nearbyPrices.length > 0 && (
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-3">{t('nearbyMarkets')}</h3>
                                    <div className="space-y-2">
                                        {nearbyPrices.map((price, index) => (
                                            <div key={index} className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg flex justify-between items-center">
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">{price.market}</p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">{price.district}</p>
                                                </div>
                                                <p className="text-lg font-bold text-green-600">₹{price.modalPrice}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <button
                                onClick={resetAll}
                                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                            >
                                {t('tryAgain')}
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-6">
                    {t('dataSource')}
                </p>
            </div>
        </div>
    )
}
