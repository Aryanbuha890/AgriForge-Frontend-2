import { fetchNewsFromServer } from "@/app/actions/news-actions";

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

const API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;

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

// --- STRICT FILTERING CONFIG ---

// 1. Mandatory Include Keywords (at least one must be present in title/desc)
const AGRICULTURE_KEYWORDS = [
    'agriculture', 'farming', 'farmer', 'krishi', 'kisan', 'crop', 'harvest', 'irrigation',
    'fertilizer', 'pesticide', 'monsoon', 'rural', 'agritech', 'livestock', 'dairy',
    'horticulture', 'mandi', 'msp', 'yield', 'sowing', 'seed', 'soil', 'tractor',
    'organic', 'hydroponics', 'greenhouse', 'aquaculture', 'poultry', 'fishery', 'cotton',
    'sugarcane', 'wheat', 'rice', 'paddy', 'maize', 'pulse', 'oilseed', 'soybean', 'mustard',
    'onion', 'potato', 'tomato', 'vegetable', 'fruit', 'fpo', 'nabard', 'icar', 'apmc'
];

// 2. Strict Exclude Keywords (if any present, discard article)
const EXCLUDED_KEYWORDS = [
    'cricket', 'bollywood', 'movie', 'film', 'actor', 'actress', 'horoscope', 'zodiac',
    'astrology', 'feng shui', 'entertainment', 'celebrity', 'fashion', 'lifestyle',
    'gadget', 'review', 'mobile', 'smartphone', 'laptop', 'gaming', 'match', 'score',
    'ipl', 'world cup', 'election', 'politics', 'murder', 'crime', 'accident', 'stock market',
    'shares', 'nifty', 'sensex', 'bank', 'loan', 'credit card', 'insurance', 'mutual fund',
    'ipo', 'crypto', 'bitcoin', 'blockchain', 'startup', 'funding', 'investment', 'ancient', 'archaeology',
    'quiz', 'upsc', 'exam'
];

// Helper to strictly check relevance
function isRelevantArticle(article: NewsArticle): boolean {
    const text = `${article.title} ${article.description || ''}`.toLowerCase();

    // Safety check for very short content
    if (text.length < 20) return false;

    // Must NOT contain excluded keywords
    const hasExcludedKeyword = EXCLUDED_KEYWORDS.some(keyword => text.includes(keyword));
    if (hasExcludedKeyword) return false;

    // Must contain at least one agriculture keyword
    const hasAgriKeyword = AGRICULTURE_KEYWORDS.some(keyword => text.includes(keyword));
    if (!hasAgriKeyword) return false;

    return true;
}

// Helper to construct API query string
function getQueryString(): string {
    // Core keywords OR'd together
    const core = '(agriculture OR farming OR kisan OR krishi OR "rural india")';
    // Essential context
    const context = 'AND (india OR indian OR "in india")';
    // Exclusions
    const exclusions = 'NOT (cricket OR bollywood OR movie OR horoscope OR "stock market" OR ipo OR election OR politics OR ancient OR archaeology)';

    return `${core} ${context} ${exclusions}`;
}

