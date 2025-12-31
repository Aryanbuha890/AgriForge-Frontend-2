// Comprehensive Indian States, Districts, and Markets Data
// Covers all major states across India

export interface Market {
    name: string
    district: string
    state: string
}

export interface District {
    name: string
    state: string
}

export interface State {
    name: string
    code: string
}

// All Indian States
export const INDIAN_STATES: State[] = [
    { name: 'Andhra Pradesh', code: 'AP' },
    { name: 'Arunachal Pradesh', code: 'AR' },
    { name: 'Assam', code: 'AS' },
    { name: 'Bihar', code: 'BR' },
    { name: 'Chhattisgarh', code: 'CG' },
    { name: 'Goa', code: 'GA' },
    { name: 'Gujarat', code: 'GJ' },
    { name: 'Haryana', code: 'HR' },
    { name: 'Himachal Pradesh', code: 'HP' },
    { name: 'Jharkhand', code: 'JH' },
    { name: 'Karnataka', code: 'KA' },
    { name: 'Kerala', code: 'KL' },
    { name: 'Madhya Pradesh', code: 'MP' },
    { name: 'Maharashtra', code: 'MH' },
    { name: 'Manipur', code: 'MN' },
    { name: 'Meghalaya', code: 'ML' },
    { name: 'Mizoram', code: 'MZ' },
    { name: 'Nagaland', code: 'NL' },
    { name: 'Odisha', code: 'OR' },
    { name: 'Punjab', code: 'PB' },
    { name: 'Rajasthan', code: 'RJ' },
    { name: 'Sikkim', code: 'SK' },
    { name: 'Tamil Nadu', code: 'TN' },
    { name: 'Telangana', code: 'TG' },
    { name: 'Tripura', code: 'TR' },
    { name: 'Uttar Pradesh', code: 'UP' },
    { name: 'Uttarakhand', code: 'UK' },
    { name: 'West Bengal', code: 'WB' },
]

