
import { supabase } from "@/lib/supabase";


export interface NewsArticle {
    id?: string; // Optional for new articles
    source: {
        id: string | null;
        name: string;
    };
    author: string | null;
    title: string;
    description: string;
    url: string; // Internal link or external
    urlToImage: string | null;
    videoUrl?: string | null; // Added for video support
    publishedAt: string;
    content: string | null;
    language: string;
    is_top_news: boolean;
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

export async function fetchAgricultureNews(language: SupportedLanguage): Promise<NewsArticle[]> {
    try {
        const { data, error } = await supabase
            .from('news')
            .select('*')
            .eq('language', language)
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Supabase error:", error);
            throw new Error(error.message);
        }

        if (!data || data.length === 0) {
            // Fallback to mock if database is empty/not set up yet for demo purposes
            return getMockNews(language);
        }

        return data.map((item: any) => ({
            id: item.id,
            source: { id: 'agriforge', name: 'AgriForge News' },
            author: 'Admin',
            title: item.title,
            description: item.content ? item.content.substring(0, 150) + "..." : "",
            url: item.article_url || `/news/${item.id}`, // specific article URL or internal
            urlToImage: item.image_url,
            videoUrl: item.video_url,
            publishedAt: item.created_at,
            content: item.content,
            language: item.language,
            is_top_news: item.is_top_news
        }));

    } catch (error) {
        console.error("Failed to fetch news:", error);
        return getMockNews(language);
    }
}

export async function fetchAllNewsForAdmin(): Promise<NewsArticle[]> {
    try {
        const { data, error } = await supabase
            .from('news')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        if (!data || data.length === 0) {
            return getMockNews('en'); // Default to English mock data for admin
        }

        return (data || []).map((item: any) => ({
            id: item.id,
            source: { id: 'agriforge', name: 'AgriForge News' },
            author: 'Admin',
            title: item.title,
            description: item.content ? item.content.substring(0, 150) + "..." : "",
            url: item.article_url || `/news/${item.id}`,
            urlToImage: item.image_url,
            videoUrl: item.video_url,
            publishedAt: item.created_at,
            content: item.content,
            language: item.language,
            is_top_news: item.is_top_news
        }));
    } catch (error) {
        console.error("Admin fetch error:", error);
        return [];
    }
}

// --- Admin Operations ---