export async function fetchAgricultureNews(language: SupportedLanguage): Promise<NewsArticle[]> {
    // Base cache keys
    const cacheKey = `news_${language}_in_agriculture_v10_full_translation`;
    const englishCacheKey = `news_en_in_agriculture_v10_full_translation`;

    // 1. Check direct cache first
    const cachedData = getFromCache(cacheKey);
    if (cachedData) {
        console.log(`[NewsService] Returning cached data for ${language}`);
        return cachedData;
    }

    if (!API_KEY) {
        console.warn("News API Key is missing. Returning mock data.");
        await new Promise(resolve => setTimeout(resolve, 800));
        return getMockNews(language);
    }

    try {
        let articles: any[] = [];
        let sourceIsEnglishCache = false;

        // 2. Optimization: If language is NOT English, check if we have fresh English news cached.
        // This ensures 100% consistency (same source articles) and saves an API call.
        if (language !== 'en') {
            const cachedEnglish = getFromCache(englishCacheKey);
            if (cachedEnglish) {
                console.log(`[NewsService] Using cached English news as source for ${language} translation`);
                // Use these articles as the base for translation
                // Deep copy to avoid mutating cache
                articles = JSON.parse(JSON.stringify(cachedEnglish));
                sourceIsEnglishCache = true;
            }
        }

        // 3. Keep existing fallback for public key, but prefer Server Action
        // If no cached English source, fetch from API (Server Action preferably)
        if (!sourceIsEnglishCache) {
            // Try Server Action first (Secure & Handles CORS)
            try {
                const serverData = await fetchNewsFromServer();
                if (serverData && serverData.length > 0) {
                    articles = serverData;
                    console.log(`[NewsService] Fetched ${articles.length} articles via Server Action`);
                } else if (API_KEY) {
                    // Fallback to client-side fetch ONLY if public key exists and server failed (rare)
                    let fetchUrl: string;
                    const queryString = getQueryString();

                    if (API_KEY.startsWith('api_live_')) {
                        const params = new URLSearchParams({
                            api_key: API_KEY,
                            q: queryString,
                            'country.code': 'in',
                            'language.code': 'en', // FORCE English
                            limit: '25'
                        });
                        fetchUrl = `https://api.apitube.io/v1/news/everything?${params.toString()}`;
                    } else {
                        const params = new URLSearchParams({
                            apiKey: API_KEY,
                            q: queryString,
                            language: 'en', // FORCE English
                            sortBy: 'publishedAt',
                            pageSize: '25'
                        });
                        fetchUrl = `https://newsapi.org/v2/everything?${params.toString()}`;
                    }

                    const response = await fetch(fetchUrl);
                    if (response.ok) {
                        const data = await response.json();
                        if (data.results) articles = data.results;
                        else if (data.data) articles = data.data;
                        else if (data.articles) articles = data.articles;
                    }
                }
            } catch (err) {
                console.error("Error fetching news:", err);
            }
        }

        // Normalize (Only needed if fetched from API, but safe to run again on normalized data if structure matches)
        // If source was cache, articles are already NewsArticle[], so map handles it if we are careful.
        // Actually, if sourceIsEnglishCache, articles ARE NewsArticle[].
        // If from API, they are raw.

        let normalizedArticles: NewsArticle[];

        if (sourceIsEnglishCache) {
            normalizedArticles = articles as NewsArticle[];
        } else {
            normalizedArticles = articles.map((item: any) => ({
                source: {
                    id: item.source?.id || null,
                    name: item.source?.name || item.source_domain || 'Unknown Source'
                },
                author: item.author || null,
                title: item.title,
                description: item.description || item.summary || '',
                url: item.url || item.link,
                urlToImage: item.urlToImage || item.image_url || item.image || null,
                publishedAt: item.publishedAt || item.published_at || new Date().toISOString(),
                content: item.content || item.body || null
            }));
        }

        // STRICT FILTERING
        const validArticles = normalizedArticles.filter((a: NewsArticle) => {
            // Basic validity check
            if (!a.title || !a.url || a.title === '[Removed]') return false;

            // Strict Keyword Filtering (ONLY for English)
            // But since we are now fetching ONLY English (or fallback), we apply strict filtering always.
            return isRelevantArticle(a);
        });

        console.log(`[NewsService] Filtered ${articles.length} articles down to ${validArticles.length} relevant items.`);

        // --- OPTIMIZATION: SAVE ENGLISH SOURCE ---
        // If we fetched fresh English data from API (because we didn't have it in cache),
        // save it to the English cache now. This ensures that if the user switches to English 
        // or another language later, we have the source ready.
        if (!sourceIsEnglishCache && language !== 'en') {
            saveToCache(englishCacheKey, validArticles);
            console.log(`[NewsService] Background: Saved fresh fetched English news to English cache.`);
        }

        // --- TRANSLATION LOGIC ---
        // If requested language is NOT English, we must translate the valid English articles.
        if (language !== 'en') {
            try {
                // 1. Prepare texts for bulk translation
                // We truncate content to avoid huge payloads, as NewsAPI content is usually a preview anyway.
                const titles = validArticles.map(a => a.title);
                const descriptions = validArticles.map(a => a.description || '');
                const contents = validArticles.map(a => a.content || '');

                // 2. Call our internal API route
                // We use Promise.all to fetch all in parallel
                const [translatedTitlesRes, translatedDescriptionsRes, translatedContentsRes] = await Promise.all([
                    fetch('/api/translate', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ text: titles, to: language })
                    }),
                    fetch('/api/translate', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ text: descriptions, to: language })
                    }),
                    fetch('/api/translate', { // New: Translate Content
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ text: contents, to: language })
                    })
                ]);

                if (translatedTitlesRes.ok && translatedDescriptionsRes.ok && translatedContentsRes.ok) {
                    const translatedTitles = await translatedTitlesRes.json();
                    const translatedDescriptions = await translatedDescriptionsRes.json();
                    const translatedContents = await translatedContentsRes.json();

                    // 3. Map back to articles
                    const titleTexts = translatedTitles.translatedText;
                    const descTexts = translatedDescriptions.translatedText;
                    const contentTexts = translatedContents.translatedText;

                    if (Array.isArray(titleTexts) && Array.isArray(descTexts)) {
                        validArticles.forEach((article, index) => {
                            if (titleTexts[index]) article.title = titleTexts[index];
                            if (descTexts[index]) article.description = descTexts[index];
                            if (contentTexts && contentTexts[index]) article.content = contentTexts[index];
                        });
                        console.log(`[NewsService] Successfully translated ${validArticles.length} articles to ${language}`);
                    }
                } else {
                    console.warn('[NewsService] Translation API returned error, showing English fallback.');
                }
            } catch (err) {
                console.error('[NewsService] Translation failed:', err);
                // Fallback: Return English articles as is (better than nothing)
            }
        }

        saveToCache(cacheKey, validArticles);
        return validArticles;

    } catch (error) {
        console.error("[NewsService] Error:", error);
        // Fallback to mock data on API error to keep UI working
        console.warn("Falling back to mock data due to API error");
        return getMockNews(language);
    }
}


