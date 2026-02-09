
const newsData = [
    {
        "publisher": "Tractor Junction",
        "date": "2026-01-29",
        "link": "https://www.tractorjunction.com/agriculture-news/farmers-7-big-expectations-from-budget-2026/",
        "translations": {
            "en": {
                "title": "Farmers’ 7 Big Expectations from Union Budget 2026",
                "content": "Farmers across India listed key expectations from Budget 2026 including higher PM-KISAN support, MSP expansion, better crop insurance, irrigation funding and affordable credit."
            },
            "hi": {
                "title": "केंद्रीय बजट 2026 से किसानों की 7 बड़ी उम्मीदें",
                "content": "किसानों ने पीएम-किसान सहायता बढ़ाने, एमएसपी विस्तार, बेहतर फसल बीमा और सिंचाई निवेश की मांग की।"
            },
            "gu": {
                "title": "કેન્દ્રિય બજેટ 2026 થી ખેડૂતોની 7 મોટી અપેક્ષાઓ",
                "content": "ખેડૂતોએ PM-KISAN વધારો, MSP વિસ્તરણ અને પાક વીમા સુધારાની માંગ કરી છે."
            },
            "mr": {
                "title": "केंद्रीय अर्थसंकल्प 2026 कडून शेतकऱ्यांच्या 7 मोठ्या अपेक्षा",
                "content": "पीएम-किसान वाढ, एमएसपी विस्तार आणि सिंचनासाठी निधीची मागणी करण्यात आली."
            },
            "pa": {
                "title": "ਕੇਂਦਰੀ ਬਜਟ 2026 ਤੋਂ ਕਿਸਾਨਾਂ ਦੀਆਂ 7 ਵੱਡੀਆਂ ਉਮੀਦਾਂ",
                "content": "PM-KISAN ਵਧਾਉਣ ਅਤੇ MSP ਵਿਸਤਾਰ ਦੀ ਮੰਗ ਕੀਤੀ ਗਈ।"
            },
            "ta": {
                "title": "மத்திய பட்ஜெட் 2026 – விவசாயிகளின் 7 முக்கிய எதிர்பார்ப்புகள்",
                "content": "PM-KISAN உயர்வு மற்றும் பயிர் காப்பீடு முக்கிய எதிர்பார்ப்புகள்."
            },
            "te": {
                "title": "కేంద్ర బడ్జెట్ 2026పై రైతుల 7 ప్రధాన ఆశలు",
                "content": "PM-KISAN పెంపు మరియు పంట బీమా రైతుల ప్రధాన డిమాండ్లు."
            },
            "kn": {
                "title": "ಕೇಂದ್ರ ಬಜೆಟ್ 2026ರಿಂದ ರೈತರ 7 ಪ್ರಮುಖ ನಿರೀಕ್ಷೆಗಳು",
                "content": "PM-KISAN ಹೆಚ್ಚಳ ಮತ್ತು ಬೆಳೆ ವಿಮೆ ರೈತರ ನಿರೀಕ್ಷೆಗಳು."
            },
            "bn": {
                "title": "কেন্দ্রীয় বাজেট 2026 থেকে কৃষকদের ৭টি বড় প্রত্যাশা",
                "content": "PM-KISAN বৃদ্ধি ও ফসল বিমা কৃষকদের দাবি।"
            },
            "or": {
                "title": "କେନ୍ଦ୍ରୀୟ ବଜେଟ୍ 2026 ଠାରୁ ଚାଷୀଙ୍କ 7ଟି ଆଶା",
                "content": "PM-KISAN ବୃଦ୍ଧି ଓ ଫସଲ ବୀମା ଚାଷୀଙ୍କ ଆଶା।"
            }
        }
    },

    {
        "publisher": "Aaj Tak",
        "date": "2026-01-31",
        "link": "https://www.aajtak.in/agriculture/agriculture-rural-news/story/february-2026-weather-forecast-india-imd-rabi-crops-farmers-impact-2454039",
        "translations": {
            "en": {
                "title": "Weather Alert: Low Rainfall and High Temperature May Affect Rabi Crops",
                "content": "IMD warned that February may witness lower rainfall and higher temperatures affecting wheat, mustard and gram crops."
            },
            "hi": {
                "title": "मौसम चेतावनी: रबी फसलों पर असर",
                "content": "कम बारिश और ज्यादा तापमान से गेहूं और चने की फसल प्रभावित हो सकती है।"
            },
            "gu": {
                "title": "હવામાન ચેતવણી: રવિ પાકને અસર",
                "content": "ઓછો વરસાદ અને ઊંચું તાપમાન પાકને નુકસાન કરી શકે છે."
            },
            "mr": {
                "title": "हवामान इशारा: रब्बी पिकांवर परिणाम",
                "content": "कमी पावसामुळे गहू आणि हरभऱ्याला धोका."
            },
            "pa": {
                "title": "ਮੌਸਮ ਚੇਤਾਵਨੀ: ਰਬੀ ਫਸਲਾਂ ਪ੍ਰਭਾਵਿਤ",
                "content": "ਘੱਟ ਵਰਖਾ ਨਾਲ ਕਣਕ ਦੀ ਫਸਲ ਪ੍ਰਭਾਵਿਤ ਹੋ ਸਕਦੀ ਹੈ।"
            },
            "ta": {
                "title": "வானிலை எச்சரிக்கை: ரபி பயிர்கள் பாதிப்பு",
                "content": "குறைந்த மழை பயிர்களை பாதிக்கலாம்."
            },
            "te": {
                "title": "వాతావరణ హెచ్చరిక: రబీ పంటలపై ప్రభావం",
                "content": "తక్కువ వర్షాలతో పంటలకు నష్టం."
            },
            "kn": {
                "title": "ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ: ರಬ್ಬಿ ಬೆಳೆಗಳಿಗೆ ಹಾನಿ",
                "content": "ಕಡಿಮೆ ಮಳೆಯಿಂದ ಬೆಳೆ ಹಾನಿ."
            },
            "bn": {
                "title": "আবহাওয়া সতর্কতা: রবি ফসল ক্ষতিগ্রস্ত",
                "content": "কম বৃষ্টিতে ফসলের ক্ষতি হতে পারে।"
            },
            "or": {
                "title": "ଆବହାଵା ସତର୍କତା: ରବି ଫସଲ କ୍ଷତି",
                "content": "କମ୍ ବର୍ଷାରେ ଫସଲ ପ୍ରଭାବିତ।"
            }
        }
    },

    {
        "publisher": "Times of India",
        "date": "2026-01-31",
        "link": "https://timesofindia.indiatimes.com/city/nashik/unseasonal-jan-end-rainfall-damages-rabi-crops/articleshow/127948453.cms",
        "translations": {
            "en": {
                "title": "Unseasonal Rain Damages Rabi Crops in Maharashtra",
                "content": "Unseasonal rainfall damaged wheat, onion and pulse crops across Maharashtra."
            },
            "hi": {
                "title": "बेमौसम बारिश से रबी फसलों को नुकसान",
                "content": "महाराष्ट्र में गेहूं और प्याज की फसल प्रभावित हुई।"
            },
            "gu": {
                "title": "બેમોસમી વરસાદથી રવિ પાકને નુકસાન",
                "content": "ઘઉં અને ડુંગળીના પાકને નુકસાન."
            },
            "mr": {
                "title": "अवकाळी पावसामुळे रब्बी पिकांचे नुकसान",
                "content": "गहू व कांद्याचे नुकसान."
            },
            "pa": {
                "title": "ਬੇਮੌਸਮੀ ਮੀਂਹ ਨਾਲ ਰਬੀ ਫਸਲ ਨੁਕਸਾਨੀ",
                "content": "ਗੰਢੂ ਅਤੇ ਪਿਆਜ਼ ਨੂੰ ਨੁਕਸਾਨ."
            },
            "ta": {
                "title": "அகால மழையால் ரபி பயிர்கள் சேதம்",
                "content": "கோதுமை பயிர்கள் பாதிப்பு."
            },
            "te": {
                "title": "అకాల వర్షాలతో రబీ పంటలకు నష్టం",
                "content": "గోధుమ పంటలకు నష్టం."
            },
            "kn": {
                "title": "ಅಕಾಲಿಕ ಮಳೆಯಿಂದ ರಬ್ಬಿ ಬೆಳೆ ಹಾನಿ",
                "content": "ಗೋಧಿ ಬೆಳೆ ಹಾನಿಯಾಗಿದೆ."
            },
            "bn": {
                "title": "অকাল বৃষ্টিতে রবি ফসলের ক্ষতি",
                "content": "গম ফসল ক্ষতিগ্রস্ত।"
            },
            "or": {
                "title": "ଅକାଳ ବର୍ଷାରେ ରବି ଫସଲ କ୍ଷତି",
                "content": "ଗହମ ଫସଲ ନଷ୍ଟ।"
            }
        }
    },

    {
        "publisher": "Business Standard",
        "date": "2026-02-01",
        "link": "https://www.business-standard.com/industry/agriculture/india-logs-record-phosphatic-potassic-fertiliser-output-in-january-2026-126020601625_1.html",
        "translations": {
            "en": {
                "title": "India Records Highest Phosphatic and Potassic Fertiliser Output",
                "content": "Record fertiliser production improved availability for farmers."
            },
            "hi": {
                "title": "उर्वरक उत्पादन में रिकॉर्ड",
                "content": "खाद की उपलब्धता बढ़ी।"
            },
            "gu": {
                "title": "ખાતર ઉત્પાદનમાં રેકોર્ડ",
                "content": "ખેડૂતોને ફાયદો."
            },
            "mr": {
                "title": "खत उत्पादनात विक्रम",
                "content": "खतांची उपलब्धता वाढली."
            },
            "pa": {
                "title": "ਖਾਦ ਉਤਪਾਦਨ ਵਿੱਚ ਰਿਕਾਰਡ",
                "content": "ਖਾਦ ਉਪਲਬਧਤਾ ਵਧੀ।"
            },
            "ta": {
                "title": "உர உற்பத்தியில் சாதனை",
                "content": "விவசாயிகளுக்கு பயன்."
            },
            "te": {
                "title": "ఎరువుల ఉత్పత్తిలో రికార్డు",
                "content": "రైతులకు లాభం."
            },
            "kn": {
                "title": "ಗೊಬ್ಬರ ಉತ್ಪಾದನೆಯಲ್ಲಿ ದಾಖಲೆ",
                "content": "ರೈತರಿಗೆ ಲಾಭ."
            },
            "bn": {
                "title": "সার উৎপাদনে রেকর্ড",
                "content": "কৃষকদের উপকার।"
            },
            "or": {
                "title": "ସାର ଉତ୍ପାଦନରେ ରେକର୍ଡ",
                "content": "ଚାଷୀଙ୍କୁ ଲାଭ।"
            }
        }
    },

    {
        "publisher": "Moneycontrol",
        "date": "2026-02-02",
        "link": "https://www.moneycontrol.com/news/opinion/india-us-interim-agreement-likely-impact-on-agriculture-13817187.html",
        "translations": {
            "en": {
                "title": "India–US Interim Trade Deal: Likely Impact on Agriculture",
                "content": "Experts analysed the effect of the trade deal on Indian agriculture."
            },
            "hi": {
                "title": "भारत-अमेरिका व्यापार समझौते का असर",
                "content": "कृषि पर प्रभाव का विश्लेषण।"
            },
            "gu": {
                "title": "ભારત-અમેરિકા વેપાર કરારની અસર",
                "content": "ખેતી પર અસર."
            },
            "mr": {
                "title": "भारत-अमेरिका व्यापार कराराचा परिणाम",
                "content": "शेतीवर परिणाम."
            },
            "pa": {
                "title": "ਭਾਰਤ-ਅਮਰੀਕਾ ਵਪਾਰ ਸਮਝੌਤਾ",
                "content": "ਖੇਤੀ ਉੱਤੇ ਅਸਰ."
            },
            "ta": {
                "title": "இந்தியா-அமெரிக்க வர்த்தக ஒப்பந்தம்",
                "content": "விவசாய தாக்கம்."
            },
            "te": {
                "title": "భారత్-అమెరికా వాణిజ్య ఒప్పందం",
                "content": "వ్యవసాయంపై ప్రభావం."
            },
            "kn": {
                "title": "ಭಾರತ-ಅಮೇರಿಕಾ ವ್ಯಾಪಾರ ಒಪ್ಪಂದ",
                "content": "ಕೃಷಿ ಪರಿಣಾಮ."
            },
            "bn": {
                "title": "ভারত-আমেরিকা বাণিজ্য চুক্তি",
                "content": "কৃষি প্রভাব।"
            },
            "or": {
                "title": "ଭାରତ-ଆମେରିକା ବ୍ୟାପାର ଚୁକ୍ତି",
                "content": "କୃଷି ପ୍ରଭାବ।"
            }
        }
    }
];

// Helper to escape single quotes for SQL
const escape = (str) => str.replace(/'/g, "''");

let sql = `
-- Complete Setup Script: Schema & Data
-- Run this in Supabase SQL Editor

-- 1. Update Schema (Add missing columns)
ALTER TABLE public.news 
ADD COLUMN IF NOT EXISTS source_name text DEFAULT 'AgriForge News',
ADD COLUMN IF NOT EXISTS article_url text,
ADD COLUMN IF NOT EXISTS video_url text;

-- 2. Insert News Data
`;

newsData.forEach((item, index) => {
    Object.entries(item.translations).forEach(([lang, content]) => {
        const isTopNews = index === 0 && lang === 'en'; // Make the first one top news for English

        sql += `
INSERT INTO public.news (title, content, source_name, article_url, language, created_at, is_top_news)
VALUES (
    '${escape(content.title)}',
    '${escape(content.content)}',
    '${escape(item.publisher)}',
    '${item.link}',
    '${lang}',
    '${item.date} 00:00:00+00',
    ${isTopNews}
);
`;
    });
});

console.log(sql);
