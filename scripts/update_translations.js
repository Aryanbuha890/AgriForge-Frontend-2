const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../lib/translations.ts');

try {
    let content = fs.readFileSync(filePath, 'utf8');

    // Define replacements map
    const replacements = {
        "en: 'Welcome to Market Yard'": "en: 'Welcome to AgriForge Market Yard'",
        "gu: 'માર્કેટ યાર્ડમાં આપનું સ્વાગત છે'": "gu: 'એગ્રીફોર્જ માર્કેટ યાર્ડમાં આપનું સ્વાગત છે'",
        "hi: 'मार्केट यार्ड में आपका स्वागत है'": "hi: 'एग्रीफोर्ज मार्केट यार्ड में आपका स्वागत है'",
        "mr: 'बाजार यार्ड मध्ये आपले स्वागत आहे'": "mr: 'एग्रीफोर्ज बाजार यार्ड मध्ये आपले स्वागत आहे'",
        "pa: 'ਮਾਰਕੀਟ ਯਾਰਡ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ'": "pa: 'ਐਗਰੀਫੋਰਜ ਮਾਰਕੀਟ ਯਾਰਡ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ'",
        "ta: 'சந்தை முற்றத்திற்கு வரவேற்கிறோம்'": "ta: 'அக்ரிஃபோர்ஜ் சந்தை முற்றத்திற்கு வரவேற்கிறோம்'",
        "te: 'మార్కెట్ యార్డ్‌కు స్వాగతం'": "te: 'అగ్రిఫోర్జ్ మార్కెట్ యార్డ్‌కు స్వాగతం'",
        "kn: 'ಮಾರುಕಟ್ಟೆ ಅಂಗಳಕ್ಕೆ ಸ್ವಾಗತ'": "kn: 'ಅಗ್ರಿಫೋರ್ಜ್ ಮಾರುಕಟ್ಟೆ ಅಂಗಳಕ್ಕೆ ಸ್ವಾಗತ'",
        "bn: 'মার্কেট ইয়ার্ডে স্বাগতম'": "bn: 'এগ্রিফোর্জ মার্কেট ইয়ার্ডে স্বাগতম'"
    };

    let updatedContent = content;
    let changesCount = 0;

    for (const [search, replace] of Object.entries(replacements)) {
        if (updatedContent.includes(search)) {
            updatedContent = updatedContent.replace(search, replace);
            changesCount++;
            console.log(`Replaced: ${search.substring(0, 20)}...`);
        } else {
            console.log(`Not found (might already be updated): ${search.substring(0, 20)}...`);
        }
    }

    if (changesCount > 0) {
        fs.writeFileSync(filePath, updatedContent, 'utf8');
        console.log(`Successfully updated ${changesCount} translations.`);
    } else {
        console.log("No changes needed or strings not found.");
    }

} catch (err) {
    console.error("Error updating translations:", err);
    process.exit(1);
}
