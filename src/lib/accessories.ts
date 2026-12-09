export interface AccessoryItem {
  slug: string;
  image: string;
  nameEn: string;
  nameHi: string;
  badgeEn: string;
  badgeHi: string;
  summaryEn: string;
  summaryHi: string;
  featuresEn: string[];
  featuresHi: string[];
  brandsNoteEn: string;
  brandsNoteHi: string;
}

export const MOBILE_ACCESSORIES: AccessoryItem[] = [
  {
    slug: "mobile-covers",
    image: "/images/accessories/covers.jpg",
    nameEn: "Mobile Phone Covers & Cases",
    nameHi: "मोबाइल फोन कवर एवं केस",
    badgeEn: "All Models",
    badgeHi: "सभी मॉडल",
    summaryEn:
      "Stylish and durable back covers including soft silicone, transparent shockproof bumper, leather-finish, matte armor and camera-protection cases.",
    summaryHi:
      "स्टाइलिश और मज़बूत बैक कवर — सॉफ्ट सिलिकॉन, पारदर्शी शॉकप्रूफ बंपर, लेदर-फिनिश, मैट आर्मर और कैमरा-प्रोटेक्शन केस उपलब्ध।",
    featuresEn: [
      "Soft silicone, matte & leather-finish covers",
      "Crystal-clear & shockproof corner-bumper cases",
      "Raised camera lip & exact button cutouts",
    ],
    featuresHi: [
      "सॉफ्ट सिलिकॉन, मैट और लेदर-फिनिश कवर",
      "क्रिस्टल-क्लियर और शॉकप्रूफ कॉर्नर-बंपर केस",
      "कैमरा सुरक्षा किनारा और सटीक बटन कटआउट",
    ],
    brandsNoteEn: "iPhone, Samsung, Redmi, Vivo, Oppo, Realme, OnePlus & more",
    brandsNoteHi: "iPhone, Samsung, Redmi, Vivo, Oppo, Realme, OnePlus व अन्य",
  },
  {
    slug: "mobile-skins",
    image: "/images/accessories/skins.jpg",
    nameEn: "Mobile Skins & Back Wraps",
    nameHi: "मोबाइल स्किन एवं बैक रैप",
    badgeEn: "Custom Fit",
    badgeHi: "कस्टम फिट",
    summaryEn:
      "Scratch-resistant back skins and textured vinyl wraps in carbon-fiber, brushed metallic, geometric matte, leather and wood-grain finishes — cleanly applied at the counter.",
    summaryHi:
      "स्क्रैच-प्रतिरोधी बैक स्किन और टेक्सचर्ड रैप — कार्बन-फाइबर, ब्रश्ड मेटैलिक, जियोमेट्रिक मैट, लेदर और वुड-ग्रेन डिज़ाइन, काउंटर पर साफ-सुथरी फिटिंग।",
    featuresEn: [
      "Carbon-fiber, matte, brushed metal & wood textures",
      "Protects back glass from scratches & fingerprints",
      "Residue-free removal & precision edge fitting",
    ],
    featuresHi: [
      "कार्बन-फाइबर, मैट, मेटैलिक और वुड टेक्सचर",
      "बैक ग्लास को खरोंच और उंगलियों के निशान से बचाए",
      "बिना निशान हटने वाली और सटीक फिटिंग",
    ],
    brandsNoteEn: "Precision-cut for popular Android phones & iPhones",
    brandsNoteHi: "लोकप्रिय Android फोन और iPhone के लिए सटीक कट",
  },
  {
    slug: "tempered-glasses",
    image: "/images/accessories/tempered-glass.jpg",
    nameEn: "Tempered Glasses & Screen Guards",
    nameHi: "टेम्पर्ड ग्लास एवं स्क्रीन गार्ड",
    badgeEn: "9H Protection",
    badgeHi: "9H सुरक्षा",
    summaryEn:
      "HD clear 9H tempered glass, full-glue edge-to-edge glass, anti-spy privacy glass, matte gaming glass and curved UV screen protectors installed bubble-free.",
    summaryHi:
      "HD क्लियर 9H टेम्पर्ड ग्लास, फुल-ग्लू एज-टू-एज ग्लास, प्राइवेसी ग्लास, मैट गेमिंग ग्लास और कर्व्ड UV स्क्रीन प्रोटेक्टर — बिना बबल के तुरंत फिटिंग।",
    featuresEn: [
      "9H HD clear, matte gaming & privacy glass",
      "Edge-to-edge full glue & curved-display UV glass",
      "Smooth touch response & bubble-free installation",
    ],
    featuresHi: [
      "9H HD क्लियर, मैट गेमिंग और प्राइवेसी ग्लास",
      "फुल-ग्लू एज-टू-एज और कर्व्ड डिस्प्ले UV ग्लास",
      "स्मूथ टच और बिना बबल तुरंत लगवाएँ",
    ],
    brandsNoteEn: "Flat & curved screens for all top smartphone brands",
    brandsNoteHi: "सभी प्रमुख स्मार्टफोन ब्रांड के फ्लैट और कर्व्ड डिस्प्ले हेतु",
  },
  {
    slug: "earphones",
    image: "/images/accessories/earphones.jpg",
    nameEn: "Earphones, Neckbands & Earbuds",
    nameHi: "ईयरफोन, नेकबैंड एवं ईयरबड्स",
    badgeEn: "Top Brands",
    badgeHi: "टॉप ब्रांड्स",
    summaryEn:
      "Clear-sound true wireless earbuds (TWS), long-battery Bluetooth neckbands, and wired 3.5mm / Type-C earphones from all top audio brands.",
    summaryHi:
      "साफ आवाज़ वाले ट्रू वायरलेस ईयरबड्स (TWS), लंबी बैटरी वाले ब्लूटूथ नेकबैंड और वायर्ड 3.5mm / Type-C ईयरफोन — सभी टॉप ब्रांड्स उपलब्ध।",
    featuresEn: [
      "TWS wireless earbuds with charging case",
      "Bluetooth neckbands with deep bass & mic",
      "Wired 3.5mm & Type-C hands-free earphones",
    ],
    featuresHi: [
      "चार्जिंग केस के साथ TWS वायरलेस ईयरबड्स",
      "डीप बास और माइक वाले ब्लूटूथ नेकबैंड",
      "वायर्ड 3.5mm और Type-C हैंड्स-फ्री ईयरफोन",
    ],
    brandsNoteEn: "boAt, JBL, Sony, OnePlus, Realme, Samsung, Noise, Boult & Mi",
    brandsNoteHi: "boAt, JBL, Sony, OnePlus, Realme, Samsung, Noise, Boult व Mi",
  },
  {
    slug: "chargers",
    image: "/images/accessories/chargers.jpg",
    nameEn: "Chargers, Adapters & Data Cables",
    nameHi: "चार्जर, एडॉप्टर एवं डेटा केबल",
    badgeEn: "Fast Charging",
    badgeHi: "फास्ट चार्जिंग",
    summaryEn:
      "Safe fast-charging wall adapters, multi-port PD/QC chargers, car chargers and heavy-duty braided USB Type-C, Lightning and Micro-USB cables.",
    summaryHi:
      "सुरक्षित फास्ट-चार्जिंग वॉल एडॉप्टर, मल्टी-पोर्ट PD/QC चार्जर, कार चार्जर और मज़बूत ब्रेडेड USB Type-C, Lightning व Micro-USB डेटा केबल।",
    featuresEn: [
      "Fast-charge Type-C PD, QC, VOOC & Dash adapters",
      "Durable braided Type-C, Lightning & Micro-USB cables",
      "Safe voltage protection for long battery life",
    ],
    featuresHi: [
      "फास्ट-चार्ज Type-C PD, QC, VOOC व Dash एडॉप्टर",
      "टिकाऊ ब्रेडेड Type-C, Lightning व Micro-USB केबल",
      "बैटरी की लंबी उम्र हेतु सुरक्षित वोल्टेज सुरक्षा",
    ],
    brandsNoteEn: "Samsung, Apple, Mi, OnePlus, Realme, Ambrane, Portronics & ERD",
    brandsNoteHi: "Samsung, Apple, Mi, OnePlus, Realme, Ambrane, Portronics व ERD",
  },
  {
    slug: "speakers",
    image: "/images/accessories/speakers.jpg",
    nameEn: "Bluetooth Speakers & Audio",
    nameHi: "ब्लूटूथ स्पीकर एवं ऑडियो",
    badgeEn: "Portable Sound",
    badgeHi: "पोर्टेबल साउंड",
    summaryEn:
      "Portable wireless Bluetooth speakers, rugged outdoor mini speakers, pocket speakers and mini soundbars with rich bass, USB/TF support and long playback.",
    summaryHi:
      "पोर्टेबल वायरलेस ब्लूटूथ स्पीकर, रग्ड आउटडोर मिनी स्पीकर, पॉकेट स्पीकर और मिनी साउंडबार — शानदार बास, USB/TF सपोर्ट और लंबा बैकअप।",
    featuresEn: [
      "Compact pocket & portable Bluetooth speakers",
      "Rich bass outdoor & home wireless speakers",
      "Bluetooth, AUX, USB & memory card playback",
    ],
    featuresHi: [
      "कॉम्पैक्ट पॉकेट और पोर्टेबल ब्लूटूथ स्पीकर",
      "शानदार बास वाले आउटडोर और होम स्पीकर",
      "ब्लूटूथ, AUX, USB और मेमोरी कार्ड प्लेबैक",
    ],
    brandsNoteEn: "JBL, boAt, Sony, Zebronics, Portronics, Mi, Philips & U&i",
    brandsNoteHi: "JBL, boAt, Sony, Zebronics, Portronics, Mi, Philips व U&i",
  },
];

export const TOP_AUDIO_BRANDS = [
  "boAt",
  "JBL",
  "Sony",
  "OnePlus",
  "Realme",
  "Samsung",
  "Apple",
  "Noise",
  "Boult",
  "Mi / Xiaomi",
  "Zebronics",
  "Portronics",
  "Philips",
  "U&i",
  "KDM",
];

export const TOP_POWER_BRANDS = [
  "Samsung",
  "Apple",
  "Mi / Xiaomi",
  "OnePlus",
  "Realme",
  "Oppo",
  "Vivo",
  "Ambrane",
  "Portronics",
  "Anker",
  "ERD",
  "KDM",
];

export const TOP_PHONE_BRANDS = [
  "Apple (iPhone)",
  "Samsung",
  "Xiaomi / Redmi",
  "Vivo",
  "Oppo",
  "Realme",
  "OnePlus",
  "Poco",
  "Motorola",
  "Nothing",
  "Google Pixel",
  "Infinix",
  "Tecno",
  "Lava",
  "Honor",
  "Nokia (HMD)",
];
