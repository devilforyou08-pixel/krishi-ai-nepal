export interface DistrictData {
  nameNp: string;
  nameEn: string;
  lat: number;
  lon: number;
}

export interface ProvinceData {
  id: string;
  nameNp: string;
  nameEn: string;
  districts: DistrictData[];
}

export const ALL_77_DISTRICTS_BY_PROVINCE: ProvinceData[] = [
  {
    id: "p1",
    nameNp: "कोशी प्रदेश (Koshi Province)",
    nameEn: "Koshi Province",
    districts: [
      { nameNp: "भोजपुर (Bhojpur)", nameEn: "Bhojpur", lat: 27.17, lon: 87.05 },
      { nameNp: "धनकुटा (Dhankuta)", nameEn: "Dhankuta", lat: 26.98, lon: 87.33 },
      { nameNp: "इलाम (Ilam)", nameEn: "Ilam", lat: 26.91, lon: 87.92 },
      { nameNp: "झापा (Jhapa)", nameEn: "Jhapa", lat: 26.63, lon: 87.89 },
      { nameNp: "खोटाङ (Khotang)", nameEn: "Khotang", lat: 27.20, lon: 86.83 },
      { nameNp: "मोरङ (Morang)", nameEn: "Morang", lat: 26.65, lon: 87.42 },
      { nameNp: "ओखलढुङ्गा (Okhaldhunga)", nameEn: "Okhaldhunga", lat: 27.31, lon: 86.50 },
      { nameNp: "पाँचथर (Panchthar)", nameEn: "Panchthar", lat: 27.15, lon: 87.83 },
      { nameNp: "संखुवासभा (Sankhuwasabha)", nameEn: "Sankhuwasabha", lat: 27.58, lon: 87.22 },
      { nameNp: "सोलुखुम्बु (Solukhumbu)", nameEn: "Solukhumbu", lat: 27.81, lon: 86.72 },
      { nameNp: "सुनसरी (Sunsari)", nameEn: "Sunsari", lat: 26.61, lon: 87.16 },
      { nameNp: "ताप्लेजुङ (Taplejung)", nameEn: "Taplejung", lat: 27.35, lon: 87.67 },
      { nameNp: "तेह्रथुम (Terhathum)", nameEn: "Terhathum", lat: 27.13, lon: 87.55 },
      { nameNp: "उदयपुर (Udayapur)", nameEn: "Udayapur", lat: 26.90, lon: 86.52 }
    ]
  },
  {
    id: "p2",
    nameNp: "मधेश प्रदेश (Madhesh Province)",
    nameEn: "Madhesh Province",
    districts: [
      { nameNp: "बारा (Bara)", nameEn: "Bara", lat: 27.00, lon: 85.03 },
      { nameNp: "धनुषा (Dhanusha)", nameEn: "Dhanusha", lat: 26.73, lon: 85.92 },
      { nameNp: "महोत्तरी (Mahottari)", nameEn: "Mahottari", lat: 26.83, lon: 85.80 },
      { nameNp: "पर्सा (Parsa)", nameEn: "Parsa", lat: 27.00, lon: 84.87 },
      { nameNp: "रौतहट (Rautahat)", nameEn: "Rautahat", lat: 26.90, lon: 85.33 },
      { nameNp: "सप्तरी (Saptari)", nameEn: "Saptari", lat: 26.60, lon: 86.75 },
      { nameNp: "सर्लाही (Sarlahi)", nameEn: "Sarlahi", lat: 26.97, lon: 85.57 },
      { nameNp: "सिरहा (Siraha)", nameEn: "Siraha", lat: 26.65, lon: 86.20 }
    ]
  },
  {
    id: "p3",
    nameNp: "बागमती प्रदेश (Bagmati Province)",
    nameEn: "Bagmati Province",
    districts: [
      { nameNp: "भक्तपुर (Bhaktapur)", nameEn: "Bhaktapur", lat: 27.67, lon: 85.42 },
      { nameNp: "चितवन (Chitwan)", nameEn: "Chitwan", lat: 27.68, lon: 84.43 },
      { nameNp: "धादिङ (Dhading)", nameEn: "Dhading", lat: 27.87, lon: 84.90 },
      { nameNp: "दोलखा (Dolakha)", nameEn: "Dolakha", lat: 27.77, lon: 86.17 },
      { nameNp: "काठमाडौं (Kathmandu)", nameEn: "Kathmandu", lat: 27.717, lon: 85.324 },
      { nameNp: "काभ्रेपलाञ्चोक (Kavrepalanchok)", nameEn: "Kavrepalanchok", lat: 27.62, lon: 85.55 },
      { nameNp: "ललितपुर (Lalitpur)", nameEn: "Lalitpur", lat: 27.67, lon: 85.32 },
      { nameNp: "मकवानपुर (Makwanpur)", nameEn: "Makwanpur", lat: 27.42, lon: 85.03 },
      { nameNp: "नुवाकोट (Nuwakot)", nameEn: "Nuwakot", lat: 27.91, lon: 85.16 },
      { nameNp: "रामेछाप (Ramechhap)", nameEn: "Ramechhap", lat: 27.33, lon: 86.08 },
      { nameNp: "रसुवा (Rasuwa)", nameEn: "Rasuwa", lat: 28.11, lon: 85.29 },
      { nameNp: "सिन्धुली (Sindhuli)", nameEn: "Sindhuli", lat: 27.25, lon: 85.97 },
      { nameNp: "सिन्धुपाल्चोक (Sindhupalchok)", nameEn: "Sindhupalchok", lat: 27.80, lon: 85.70 }
    ]
  },
  {
    id: "p4",
    nameNp: "गण्डकी प्रदेश (Gandaki Province)",
    nameEn: "Gandaki Province",
    districts: [
      { nameNp: "बागलुङ (Baglung)", nameEn: "Baglung", lat: 28.27, lon: 83.60 },
      { nameNp: "गोरखा (Gorkha)", nameEn: "Gorkha", lat: 28.00, lon: 84.63 },
      { nameNp: "कास्की (Kaski)", nameEn: "Kaski", lat: 28.209, lon: 83.985 },
      { nameNp: "लम्जुङ (Lamjung)", nameEn: "Lamjung", lat: 28.23, lon: 84.41 },
      { nameNp: "मनाङ (Manang)", nameEn: "Manang", lat: 28.60, lon: 84.15 },
      { nameNp: "मुस्ताङ (Mustang)", nameEn: "Mustang", lat: 28.80, lon: 83.80 },
      { nameNp: "म्याग्दी (Myagdi)", nameEn: "Myagdi", lat: 28.35, lon: 83.56 },
      { nameNp: "नवलपुर (Nawalpur)", nameEn: "Nawalpur", lat: 27.63, lon: 84.12 },
      { nameNp: "पर्वत (Parbat)", nameEn: "Parbat", lat: 28.22, lon: 83.67 },
      { nameNp: "स्याङ्जा (Syangja)", nameEn: "Syangja", lat: 28.10, lon: 83.87 },
      { nameNp: "तनहुँ (Tanahun)", nameEn: "Tanahun", lat: 27.92, lon: 84.28 }
    ]
  },
  {
    id: "p5",
    nameNp: "लुम्बिनी प्रदेश (Lumbini Province)",
    nameEn: "Lumbini Province",
    districts: [
      { nameNp: "अर्घाखाँची (Arghakhanchi)", nameEn: "Arghakhanchi", lat: 27.95, lon: 83.08 },
      { nameNp: "बाँके (Banke)", nameEn: "Banke", lat: 28.05, lon: 81.62 },
      { nameNp: "बर्दिया (Bardiya)", nameEn: "Bardiya", lat: 28.30, lon: 81.35 },
      { nameNp: "दाङ (Dang)", nameEn: "Dang", lat: 28.03, lon: 82.30 },
      { nameNp: "गुल्मी (Gulmi)", nameEn: "Gulmi", lat: 28.08, lon: 83.25 },
      { nameNp: "कपिलवस्तु (Kapilvastu)", nameEn: "Kapilvastu", lat: 27.55, lon: 83.05 },
      { nameNp: "नवलपरासी पश्चिम (Nawalparasi West)", nameEn: "Nawalparasi West", lat: 27.53, lon: 83.67 },
      { nameNp: "पाल्पा (Palpa)", nameEn: "Palpa", lat: 27.87, lon: 83.55 },
      { nameNp: "प्युठान (Pyuthan)", nameEn: "Pyuthan", lat: 28.10, lon: 82.87 },
      { nameNp: "रोल्पा (Rolpa)", nameEn: "Rolpa", lat: 28.30, lon: 82.63 },
      { nameNp: "पूर्वी रुकुम (Rukum East)", nameEn: "Rukum East", lat: 28.60, lon: 82.63 },
      { nameNp: "रुपन्देही (Rupandehi)", nameEn: "Rupandehi", lat: 27.50, lon: 83.45 }
    ]
  },
  {
    id: "p6",
    nameNp: "कर्णाली प्रदेश (Karnali Province)",
    nameEn: "Karnali Province",
    districts: [
      { nameNp: "दैलेख (Dailekh)", nameEn: "Dailekh", lat: 28.85, lon: 81.70 },
      { nameNp: "डोल्पा (Dolpa)", nameEn: "Dolpa", lat: 29.00, lon: 82.90 },
      { nameNp: "हुम्ला (Humla)", nameEn: "Humla", lat: 29.97, lon: 81.82 },
      { nameNp: "जाजरकोट (Jajarkot)", nameEn: "Jajarkot", lat: 28.70, lon: 82.20 },
      { nameNp: "जुम्ला (Jumla)", nameEn: "Jumla", lat: 29.27, lon: 82.18 },
      { nameNp: "कालीकोट (Kalikot)", nameEn: "Kalikot", lat: 29.15, lon: 81.80 },
      { nameNp: "मुगु (Mugu)", nameEn: "Mugu", lat: 29.50, lon: 82.17 },
      { nameNp: "पश्चिम रुकुम (Rukum West)", nameEn: "Rukum West", lat: 28.63, lon: 82.47 },
      { nameNp: "सल्यान (Salyan)", nameEn: "Salyan", lat: 28.38, lon: 82.15 },
      { nameNp: "सुर्खेत (Surkhet)", nameEn: "Surkhet", lat: 28.60, lon: 81.60 }
    ]
  },
  {
    id: "p7",
    nameNp: "सुदूरपश्चिम प्रदेश (Sudurpashchim Province)",
    nameEn: "Sudurpashchim Province",
    districts: [
      { nameNp: "अछाम (Achham)", nameEn: "Achham", lat: 29.11, lon: 81.30 },
      { nameNp: "बैतडी (Baitadi)", nameEn: "Baitadi", lat: 29.53, lon: 80.55 },
      { nameNp: "बझाङ (Bajhang)", nameEn: "Bajhang", lat: 29.55, lon: 81.20 },
      { nameNp: "बाजुरा (Bajura)", nameEn: "Bajura", lat: 29.50, lon: 81.55 },
      { nameNp: "डडेलधुरा (Dadeldhura)", nameEn: "Dadeldhura", lat: 29.30, lon: 80.58 },
      { nameNp: "दार्चुला (Darchula)", nameEn: "Darchula", lat: 29.85, lon: 80.53 },
      { nameNp: "डोटी (Doti)", nameEn: "Doti", lat: 29.26, lon: 80.95 },
      { nameNp: "कैलाली (Kailali)", nameEn: "Kailali", lat: 28.70, lon: 80.60 },
      { nameNp: "कञ्चनपुर (Kanchanpur)", nameEn: "Kanchanpur", lat: 28.97, lon: 80.18 }
    ]
  }
];

export const NEPAL_PROVINCES = ALL_77_DISTRICTS_BY_PROVINCE;

export function getTotalDistrictCount(): number {
  return ALL_77_DISTRICTS_BY_PROVINCE.reduce((sum, prov) => sum + prov.districts.length, 0);
}

export function findDistrictByName(nameNpOrEn: string): DistrictData | undefined {
  for (const prov of ALL_77_DISTRICTS_BY_PROVINCE) {
    const match = prov.districts.find(
      (d) => d.nameNp.includes(nameNpOrEn) || d.nameEn.toLowerCase() === nameNpOrEn.toLowerCase()
    );
    if (match) return match;
  }
  return undefined;
}
