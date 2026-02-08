'use server'

import { NewsArticle } from "@/lib/news-service"

const API_KEY = process.env.NEWS_API_KEY || process.env.NEXT_PUBLIC_NEWS_API_KEY;

// Helper to strictly check relevance (Replicated here for server-side filtering if needed, 
// though we primarily filter on client in current architecture. 
// We will do basic filtering here to save bandwidth).
function getQueryString(): string {
    const core = '(agriculture OR farming OR kisan OR krishi OR "rural india")';
    const context = 'AND (india OR indian OR "in india")';
    const exclusions = 'NOT (cricket OR bollywood OR movie OR horoscope OR "stock market" OR ipo OR election OR politics OR ancient OR archaeology)';
    return `${core} ${context} ${exclusions}`;
}

export async function fetchNewsFromServer(): Promise<any[]> {
    if (!API_KEY) {
        console.error("News API Key is missing on server.");
        return [];
    }

    try {
        let fetchUrl: string;
        const queryString = getQueryString();

        if (API_KEY.startsWith('api_live_')) {
            // APITube Implementation
            const params = new URLSearchParams({
                api_key: API_KEY,
                q: queryString,
                'country.code': 'in',
                'language.code': 'en', // FORCE English
                limit: '25'
            });
            fetchUrl = `https://api.apitube.io/v1/news/everything?${params.toString()}`;
            console.log(`[ServerAction] Fetching from APITube: ${fetchUrl.replace(API_KEY, '***')}`);
        } else {
            // NewsAPI.org Implementation
            const params = new URLSearchParams({
                apiKey: API_KEY,
                q: queryString,
                language: 'en', // FORCE English
                sortBy: 'publishedAt',
                pageSize: '25'
            });
            fetchUrl = `https://newsapi.org/v2/everything?${params.toString()}`;
            console.log(`[ServerAction] Fetching from NewsAPI.org: ${fetchUrl.replace(API_KEY, '***')}`);
        }

        const response = await fetch(fetchUrl, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`[ServerAction] API Error (${response.status}):`, errorText);
            return [];
        }

        const data = await response.json();

        // Handle response structure differences
        let articles = [];
        if (data.results) {
            articles = data.results; // APITube
        } else if (data.data) {
            articles = data.data;
        } else if (data.articles) {
            articles = data.articles; // NewsAPI
        }

        return articles || [];

    } catch (error) {
        console.error("[ServerAction] Error fetching news:", error);
        return [];
    }
}
