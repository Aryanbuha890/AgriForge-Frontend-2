// Basic translations for Market Yard
// English only for now, can add more languages later

export const translations = {
    pageTitle: 'Market Yard Price Finder',
    pageSubtitle: 'Find Real-Time Agricultural Commodity Prices',
    selectState: 'Select State',
    selectDistrict: 'Select District',
    selectMarket: 'Select Market Yard',
    selectCrop: 'Select Crop/Commodity',
    searchPlaceholder: 'Search...',
    loading: 'Loading...',
    priceResults: 'Price Information',
    minimumPrice: 'Minimum Price',
    maximumPrice: 'Maximum Price',
    averagePrice: 'Modal Price',
    perQuintal: 'per Quintal',
    priceDate: 'Price Date',
    variety: 'Variety',
    noPriceAvailable: 'Price data not available for this selection',
    nearbyMarkets: 'Nearby Markets',
    tryAgain: 'Try Another Search',
    step: 'Step',
    of: 'of',
    dataSource: 'Data Source: Government of India Open Data Portal (data.gov.in)',
}

export function t(key: keyof typeof translations): string {
    return translations[key] || key
}
