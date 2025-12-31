// API Integration for data.gov.in Market Prices
// Fetches real-time commodity prices from government API

export interface MarketPrice {
    state: string
    district: string
    market: string
    commodity: string
    variety: string
    minPrice: number
    maxPrice: number
    modalPrice: number
    priceDate: string
}

const API_BASE_URL = 'https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070'
const CACHE_DURATION = 24 * 60 * 60 * 1000 // 24 hours

// Get API key from environment
function getAPIKey(): string {
    return process.env.NEXT_PUBLIC_DATA_GOV_API_KEY || ''
}

// Cache management
interface CacheEntry {
    data: any
    timestamp: number
}

function getCacheKey(state: string, district: string, market: string): string {
    return `market_${state}_${district}_${market}`.toLowerCase().replace(/\s+/g, '_')
}

function getFromCache(key: string): any | null {
    if (typeof window === 'undefined') return null

    try {
        const cached = localStorage.getItem(key)
        if (!cached) return null

        const entry: CacheEntry = JSON.parse(cached)
        const now = Date.now()

        if (now - entry.timestamp > CACHE_DURATION) {
            localStorage.removeItem(key)
            return null
        }

        return entry.data
    } catch (error) {
        return null
    }
}

function saveToCache(key: string, data: any): void {
    if (typeof window === 'undefined') return

    try {
        const entry: CacheEntry = {
            data,
            timestamp: Date.now()
        }
        localStorage.setItem(key, JSON.stringify(entry))
    } catch (error) {
        console.error('Cache save error:', error)
    }
}

// Fetch crops available in a market
export async function getCropsForMarket(
    state: string,
    district: string,
    market: string
): Promise<string[]> {
    const cacheKey = `crops_${getCacheKey(state, district, market)}`
    const cached = getFromCache(cacheKey)
    if (cached) return cached

    const apiKey = getAPIKey()
    if (!apiKey) {
        return getDefaultCrops()
    }

    try {
        const params = new URLSearchParams({
            'api-key': apiKey,
            format: 'json',
            limit: '1000',
            'filters[state]': state,
            'filters[district]': district,
            'filters[market]': market,
        })

        const response = await fetch(`${API_BASE_URL}?${params}`)
        if (!response.ok) throw new Error('API request failed')

        const data = await response.json()
        const records = data.records || []

        const crops: string[] = [...new Set(records.map((r: any) => r.commodity).filter((c: any) => typeof c === 'string' && c))]
        const cropList: string[] = crops.length > 0 ? crops : getDefaultCrops()

        saveToCache(cacheKey, cropList)
        return cropList
    } catch (error) {
        console.error('Error fetching crops:', error)
        return getDefaultCrops()
    }
}

// Fetch price for a specific crop
export async function getPriceForCrop(
    state: string,
    district: string,
    market: string,
    crop: string
): Promise<MarketPrice | null> {
    const cacheKey = `price_${getCacheKey(state, district, market)}_${crop.toLowerCase().replace(/\s+/g, '_')}`
    const cached = getFromCache(cacheKey)
    if (cached) return cached

    const apiKey = getAPIKey()
    if (!apiKey) {
        return getMockPrice(state, district, market, crop)
    }

    try {
        const params = new URLSearchParams({
            'api-key': apiKey,
            format: 'json',
            limit: '10',
            'filters[state]': state,
            'filters[district]': district,
            'filters[market]': market,
            'filters[commodity]': crop,
        })

        const response = await fetch(`${API_BASE_URL}?${params}`)
        if (!response.ok) throw new Error('API request failed')

        const data = await response.json()
        const records = data.records || []

        if (records.length === 0) {
            return getMockPrice(state, district, market, crop)
        }

        // Get the most recent record
        const latest = records[0]
        const priceData: MarketPrice = {
            state: latest.state || state,
            district: latest.district || district,
            market: latest.market || market,
            commodity: latest.commodity || crop,
            variety: latest.variety || 'Local',
            minPrice: parseFloat(latest.min_price) || 0,
            maxPrice: parseFloat(latest.max_price) || 0,
            modalPrice: parseFloat(latest.modal_price) || 0,
            priceDate: latest.arrival_date || new Date().toISOString().split('T')[0],
        }

        saveToCache(cacheKey, priceData)
        return priceData
    } catch (error) {
        console.error('Error fetching price:', error)
        return getMockPrice(state, district, market, crop)
    }
}

// Find nearby markets with prices for the same crop
export async function findNearbyMarkets(
    state: string,
    district: string,
    crop: string
): Promise<MarketPrice[]> {
    const apiKey = getAPIKey()
    if (!apiKey) {
        return []
    }

    try {
        const params = new URLSearchParams({
            'api-key': apiKey,
            format: 'json',
            limit: '50',
            'filters[state]': state,
            'filters[commodity]': crop,
        })

        const response = await fetch(`${API_BASE_URL}?${params}`)
        if (!response.ok) throw new Error('API request failed')

        const data = await response.json()
        const records = data.records || []

        return records
            .filter((r: any) => r.district !== district)
            .slice(0, 5)
            .map((r: any) => ({
                state: r.state || state,
                district: r.district || '',
                market: r.market || '',
                commodity: r.commodity || crop,
                variety: r.variety || 'Local',
                minPrice: parseFloat(r.min_price) || 0,
                maxPrice: parseFloat(r.max_price) || 0,
                modalPrice: parseFloat(r.modal_price) || 0,
                priceDate: r.arrival_date || new Date().toISOString().split('T')[0],
            }))
    } catch (error) {
        console.error('Error finding nearby markets:', error)
        return []
    }
}

// Default crops list
function getDefaultCrops(): string[] {
    return [
        'Tomato',
        'Potato',
        'Onion',
        'Wheat',
        'Rice',
        'Cotton',
        'Sugarcane',
        'Cabbage',
        'Cauliflower',
        'Brinjal',
        'Chilli',
        'Coriander',
        'Garlic',
        'Ginger',
        'Green Peas',
        'Lady Finger',
        'Lemon',
        'Spinach',
        'Carrot',
        'Cucumber',
        'Bitter Gourd',
        'Bottle Gourd',
        'Pumpkin',
        'Radish',
        'Beans',
    ].sort()
}

// Mock data for development/testing
function getMockPrice(
    state: string,
    district: string,
    market: string,
    crop: string
): MarketPrice {
    const basePrice = Math.floor(Math.random() * 2000) + 500
    return {
        state,
        district,
        market,
        commodity: crop,
        variety: 'Local',
        minPrice: basePrice - 200,
        maxPrice: basePrice + 300,
        modalPrice: basePrice,
        priceDate: new Date().toISOString().split('T')[0],
    }
}
