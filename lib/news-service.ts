export interface NewsArticle {
    source: {
        id: string | null;
        name: string;
    };
    author: string | null;
    title: string;
    description: string;
    url: string;
    urlToImage: string | null;
    publishedAt: string;
    content: string | null;
}

export type SupportedLanguage =
    | 'en' // English
    | 'hi' // Hindi
    | 'gu' // Gujarati
    | 'mr' // Marathi
    | 'pa' // Punjabi
    | 'ta' // Tamil
    | 'te' // Telugu
    | 'kn' // Kannada
    | 'bn' // Bengali
    | 'or' // Odia

export const LANGUAGES: { code: SupportedLanguage; name: string; localName: string }[] = [
    { code: 'en', name: 'English', localName: 'English' },
    { code: 'gu', name: 'Gujarati', localName: 'ગુજરાતી' },
    { code: 'hi', name: 'Hindi', localName: 'हिन्दी' },
    { code: 'mr', name: 'Marathi', localName: 'मराठी' },
    { code: 'pa', name: 'Punjabi', localName: 'ਪੰਜਾਬੀ' },
    { code: 'ta', name: 'Tamil', localName: 'தமிழ்' },
    { code: 'te', name: 'Telugu', localName: 'తెలుగు' },
    { code: 'kn', name: 'Kannada', localName: 'ಕನ್ನಡ' },
    { code: 'bn', name: 'Bengali', localName: 'বাংলা' },
    { code: 'or', name: 'Odia', localName: 'ଓଡ଼ିଆ' },
]

