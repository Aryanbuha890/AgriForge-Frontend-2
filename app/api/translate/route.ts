
import { NextResponse } from 'next/server';

const USER_AGENTS = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
];

function getRandomUserAgent() {
    return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

async function fetchWithRetry(url: string, retries = 3, delay = 1000): Promise<Response> {
    for (let i = 0; i < retries; i++) {
        try {
            const res = await fetch(url, {
                headers: {
                    'User-Agent': getRandomUserAgent()
                }
            });

            if (res.status === 429) {
                // Rate limited, wait and retry
                console.warn(`[Translation] Rate limited (429). Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
                await new Promise(resolve => setTimeout(resolve, delay * (i + 1))); // Exponential-ish backoff
                continue;
            }

            return res;
        } catch (err: any) {
            console.error(`[Translation] Network error on attempt ${i + 1}:`, err.message);
            if (i === retries - 1) throw err;
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
    throw new Error('Max retries reached');
}

export async function POST(request: Request) {
    try {
        const { text, to } = await request.json();

        if (!text || !to) {
            return NextResponse.json({ error: 'Missing text or target language' }, { status: 400 });
        }

        const texts = Array.isArray(text) ? text : [text];
        const translatedTexts: string[] = [];

        // Google 'gtx' endpoint (free, limited)
        // We process sequentially with delays to avoid rate limits (429)
        for (const t of texts) {
            if (!t || !t.trim()) {
                translatedTexts.push(t);
                continue;
            }

            try {
                // Random delay between 800ms and 2000ms 
                // Increased slightly to be safer
                const stepDelay = Math.floor(Math.random() * 1200) + 800;
                await new Promise(resolve => setTimeout(resolve, stepDelay));

                const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${to}&dt=t&q=${encodeURIComponent(t)}`;

                // Use custom fetch with retry
                const res = await fetchWithRetry(url);

                if (!res.ok) {
                    console.error(`Translation fetch failed for: "${t.substring(0, 20)}..." status: ${res.status}`);
                    translatedTexts.push(t); // Fallback to original
                    continue;
                }

                const data = await res.json();
                // Response format: [[["Translated","Original",...], ...], ...]
                if (data && data[0]) {
                    const translated = data[0].map((item: any) => item[0]).join('');
                    translatedTexts.push(translated);
                } else {
                    translatedTexts.push(t);
                }
            } catch (innerErr) {
                console.error('Inner translation error:', innerErr);
                translatedTexts.push(t);
            }
        }

        // Return same structure as before: { translatedText: [...] } matching the input order
        return NextResponse.json({ translatedText: translatedTexts });

    } catch (error) {
        console.error('Translation API error:', error);
        return NextResponse.json({ error: 'Translation failed' }, { status: 500 });
    }
}