// --- Cache Utils ---
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

function getFromCache(key: string): NewsArticle[] | null {
    if (typeof window === 'undefined') return null;
    const item = localStorage.getItem(key);
    if (!item) return null;

    try {
        const { data, timestamp } = JSON.parse(item);
        if (Date.now() - timestamp > CACHE_DURATION) {
            localStorage.removeItem(key);
            return null;
        }
        return data;
    } catch {
        return null;
    }
}

function saveToCache(key: string, data: NewsArticle[]) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(key, JSON.stringify({
        data,
        timestamp: Date.now()
    }));
}

// --- Mock Data ---
function getMockNews(lang: string): NewsArticle[] {
    return [
        {
            source: { id: "mock", name: "Agri Ministry" },
            author: "Govt of India",
            title: "Record Wheat Production Expected in 2026 Rabi Season",
            description: "The Ministry of Agriculture predicts a bumper harvest for wheat this year, driven by favorable weather conditions and increased sowing area across Punjab and Haryana.",
            url: "https://agricoop.nic.in",
            urlToImage: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
            publishedAt: new Date().toISOString(),
            content: "Farmers across North India are expecting a record yield..."
        },
        {
            source: { id: "mock", name: "Kisan News" },
            author: "Editorial Team",
            title: "New Subsidy Announced for Solar Water Pumps",
            description: "Under the PM-KUSUM scheme, the subsidy component has been increased to encourage green energy adoption in irrigation.",
            url: "https://pmkusum.mnre.gov.in",
            urlToImage: "https://images.unsplash.com/photo-1622383563227-044011358d16?auto=format&fit=crop&q=80&w=800",
            publishedAt: new Date(Date.now() - 86400000).toISOString(),
            content: "The adoption of solar pumps is set to rise..."
        },
        {
            source: { id: "mock", name: "Weather Bureau" },
            author: "IMD",
            title: "Monsoon Forecast: Normal Rainfall Predicted for Kharif 2026",
            description: "The Indian Meteorological Department has released its long-range forecast, predicting a normal monsoon which is good news for Kharif crops.",
            url: "https://mausam.imd.gov.in",
            urlToImage: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=800",
            publishedAt: new Date(Date.now() - 172800000).toISOString(),
            content: "IMD Director General stated that El Nino conditions have neutralized..."
        },
        {
            source: { id: "mock", name: "AgriTech Daily" },
            author: "Tech Desk",
            title: "Drone Technology Revolutionizing Pesticide Spraying",
            description: "More Indian startups are entering the agri-drone space, making precision farming accessible to smallholder farmers.",
            url: "https://example.com/drone-tech",
            urlToImage: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800",
            publishedAt: new Date(Date.now() - 250000000).toISOString(),
            content: "Drones are saving time and health of farmers..."
        }
    ];
}