// State-wise Districts and Markets
export const STATE_DISTRICTS_MARKETS: { [state: string]: { [district: string]: string[] } } = {
    'Gujarat': {
        'Ahmedabad': ['Ahmedabad Market Yard', 'Naroda APMC', 'Bavla Mandi'],
        'Surat': ['Surat Market Yard', 'Kadodara APMC', 'Udhna Market'],
        'Vadodara': ['Vadodara Market Yard', 'Dabhoi APMC', 'Karjan Market'],
        'Rajkot': ['Rajkot Market Yard', 'Gondal APMC', 'Jetpur Market'],
        'Bhavnagar': ['Bhavnagar Market Yard', 'Mahuva APMC', 'Talaja Market'],
        'Jamnagar': ['Jamnagar Market Yard', 'Dwarka APMC', 'Khambhalia Market'],
        'Junagadh': ['Junagadh Market Yard', 'Veraval APMC', 'Keshod Market'],
        'Gandhinagar': ['Gandhinagar Market Yard', 'Mansa APMC'],
        'Anand': ['Anand Market Yard', 'Petlad APMC', 'Borsad Market'],
        'Kheda': ['Kheda Market Yard', 'Nadiad APMC', 'Mahudha Market'],
    },
    'Maharashtra': {
        'Mumbai': ['Vashi APMC', 'Turbhe Market', 'Dadar Market'],
        'Pune': ['Pune Market Yard', 'Hadapsar APMC', 'Market Yard Gultekdi'],
        'Nagpur': ['Nagpur Market Yard', 'Kalamna Market', 'Hingna APMC'],
        'Nashik': ['Nashik Market Yard', 'Malegaon APMC', 'Sinnar Market'],
        'Aurangabad': ['Aurangabad Market Yard', 'Paithan APMC', 'Gangapur Market'],
        'Solapur': ['Solapur Market Yard', 'Pandharpur APMC', 'Akkalkot Market'],
        'Kolhapur': ['Kolhapur Market Yard', 'Ichalkaranji APMC', 'Kagal Market'],
        'Thane': ['Thane Market Yard', 'Kalyan APMC', 'Bhiwandi Market'],
    },
    'Karnataka': {
        'Bangalore': ['Bangalore Market Yard', 'Yeshwanthpur APMC', 'KR Market'],
        'Mysore': ['Mysore Market Yard', 'Bannur APMC', 'Nanjangud Market'],
        'Hubli': ['Hubli Market Yard', 'Dharwad APMC', 'Gadag Market'],
        'Mangalore': ['Mangalore Market Yard', 'Bantwal APMC', 'Puttur Market'],
        'Belgaum': ['Belgaum Market Yard', 'Gokak APMC', 'Bailhongal Market'],
        'Gulbarga': ['Gulbarga Market Yard', 'Yadgir APMC', 'Sedam Market'],
    },
    'Tamil Nadu': {
        'Chennai': ['Koyambedu Market', 'Madhavaram Market', 'Thiruvanmiyur APMC'],
        'Coimbatore': ['Coimbatore Market Yard', 'Pollachi APMC', 'Mettupalayam Market'],
        'Madurai': ['Madurai Market Yard', 'Usilampatti APMC', 'Melur Market'],
        'Tiruchirappalli': ['Trichy Market Yard', 'Lalgudi APMC', 'Srirangam Market'],
        'Salem': ['Salem Market Yard', 'Attur APMC', 'Mettur Market'],
        'Tirunelveli': ['Tirunelveli Market Yard', 'Tenkasi APMC', 'Ambasamudram Market'],
    },
    'Andhra Pradesh': {
        'Visakhapatnam': ['Visakhapatnam Market Yard', 'Anakapalle APMC', 'Narsipatnam Market'],
        'Vijayawada': ['Vijayawada Market Yard', 'Gudivada APMC', 'Machilipatnam Market'],
        'Guntur': ['Guntur Market Yard', 'Tenali APMC', 'Bapatla Market'],
        'Nellore': ['Nellore Market Yard', 'Kavali APMC', 'Gudur Market'],
        'Kurnool': ['Kurnool Market Yard', 'Adoni APMC', 'Nandyal Market'],
    },
    'Telangana': {
        'Hyderabad': ['Gaddiannaram Market', 'Bowenpally APMC', 'Erragadda Market'],
        'Warangal': ['Warangal Market Yard', 'Hanamkonda APMC', 'Jangaon Market'],
        'Nizamabad': ['Nizamabad Market Yard', 'Bodhan APMC', 'Armoor Market'],
        'Khammam': ['Khammam Market Yard', 'Kothagudem APMC', 'Madhira Market'],
    },
    'Punjab': {
        'Ludhiana': ['Ludhiana Market Yard', 'Khanna APMC', 'Samrala Market'],
        'Amritsar': ['Amritsar Market Yard', 'Ajnala APMC', 'Tarn Taran Market'],
        'Jalandhar': ['Jalandhar Market Yard', 'Phagwara APMC', 'Nakodar Market'],
        'Patiala': ['Patiala Market Yard', 'Rajpura APMC', 'Nabha Market'],
        'Bathinda': ['Bathinda Market Yard', 'Mansa APMC', 'Talwandi Sabo Market'],
    },
    'Haryana': {
        'Faridabad': ['Faridabad Market Yard', 'Ballabgarh APMC', 'Palwal Market'],
        'Gurgaon': ['Gurgaon Market Yard', 'Sohna APMC', 'Pataudi Market'],
        'Hisar': ['Hisar Market Yard', 'Hansi APMC', 'Barwala Market'],
        'Karnal': ['Karnal Market Yard', 'Panipat APMC', 'Kaithal Market'],
        'Rohtak': ['Rohtak Market Yard', 'Jhajjar APMC', 'Bahadurgarh Market'],
    },
    'Uttar Pradesh': {
        'Lucknow': ['Lucknow Market Yard', 'Malihabad APMC', 'Mohanlalganj Market'],
        'Kanpur': ['Kanpur Market Yard', 'Kalyanpur APMC', 'Unnao Market'],
        'Agra': ['Agra Market Yard', 'Fatehabad APMC', 'Kiraoli Market'],
        'Varanasi': ['Varanasi Market Yard', 'Chandauli APMC', 'Mughal Sarai Market'],
        'Meerut': ['Meerut Market Yard', 'Mawana APMC', 'Sardhana Market'],
        'Allahabad': ['Allahabad Market Yard', 'Phulpur APMC', 'Soraon Market'],
    },
    'Madhya Pradesh': {
        'Indore': ['Indore Market Yard', 'Mhow APMC', 'Sanwer Market'],
        'Bhopal': ['Bhopal Market Yard', 'Sehore APMC', 'Raisen Market'],
        'Jabalpur': ['Jabalpur Market Yard', 'Katni APMC', 'Sihora Market'],
        'Gwalior': ['Gwalior Market Yard', 'Morena APMC', 'Bhind Market'],
        'Ujjain': ['Ujjain Market Yard', 'Nagda APMC', 'Mahidpur Market'],
    },
    'Rajasthan': {
        'Jaipur': ['Jaipur Market Yard', 'Sanganer APMC', 'Chomu Market'],
        'Jodhpur': ['Jodhpur Market Yard', 'Phalodi APMC', 'Bilara Market'],
        'Kota': ['Kota Market Yard', 'Bundi APMC', 'Jhalawar Market'],
        'Ajmer': ['Ajmer Market Yard', 'Kishangarh APMC', 'Beawar Market'],
        'Udaipur': ['Udaipur Market Yard', 'Mavli APMC', 'Salumbar Market'],
    },
    'West Bengal': {
        'Kolkata': ['Posta Market', 'Sealdah Market', 'Mechua Market'],
        'Howrah': ['Howrah Market Yard', 'Uluberia APMC', 'Bagnan Market'],
        'Siliguri': ['Siliguri Market Yard', 'Jalpaiguri APMC', 'Cooch Behar Market'],
        'Durgapur': ['Durgapur Market Yard', 'Asansol APMC', 'Raniganj Market'],
    },
    'Bihar': {
        'Patna': ['Patna Market Yard', 'Danapur APMC', 'Fatuha Market'],
        'Gaya': ['Gaya Market Yard', 'Bodh Gaya APMC', 'Tekari Market'],
        'Bhagalpur': ['Bhagalpur Market Yard', 'Kahalgaon APMC', 'Naugachhia Market'],
        'Muzaffarpur': ['Muzaffarpur Market Yard', 'Sitamarhi APMC', 'Sheohar Market'],
    },
    'Odisha': {
        'Bhubaneswar': ['Bhubaneswar Market Yard', 'Cuttack APMC', 'Khordha Market'],
        'Berhampur': ['Berhampur Market Yard', 'Gopalpur APMC', 'Chhatrapur Market'],
        'Rourkela': ['Rourkela Market Yard', 'Sundargarh APMC', 'Rajgangpur Market'],
    },
    'Kerala': {
        'Thiruvananthapuram': ['Thiruvananthapuram Market', 'Neyyattinkara APMC', 'Attingal Market'],
        'Kochi': ['Kochi Market Yard', 'Ernakulam APMC', 'Aluva Market'],
        'Kozhikode': ['Kozhikode Market Yard', 'Vadakara APMC', 'Koyilandy Market'],
        'Thrissur': ['Thrissur Market Yard', 'Chalakudy APMC', 'Irinjalakuda Market'],
    },
    'Assam': {
        'Guwahati': ['Guwahati Market Yard', 'Beltola APMC', 'Jalukbari Market'],
        'Dibrugarh': ['Dibrugarh Market Yard', 'Tinsukia APMC', 'Margherita Market'],
        'Silchar': ['Silchar Market Yard', 'Cachar APMC', 'Hailakandi Market'],
    },
    'Chhattisgarh': {
        'Raipur': ['Raipur Market Yard', 'Durg APMC', 'Bhilai Market'],
        'Bilaspur': ['Bilaspur Market Yard', 'Korba APMC', 'Champa Market'],
    },
    'Jharkhand': {
        'Ranchi': ['Ranchi Market Yard', 'Khunti APMC', 'Bundu Market'],
        'Jamshedpur': ['Jamshedpur Market Yard', 'Seraikela APMC', 'Chaibasa Market'],
        'Dhanbad': ['Dhanbad Market Yard', 'Jharia APMC', 'Sindri Market'],
    },
    'Uttarakhand': {
        'Dehradun': ['Dehradun Market Yard', 'Rishikesh APMC', 'Vikasnagar Market'],
        'Haridwar': ['Haridwar Market Yard', 'Roorkee APMC', 'Laksar Market'],
    },
    'Himachal Pradesh': {
        'Shimla': ['Shimla Market Yard', 'Solan APMC', 'Theog Market'],
        'Mandi': ['Mandi Market Yard', 'Kullu APMC', 'Sundernagar Market'],
    },
    'Goa': {
        'Panaji': ['Panaji Market Yard', 'Margao APMC', 'Mapusa Market'],
    },
}

// Helper Functions
export function getAllStates(): string[] {
    return INDIAN_STATES.map(s => s.name).sort()
}

export function getDistrictsForState(state: string): string[] {
    const districts = STATE_DISTRICTS_MARKETS[state]
    if (!districts) return []
    return Object.keys(districts).sort()
}

export function getMarketsForDistrict(state: string, district: string): string[] {
    const districts = STATE_DISTRICTS_MARKETS[state]
    if (!districts) return []
    const markets = districts[district]
    if (!markets) return []
    return markets.sort()
}

export function getAllMarkets(): Market[] {
    const markets: Market[] = []
    Object.entries(STATE_DISTRICTS_MARKETS).forEach(([state, districts]) => {
        Object.entries(districts).forEach(([district, marketList]) => {
            marketList.forEach(marketName => {
                markets.push({ name: marketName, district, state })
            })
        })
    })
    return markets
}