// --- UI TRANSLATIONS ---
export const UI_TRANSLATIONS: Record<SupportedLanguage, { readMore: string; readFull: string; share: string; close: string; loading: string; noNews: string }> = {
    en: { readMore: "Read More", readFull: "Read Full Article", share: "Share", close: "Close", loading: "Loading...", noNews: "No news found" },
    hi: { readMore: "और पढ़ें", readFull: "पूरा लेख पढ़ें", share: "साझा करें", close: "बंद करें", loading: "लोड हो रहा है...", noNews: "कोई समाचार नहीं मिला" },
    gu: { readMore: "વધુ વાંચો", readFull: "સંપૂર્ણ લેખ વાંચો", share: "શેર કરો", close: "બંધ કરો", loading: "લોડ થઈ રહ્યું છે...", noNews: "કોઈ સમાચાર મળ્યા નથી" },
    mr: { readMore: "अधिक वाचा", readFull: "पूर्ण लेख वाचा", share: "शेअर करा", close: "बंद करा", loading: "लोड होत आहे...", noNews: "कोणतीही बातमी सापडली नाही" },
    pa: { readMore: "ਹੋਰ ਪੜ੍ਹੋ", readFull: "ਪੂਰਾ ਲੇਖ ਪੜ੍ਹੋ", share: "ਸਾਂਝਾ ਕਰੋ", close: "ਬੰਦ ਕਰੋ", loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...", noNews: "ਕੋਈ ਖ਼ਬਰ ਨਹੀਂ ਮਿਲੀ" },
    ta: { readMore: "மேலும் படிக்க", readFull: "முழு கட்டுரையை படிக்கவும்", share: "பகிர்", close: "மூடு", loading: "ஏற்றப்படுகிறது...", noNews: "செய்திகள் எதுவும் இல்லை" },
    te: { readMore: "మరింత చదవండి", readFull: "పూర్తి కథనాన్ని చదవండి", share: "భాగస్వామ్యం చేయండి", close: "మూసివేయి", loading: "లోడ్ అవుతోంది...", noNews: "వార్తలు కనుగొనబడలేదు" },
    kn: { readMore: "ಮತ್ತಷ್ಟು ಓದಿ", readFull: "ಪೂರ್ಣ ಲೇಖನ ಓದಿ", share: "ಹಂಚಿಕೊಳ್ಳಿ", close: "ಮುಚ್ಚಿ", loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...", noNews: "ಯಾವುದೇ ಸುದ್ದಿ ಕಂಡುಬಂದಿಲ್ಲ" },
    bn: { readMore: "আরও পড়ুন", readFull: "সম্পূর্ণ নিবন্ধ পড়ুন", share: "শেয়ার করুন", close: "বন্ধ করুন", loading: "লোড হচ্ছে...", noNews: "কোন খবর পাওয়া যায়নি" },
    or: { readMore: "ଅଧିକ ପଢନ୍ତୁ", readFull: "ସମ୍ପୂର୍ଣ୍ଣ ଲେଖା ପଢନ୍ତୁ", share: "ସେୟାର କରନ୍ତୁ", close: "ବନ୍ଦ କରନ୍ତୁ", loading: "ଲୋଡ୍ ହେଉଛି ...", noNews: "କୌଣସି ଖବର ମିଳିଲା ନାହିଁ" },
};

// --- MANUAL NEWS DATA ---
// Insert your news articles here. 
// You can copy-paste this block to add more articles.
const MANUAL_NEWS_DATA: NewsArticle[] = [
    {
        source: { id: "manual", name: "Agri Ministry" },
        author: "Govt of India",
        title: "Record Wheat Production Expected in 2026 Rabi Season",
        description: "The Ministry of Agriculture predicts a bumper harvest for wheat this year, driven by favorable weather conditions and increased sowing area across Punjab and Haryana.",
        url: "https://agricoop.nic.in",
        urlToImage: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
        publishedAt: new Date().toISOString(),
        content: "Farmers across North India are expecting a record yield due to optimal temperatures and timely rains during the growing season. The government has also announced improved MSP procurement centers to facilitate smooth selling for farmers."
    },
    {
        source: { id: "manual", name: "Kisan News" },
        author: "Editorial Team",
        title: "New Subsidy Announced for Solar Water Pumps",
        description: "Under the PM-KUSUM scheme, the subsidy component has been increased to encourage green energy adoption in irrigation.",
        url: "https://pmkusum.mnre.gov.in",
        urlToImage: "https://images.unsplash.com/photo-1622383563227-044011358d16?auto=format&fit=crop&q=80&w=800",
        publishedAt: new Date(Date.now() - 86400000).toISOString(),
        content: "The adoption of solar pumps is set to rise with the new subsidy announcement. Farmers can now avail up to 60% subsidy on solar pump installations, reducing their dependency on diesel and grid electricity."
    },
    {
        source: { id: "manual", name: "Weather Bureau" },
        author: "IMD",
        title: "Monsoon Forecast: Normal Rainfall Predicted for Kharif 2026",
        description: "The Indian Meteorological Department has released its long-range forecast, predicting a normal monsoon which is good news for Kharif crops.",
        url: "https://mausam.imd.gov.in",
        urlToImage: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=800",
        publishedAt: new Date(Date.now() - 172800000).toISOString(),
        content: "IMD Director General stated that El Nino conditions have neutralized, paving the way for a robust monsoon season. This is expected to boost paddy and pulses production significantly."
    },
    {
        source: { id: "manual", name: "AgriTech Daily" },
        author: "Tech Desk",
        title: "Drone Technology Revolutionizing Pesticide Spraying",
        description: "More Indian startups are entering the agri-drone space, making precision farming accessible to smallholder farmers.",
        url: "https://example.com/drone-tech",
        urlToImage: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800",
        publishedAt: new Date(Date.now() - 250000000).toISOString(),
        content: "Drones are saving time and health of farmers by automating pesticide spraying. This technology ensures even distribution of chemicals and reduces the risk of exposure for farm laborers."
    },
    {
        source: { id: "manual", name: "Organic India" },
        author: "S. Gupta",
        title: "Demand for Organic Vegetables Surges in Urban Metros",
        description: "Health-conscious consumers in cities like Mumbai and Bangalore are driving a massive demand for organic produce.",
        url: "https://example.com/organic",
        urlToImage: "https://images.unsplash.com/photo-1615485925763-867862f4e040?auto=format&fit=crop&q=80&w=800",
        publishedAt: new Date(Date.now() - 350000000).toISOString(),
        content: "Farmers switching to organic farming are seeing better returns as market prices for chemical-free vegetables have risen by 40% in the last quarter."
    }
];

// Simplified fetch function that returns manual data
export async function fetchAgricultureNews(language: SupportedLanguage): Promise<NewsArticle[]> {
    // Simulate network delay for realistic UI feeling
    await new Promise(resolve => setTimeout(resolve, 500));

    // In a manual setup, we might simply return the same list for all languages,
    // OR we could potentially have different lists for different languages if you manually add them.
    // For now, returning the English list for everyone.
    return MANUAL_NEWS_DATA;
}