export async function addNews(news: Omit<NewsArticle, 'id' | 'source' | 'author' | 'url' | 'publishedAt'> & { imageFile?: File, videoFile?: File, articleUrl?: string, publishedAt?: string }) {
    let imageUrl = news.urlToImage;
    let videoUrl = news.videoUrl;

    // Upload Image
    if (news.imageFile) {
        const fileExt = news.imageFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `news-images/${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('news-images')
            .upload(filePath, news.imageFile);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('news-images').getPublicUrl(filePath);
        imageUrl = data.publicUrl;
    }

    // Upload Video (if any)
    if (news.videoFile) {
        const fileExt = news.videoFile.name.split('.').pop();
        const fileName = `vid-${Math.random()}.${fileExt}`;
        const filePath = `news-videos/${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('news-images')
            .upload(filePath, news.videoFile);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('news-images').getPublicUrl(filePath);
        videoUrl = data.publicUrl;
    }

    const { data, error } = await supabase
        .from('news')
        .insert([
            {
                title: news.title,
                content: news.content,
                image_url: imageUrl,
                video_url: videoUrl,
                article_url: news.articleUrl,
                language: news.language,
                is_top_news: news.is_top_news,
                created_at: news.publishedAt || new Date().toISOString() // Use provided date or now
            }
        ])
        .select();

    if (error) throw error;
    return data;
}

export async function updateNews(id: string, news: Partial<NewsArticle> & { imageFile?: File, videoFile?: File, articleUrl?: string }) {
    // For mock data, we can't really update it persistently without a backend, 
    // but we can try to update Supabase if it exists there.

    let imageUrl = news.urlToImage;
    let videoUrl = news.videoUrl;

    // Upload Image if changed
    if (news.imageFile) {
        const fileExt = news.imageFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `news-images/${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('news-images')
            .upload(filePath, news.imageFile);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('news-images').getPublicUrl(filePath);
        imageUrl = data.publicUrl;
    }

    // Upload Video if changed
    if (news.videoFile) {
        const fileExt = news.videoFile.name.split('.').pop();
        const fileName = `vid-${Math.random()}.${fileExt}`;
        const filePath = `news-videos/${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('news-images')
            .upload(filePath, news.videoFile);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('news-images').getPublicUrl(filePath);
        videoUrl = data.publicUrl;
    }

    const updates: any = {
        title: news.title,
        content: news.content,
        language: news.language,
        is_top_news: news.is_top_news,
        article_url: news.articleUrl,
        // Only update these if they are not undefined
        ...(imageUrl && { image_url: imageUrl }),
        ...(videoUrl && { video_url: videoUrl }),
        ...(news.publishedAt && { created_at: news.publishedAt })
    };

    const { data, error } = await supabase
        .from('news')
        .update(updates)
        .eq('id', id)
        .select();

    if (error) {
        // If it fails (e.g. mock ID not found in DB), just return null or throw
        console.warn("Update failed (likely mock data):", error);
        return null;
    }
    return data;
}

export async function getNewsById(id: string): Promise<NewsArticle | null> {
    // 1. Try fetching from Supabase
    const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('id', id)
        .single();

    if (!error && data) {
        return {
            id: data.id,
            source: { id: 'agriforge', name: 'AgriForge News' },
            author: 'Admin',
            title: data.title,
            description: data.content ? data.content.substring(0, 150) + "..." : "",
            url: data.article_url || `/news/${data.id}`,
            urlToImage: data.image_url,
            videoUrl: data.video_url,
            publishedAt: data.created_at,
            content: data.content,
            language: data.language,
            is_top_news: data.is_top_news
        };
    }

    // 2. Fallback: Search in Mock Data (all languages)
    // We need to search across all mock data if not in DB
    const allMock = getMockNews('en'); // The content is mostly same across langs in getMockNews implementation
    const mockItem = allMock.find(n => n.id === id);
    return mockItem || null;
}

export async function deleteNews(id: string) {
    if (id.startsWith('mock-') || id.length < 5) {
        // It's a mock item, treat as success
        return true;
    }
    const { error } = await supabase.from('news').delete().eq('id', id);
    if (error) throw error;
    return true;
}

// --- Mock Data ---
function getMockNews(lang: string): NewsArticle[] {
    // Return realistic-looking data relevant to Indian Agriculture
    return [
        {
            id: "1",
            source: { id: "mock", name: "Agri Ministry" },
            author: "Govt of India",
            title: "MSP for Wheat Hiked by ₹150; Farmers to Benefit in Rabi Season 2026",
            description: "The Cabinet Committee on Economic Affairs (CCEA) has approved an increase in the Minimum Support Price (MSP) for all mandated Rabi crops for the 2026-27 marketing season.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
            publishedAt: new Date().toISOString(),
            content: "In a move to boost farmers' income, the center today announced...",
            language: lang,
            is_top_news: true
        },
        {
            id: "2",
            source: { id: "mock", name: "Market Yard" },
            author: "Commodity Desk",
            title: "Onion Prices Stabilize in Nasik Mandis After Export Duty Cut",
            description: "Wholesale onion prices at Lasalgaon Agriculture Produce Market Committee (APMC) have steadied after the recent government notification reducing export duty.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&q=80&w=800",
            publishedAt: new Date(Date.now() - 86400000).toISOString(),
            content: "Traders have welcomed the move, stating it will help clear the backlog...",
            language: lang,
            is_top_news: true
        },
        {
            id: "3",
            source: { id: "mock", name: "Weather Bureau" },
            author: "IMD",
            title: "Yellow Alert: Unseasonal Rains Predicted in Madhya Pradesh & Maharashtra",
            description: "Farmers are advised to take necessary precautions for harvesting crops as light to moderate rainfall is expected over the next 48 hours.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=800",
            publishedAt: new Date(Date.now() - 172800000).toISOString(),
            content: "The cyclonic circulation over the Arabian Sea constitutes...",
            language: lang,
            is_top_news: false
        },
        {
            id: "4",
            source: { id: "mock", name: "AgriTech Today" },
            author: "Tech Desk",
            title: "New 'Kisan Drone' Scheme Launched with 50% Subsidy",
            description: "To promote precision farming, the government is offering a 50% subsidy to individual farmers for purchasing agricultural drones.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800",
            publishedAt: new Date(Date.now() - 250000000).toISOString(),
            content: "Drones can be used for spraying pesticides and nutrients...",
            language: lang,
            is_top_news: false
        },
        {
            id: "5",
            source: { id: "mock", name: "Dairy News" },
            author: "Amul Coop",
            title: "Milk Procurement Prices Raised by ₹2/Liter",
            description: "Major dairy cooperatives have announced a hike in procurement prices, citing increased fodder costs.",
            url: "#",
            urlToImage: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&q=80&w=800",
            publishedAt: new Date(Date.now() - 350000000).toISOString(),
            content: "This hike comes as a relief to dairy farmers...",
            language: lang,
            is_top_news: false
        }
    ];
}
