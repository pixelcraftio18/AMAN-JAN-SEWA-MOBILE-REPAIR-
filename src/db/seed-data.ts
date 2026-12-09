import type { GuideItem } from "@/lib/types";
import { todayISO } from "@/lib/utils";

export interface SeedGuide {
  slug: string;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  eligibilityEn: string[];
  eligibilityHi: string[];
  documentsEn: GuideItem[];
  documentsHi: GuideItem[];
  instructionsEn: string[];
  instructionsHi: string[];
  warningsEn: string[];
  warningsHi: string[];
  officialLinks: string[];
  sortOrder: number;
}

const verified = todayISO();

export const SEED_SERVICES = [
  // Mobile repairing
  { slug: "display-replacement", category: "mobile", nameEn: "Display / Screen Replacement", nameHi: "डिस्प्ले / स्क्रीन बदलना", summaryEn: "Cracked, flickering or blank screens replaced and calibrated.", summaryHi: "टूटी, झिलमिलाती या बंद स्क्रीन बदलना और कैलिब्रेट करना।", icon: "Smartphone", price: 899, priceNoteEn: "Starting price — depends on model and panel quality", priceNoteHi: "शुरुआती कीमत — मॉडल और पैनल की गुणवत्ता पर निर्भर", featured: true, sortOrder: 1 },
  { slug: "battery-replacement", category: "mobile", nameEn: "Battery Replacement", nameHi: "बैटरी बदलना", summaryEn: "Draining, swelling or sudden shutdown issues fixed with quality cells.", summaryHi: "जल्दी खत्म होती, फूली या अचानक बंद होने वाली बैटरी बदलना।", icon: "BatteryCharging", price: 499, priceNoteEn: "Starting price — depends on model", priceNoteHi: "शुरुआती कीमत — मॉडल पर निर्भर", featured: true, sortOrder: 2 },
  { slug: "charging-issues", category: "mobile", nameEn: "Charging Issues", nameHi: "चार्जिंग की समस्या", summaryEn: "Charging port cleaning, repair or replacement for slow and no charging.", summaryHi: "धीमी या न होने वाली चार्जिंग के लिए पोर्ट सफाई, मरम्मत या बदलाव।", icon: "Plug", price: 399, priceNoteEn: "Starting price — port replacement may cost more", priceNoteHi: "शुरुआती कीमत — पोर्ट बदलने पर अधिक लग सकता है", featured: true, sortOrder: 3 },
  { slug: "software-issues", category: "mobile", nameEn: "Software Issues", nameHi: "सॉफ्टवेयर की समस्या", summaryEn: "Hanging, software updates, virus removal, reset and data backup.", summaryHi: "हैंग होना, सॉफ्टवेयर अपडेट, वायरस हटाना, रीसेट और डेटा बैकअप।", icon: "Settings2", price: 199, priceNoteEn: "Starting price", priceNoteHi: "शुरुआती कीमत", featured: true, sortOrder: 4 },
  { slug: "water-damage", category: "mobile", nameEn: "Water Damage Repair", nameHi: "पानी लगने की मरम्मत", summaryEn: "Cleaning, drying and component-level repair after liquid damage.", summaryHi: "पानी लगने के बाद सफाई, सुखाना और कंपोनेंट स्तर की मरम्मत।", icon: "Droplets", price: 499, priceNoteEn: "Diagnosis first — quote after inspection", priceNoteHi: "पहले जाँच — जाँच के बाद कीमत", featured: false, sortOrder: 5 },
  { slug: "camera-repair", category: "mobile", nameEn: "Camera Repair", nameHi: "कैमरा मरम्मत", summaryEn: "Blurry focus, black screen or cracked camera glass fixed.", summaryHi: "धुंधला फोकस, काली स्क्रीन या टूटा कैमरा ग्लास ठीक करना।", icon: "Camera", price: 599, priceNoteEn: "Starting price — depends on model", priceNoteHi: "शुरुआती कीमत — मॉडल पर निर्भर", featured: false, sortOrder: 6 },
  { slug: "speaker-mic", category: "mobile", nameEn: "Speaker & Mic", nameHi: "स्पीकर और माइक", summaryEn: "Low sound, crackling or mic not working during calls.", summaryHi: "कम आवाज़, फटी आवाज़ या कॉल में माइक न चलना।", icon: "Volume2", price: 349, priceNoteEn: "Starting price", priceNoteHi: "शुरुआती कीमत", featured: false, sortOrder: 7 },
  { slug: "network-issue", category: "mobile", nameEn: "Network & SIM Issues", nameHi: "नेटवर्क और SIM की समस्या", summaryEn: "No signal, SIM not detected or Wi-Fi connectivity faults.", summaryHi: "सिग्नल न आना, SIM न पहचाना जाना या Wi-Fi की खराबी।", icon: "Signal", price: 299, priceNoteEn: "Starting price", priceNoteHi: "शुरुआती कीमत", featured: false, sortOrder: 8 },
  { slug: "body-back-panel", category: "mobile", nameEn: "Back Panel & Body", nameHi: "बैक पैनल और बॉडी", summaryEn: "Broken back glass, frame and body parts replaced.", summaryHi: "टूटा बैक ग्लास, फ्रेम और बॉडी पार्ट्स बदलना।", icon: "Layers", price: 299, priceNoteEn: "Starting price", priceNoteHi: "शुरुआती कीमत", featured: false, sortOrder: 9 },
  { slug: "data-backup", category: "mobile", nameEn: "Data Backup & Transfer", nameHi: "डेटा बैकअप और ट्रांसफर", summaryEn: "Contacts, photos and files moved safely to a new phone.", summaryHi: "संपर्क, फ़ोटो और फ़ाइलें सुरक्षित रूप से नए फ़ोन में।", icon: "HardDrive", price: 149, priceNoteEn: "Starting price", priceNoteHi: "शुरुआती कीमत", featured: false, sortOrder: 10 },
  { slug: "overheating", category: "mobile", nameEn: "Overheating", nameHi: "गर्म होना", summaryEn: "Diagnosis of heating, battery drain and performance throttling.", summaryHi: "गर्म होने, बैटरी खत्म होने और धीमे होने की जाँच।", icon: "Thermometer", price: 249, priceNoteEn: "Diagnosis fee adjusted in repair", priceNoteHi: "जाँच शुल्क मरम्मत में समायोजित", featured: false, sortOrder: 11 },
  // Jan Seva Kendra / digital services
  { slug: "pan-card-application", category: "digital", nameEn: "PAN Card Application Assistance", nameHi: "पैन कार्ड आवेदन सहायता", summaryEn: "Form 49A preparation, document check and submission on Protean/UTIITSL.", summaryHi: "फॉर्म 49A तैयार करना, दस्तावेज़ जाँच और Protean/UTIITSL पर जमा।", icon: "CreditCard", price: 149, priceNoteEn: "Assistance fee; government fee extra", priceNoteHi: "सहायता शुल्क; सरकारी शुल्क अलग", featured: true, sortOrder: 20 },
  { slug: "pan-correction", category: "digital", nameEn: "PAN Correction / Reprint", nameHi: "पैन सुधार / पुनः प्रिंट", summaryEn: "Name, DOB, photo or address correction and card reprint requests.", summaryHi: "नाम, जन्म तिथि, फोटो या पता सुधार और कार्ड पुनः प्रिंट।", icon: "FilePenLine", price: 199, priceNoteEn: "Assistance fee; government fee extra", priceNoteHi: "सहायता शुल्क; सरकारी शुल्क अलग", featured: true, sortOrder: 21 },
  { slug: "aadhaar-services", category: "digital", nameEn: "Aadhaar-related Assistance", nameHi: "आधार संबंधी सहायता", summaryEn: "e-Aadhaar download, appointment guidance and update assistance within UIDAI rules.", summaryHi: "e-आधार डाउनलोड, अपॉइंटमेंट मार्गदर्शन और UIDAI नियमों में अपडेट सहायता।", icon: "Fingerprint", price: 99, priceNoteEn: "Assistance fee; UIDAI fee (if any) extra", priceNoteHi: "सहायता शुल्क; UIDAI शुल्क (यदि हो) अलग", featured: true, sortOrder: 22 },
  { slug: "income-certificate", category: "digital", nameEn: "Income Certificate (UP eDistrict)", nameHi: "आय प्रमाण पत्र (यूपी ई-डिस्ट्रिक्ट)", summaryEn: "Application, self-declaration and document upload on eSathi/eDistrict.", summaryHi: "eSathi/ई-डिस्ट्रिक्ट पर आवेदन, स्व-घोषणा और दस्तावेज़ अपलोड।", icon: "ReceiptIndianRupee", price: 49, priceNoteEn: "Assistance fee; portal user charges extra", priceNoteHi: "सहायता शुल्क; पोर्टल शुल्क अलग", featured: true, sortOrder: 23 },
  { slug: "caste-certificate", category: "digital", nameEn: "Caste Certificate (UP eDistrict)", nameHi: "जाति प्रमाण पत्र (यूपी ई-डिस्ट्रिक्ट)", summaryEn: "SC/ST/OBC certificate application with checklist and uploads.", summaryHi: "अनुसूचित जाति/जनजाति/अन्य पिछड़ा वर्ग प्रमाण पत्र आवेदन।", icon: "ScrollText", price: 49, priceNoteEn: "Assistance fee; portal user charges extra", priceNoteHi: "सहायता शुल्क; पोर्टल शुल्क अलग", featured: true, sortOrder: 24 },
  { slug: "domicile-certificate", category: "digital", nameEn: "Domicile Certificate (UP eDistrict)", nameHi: "निवास प्रमाण पत्र (यूपी ई-डिस्ट्रिक्ट)", summaryEn: "Residence / domicile certificate application and tracking.", summaryHi: "निवास प्रमाण पत्र आवेदन और ट्रैकिंग।", icon: "Home", price: 49, priceNoteEn: "Assistance fee; portal user charges extra", priceNoteHi: "सहायता शुल्क; पोर्टल शुल्क अलग", featured: true, sortOrder: 25 },
  { slug: "government-forms", category: "digital", nameEn: "Government Forms & eDistrict Services", nameHi: "सरकारी फॉर्म और ई-डिस्ट्रिक्ट सेवाएँ", summaryEn: "Birth/death certificate, character, pension and other online forms.", summaryHi: "जन्म/मृत्यु प्रमाण पत्र, चरित्र, पेंशन और अन्य ऑनलाइन फॉर्म।", icon: "FileText", price: 29, priceNoteEn: "Per form; government fee extra", priceNoteHi: "प्रति फॉर्म; सरकारी शुल्क अलग", featured: false, sortOrder: 26 },
  { slug: "voter-services", category: "digital", nameEn: "Voter ID Services (Form 6/7/8)", nameHi: "मतदाता सेवाएँ (फॉर्म 6/7/8)", summaryEn: "New voter registration, correction and shifting on voters.eci.gov.in.", summaryHi: "voters.eci.gov.in पर नया मतदाता पंजीकरण, सुधार और स्थानांतरण।", icon: "Vote", price: 29, priceNoteEn: "Assistance fee; ECI registration is free", priceNoteHi: "सहायता शुल्क; ECI पंजीकरण निःशुल्क है", featured: true, sortOrder: 27 },
  { slug: "passport-assistance", category: "digital", nameEn: "Passport Application Assistance", nameHi: "पासपोर्ट आवेदन सहायता", summaryEn: "Passport Seva form filling, document check and appointment booking.", summaryHi: "पासपोर्ट सेवा फॉर्म भरना, दस्तावेज़ जाँच और अपॉइंटमेंट।", icon: "Globe", price: 199, priceNoteEn: "Assistance fee; passport fee paid on portal", priceNoteHi: "सहायता शुल्क; पासपोर्ट शुल्क पोर्टल पर", featured: true, sortOrder: 28 },
  { slug: "scheme-applications", category: "digital", nameEn: "Scheme & Scholarship Applications", nameHi: "योजना और छात्रवृत्ति आवेदन", summaryEn: "UP scholarship, pension, ration card and other scheme applications.", summaryHi: "यूपी छात्रवृत्ति, पेंशन, राशन कार्ड और अन्य योजना आवेदन।", icon: "GraduationCap", price: 29, priceNoteEn: "Per application", priceNoteHi: "प्रति आवेदन", featured: false, sortOrder: 29 },
  { slug: "bw-photocopy", category: "digital", nameEn: "Black & White Photocopy & Printout", nameHi: "ब्लैक-एंड-व्हाइट फोटोकॉपी एवं प्रिंटआउट", summaryEn: "Fast, crisp single-sided and double-sided black-and-white photocopy (Xerox) and document printouts for forms, IDs and notes.", summaryHi: "फॉर्म, आईडी और नोट्स के लिए तेज़ व साफ सिंगल और डबल-साइड ब्लैक-एंड-व्हाइट फोटोकॉपी (ज़ेरॉक्स) एवं प्रिंटआउट।", icon: "Printer", price: null, priceNoteEn: "Available daily at the counter", priceNoteHi: "प्रतिदिन काउंटर पर उपलब्ध", featured: false, sortOrder: 30 },
  { slug: "colour-photocopy", category: "digital", nameEn: "Colour Photocopy & Printout", nameHi: "कलर (रंगीन) फोटोकॉपी एवं प्रिंटआउट", summaryEn: "High-quality coloured photocopy and colour document printing for certificates, IDs, school projects and office work.", summaryHi: "प्रमाण पत्र, आईडी, स्कूल प्रोजेक्ट और ऑफिस कार्य के लिए हाई-क्वालिटी रंगीन (कलर) फोटोकॉपी एवं प्रिंटआउट।", icon: "Palette", price: null, priceNoteEn: "Available daily at the counter", priceNoteHi: "प्रतिदिन काउंटर पर उपलब्ध", featured: false, sortOrder: 31 },
  { slug: "printing-scanning", category: "digital", nameEn: "Scanning, Lamination & Passport Photos", nameHi: "स्कैनिंग, लेमिनेशन एवं पासपोर्ट फोटो", summaryEn: "Clear PDF/JPG document scanning, certificate & ID lamination, instant passport-size photos, plus B&W and colour photocopy.", summaryHi: "साफ PDF/JPG डॉक्यूमेंट स्कैनिंग, प्रमाण पत्र व आईडी लेमिनेशन, तुरंत पासपोर्ट साइज फोटो, तथा ब्लैक-एंड-व्हाइट व रंगीन फोटोकॉपी।", icon: "FileText", price: null, priceNoteEn: "Available daily at the counter", priceNoteHi: "प्रतिदिन काउंटर पर उपलब्ध", featured: false, sortOrder: 32 },
] as const;

export const SEED_BRANDS = [
  "Apple", "Samsung", "Xiaomi / Redmi", "Vivo", "Oppo", "Realme", "OnePlus",
  "Motorola", "Lava", "Nokia (HMD)", "Honor", "Nothing", "Google Pixel", "Infinix",
  "Tecno", "Itel", "Micromax", "Other brand",
];

export const SEED_ISSUES = [
  { nameEn: "Display replacement", nameHi: "डिस्प्ले बदलना", defaultPrice: 899 },
  { nameEn: "Battery replacement", nameHi: "बैटरी बदलना", defaultPrice: 499 },
  { nameEn: "Charging issue", nameHi: "चार्जिंग की समस्या", defaultPrice: 399 },
  { nameEn: "Software issue (hang, update, virus)", nameHi: "सॉफ्टवेयर की समस्या (हैंग, अपडेट, वायरस)", defaultPrice: 199 },
  { nameEn: "Water damage", nameHi: "पानी लगना", defaultPrice: 499 },
  { nameEn: "Camera issue", nameHi: "कैमरा की समस्या", defaultPrice: 599 },
  { nameEn: "Speaker / microphone issue", nameHi: "स्पीकर / माइक की समस्या", defaultPrice: 349 },
  { nameEn: "Network / SIM issue", nameHi: "नेटवर्क / SIM की समस्या", defaultPrice: 299 },
  { nameEn: "Back panel / body damage", nameHi: "बैक पैनल / बॉडी टूटना", defaultPrice: 299 },
  { nameEn: "Overheating", nameHi: "गर्म होना", defaultPrice: 249 },
  { nameEn: "Data backup / transfer", nameHi: "डेटा बैकअप / ट्रांसफर", defaultPrice: 149 },
  { nameEn: "Other / not sure", nameHi: "अन्य / पता नहीं", defaultPrice: 0 },
];

export const SEED_LINKS = [
  { category: "edistrict", titleEn: "UP eDistrict Portal", titleHi: "यूपी ई-डिस्ट्रिक्ट पोर्टल", descriptionEn: "Apply for and track income, caste, domicile and other Revenue Department certificates in Uttar Pradesh.", descriptionHi: "उत्तर प्रदेश में आय, जाति, निवास और अन्य राजस्व विभाग प्रमाण पत्रों के लिए आवेदन और ट्रैकिंग।", url: "https://edistrict.up.gov.in/", sortOrder: 1 },
  { category: "esathi", titleEn: "UP eSathi Citizen Login", titleHi: "यूपी eSathi नागरिक लॉगिन", descriptionEn: "Citizen login for eSathi integrated certificate services (Aadhaar e-KYC required for some services).", descriptionHi: "eSathi एकीकृत प्रमाण पत्र सेवाओं के लिए नागरिक लॉगिन (कुछ सेवाओं में आधार e-KYC आवश्यक)।", url: "https://esathi.up.gov.in/citizenservices/login/login.aspx", sortOrder: 2 },
  { category: "edistrict-income", titleEn: "Income Certificate — Official Procedure & Checklist (PDF)", titleHi: "आय प्रमाण पत्र — आधिकारिक प्रक्रिया व चेकलिस्ट (PDF)", descriptionEn: "The Revenue Department's own checklist: self-declaration, residence proof, salary slip for employed applicants.", descriptionHi: "राजस्व विभाग की आधिकारिक चेकलिस्ट: स्व-घोषणा, निवास प्रमाण, नौकरीपेशा आवेदकों हेतु वेतन पर्ची।", url: "https://edistrict.up.gov.in/eDistrictup/Services/new_online_service_pdf/Income_Certificate.pdf", sortOrder: 3 },
  { category: "pan-protean", titleEn: "PAN Services — Protean (formerly NSDL)", titleHi: "पैन सेवाएँ — Protean (पूर्व में NSDL)", descriptionEn: "New PAN (Form 49A), corrections, reprint and application status.", descriptionHi: "नया पैन (फॉर्म 49A), सुधार, पुनः प्रिंट और आवेदन की स्थिति।", url: "https://tinpan.proteantech.in/services/pan/pan-index", sortOrder: 10 },
  { category: "pan-utiitsl", titleEn: "PAN Services — UTIITSL", titleHi: "पैन सेवाएँ — UTIITSL", descriptionEn: "Apply for a new PAN, corrections or e-PAN through UTI Infrastructure Technology and Services Limited.", descriptionHi: "UTIITSL के माध्यम से नया पैन, सुधार या e-PAN के लिए आवेदन।", url: "https://www.pan.utiitsl.com/", sortOrder: 11 },
  { category: "pan-docs", titleEn: "Form 49A — Official Instructions & Document List", titleHi: "फॉर्म 49A — आधिकारिक निर्देश और दस्तावेज़ सूची", descriptionEn: "Protean's instructions listing acceptable Proof of Identity, Address and Date of Birth documents.", descriptionHi: "पहचान, पता और जन्म तिथि के स्वीकार्य प्रमाण दस्तावेज़ों की Protean की आधिकारिक सूची।", url: "https://tin.tin.proteantech.in/pan/Instructions49A.html", sortOrder: 12 },
  { category: "uidai", titleEn: "UIDAI — Unique Identification Authority of India", titleHi: "UIDAI — भारतीय विशिष्ट पहचान प्राधिकरण", descriptionEn: "Official Aadhaar website: services, notifications and updates.", descriptionHi: "आधार की आधिकारिक वेबसाइट: सेवाएँ, अधिसूचनाएँ और अपडेट।", url: "https://uidai.gov.in/", sortOrder: 20 },
  { category: "uidai-docs", titleEn: "Aadhaar — List of Acceptable Documents", titleHi: "आधार — स्वीकार्य दस्तावेज़ों की सूची", descriptionEn: "UIDAI's current lists of Proof of Identity, Address, Relationship and Date of Birth documents.", descriptionHi: "पहचान, पता, संबंध और जन्म तिथि के प्रमाण हेतु UIDAI की वर्तमान सूचियाँ।", url: "https://uidai.gov.in/en/enrolment-documents", sortOrder: 21 },
  { category: "uidai-appointment", titleEn: "Book an Aadhaar Seva Kendra Appointment", titleHi: "आधार सेवा केंद्र अपॉइंटमेंट बुक करें", descriptionEn: "Official appointment booking portal for Aadhaar Seva Kendras.", descriptionHi: "आधार सेवा केंद्रों के लिए आधिकारिक अपॉइंटमेंट पोर्टल।", url: "https://bookappointment.uidai.gov.in/", sortOrder: 22 },
  { category: "uidai-locator", titleEn: "Locate an Aadhaar Enrolment Centre", titleHi: "आधार नामांकन केंद्र खोजें", descriptionEn: "Map-based locator for Aadhaar enrolment and update centres.", descriptionHi: "आधार नामांकन और अपडेट केंद्रों की नक्शा-आधारित खोज।", url: "https://bhuvan.nrsc.gov.in/aadhaar/", sortOrder: 23 },
  { category: "myaadhaar", titleEn: "My Aadhaar — Online Services", titleHi: "मेरा आधार — ऑनलाइन सेवाएँ", descriptionEn: "Download e-Aadhaar, order a PVC card and use online update services.", descriptionHi: "e-आधार डाउनलोड, PVC कार्ड ऑर्डर और ऑनलाइन अपडेट सेवाएँ।", url: "https://myaadhaar.uidai.gov.in/", sortOrder: 24 },
  { category: "voters", titleEn: "Voters' Services Portal — Election Commission of India", titleHi: "मतदाता सेवा पोर्टल — भारत निर्वाचन आयोग", descriptionEn: "New voter registration (Form 6), correction (Form 8), shifting and voter information.", descriptionHi: "नया मतदाता पंजीकरण (फॉर्म 6), सुधार (फॉर्म 8), स्थानांतरण और मतदाता जानकारी।", url: "https://voters.eci.gov.in/", sortOrder: 30 },
  { category: "voters-form6", titleEn: "Form 6 — Application for New Voter (official PDF)", titleHi: "फॉर्म 6 — नया मतदाता आवेदन (आधिकारिक PDF)", descriptionEn: "ECI's Form 6 with the lists of accepted age-proof and residence-proof documents.", descriptionHi: "ECI का फॉर्म 6, जिसमें स्वीकार्य आयु-प्रमाण और निवास-प्रमाण दस्तावेज़ों की सूची है।", url: "https://voters.eci.gov.in/formspdf/Form_6_English.pdf", sortOrder: 31 },
  { category: "passport", titleEn: "Passport Seva — Ministry of External Affairs", titleHi: "पासपोर्ट सेवा — विदेश मंत्रालय", descriptionEn: "Apply for a fresh passport or re-issue, pay, book an appointment and check status.", descriptionHi: "नया पासपोर्ट या पुनः निर्गत के लिए आवेदन, भुगतान, अपॉइंटमेंट और स्थिति।", url: "https://www.passportindia.gov.in/", sortOrder: 40 },
  { category: "passport-docs", titleEn: "Passport Seva — List of Acceptable Documents", titleHi: "पासपोर्ट सेवा — स्वीकार्य दस्तावेज़ों की सूची", descriptionEn: "Official lists of proof of address and the Document Advisor for each applicant category.", descriptionHi: "पते के प्रमाण की आधिकारिक सूची और प्रत्येक आवेदक श्रेणी हेतु डॉक्यूमेंट एडवाइज़र।", url: "https://www.passportindia.gov.in/psp/ListDocuments", sortOrder: 41 },
] as const;

export const SEED_GUIDES: SeedGuide[] = [
  {
    slug: "pan-new",
    titleEn: "PAN Card — New Application (Form 49A)",
    titleHi: "पैन कार्ड — नया आवेदन (फॉर्म 49A)",
    summaryEn:
      "Apply for a new PAN through Protean (NSDL) or UTIITSL. Individual applicants submit Proof of Identity, Proof of Address and Proof of Date of Birth; a recent photograph is needed for paper/scan-based applications. Exact requirements depend on applicant status (individual, minor, HUF, company, etc.).",
    summaryHi:
      "Protean (NSDL) या UTIITSL के माध्यम से नया पैन आवेदन। व्यक्ति आवेदक पहचान का प्रमाण, पते का प्रमाण और जन्म तिथि का प्रमाण देते हैं; पेपर/स्कैन आवेदन में हाल की फोटो लगती है। सटीक आवश्यकताएँ आवेदक की स्थिति (व्यक्ति, नाबालिग, HUF, कंपनी आदि) पर निर्भर करती हैं।",
    eligibilityEn: [
      "Any individual, minor (through a parent/guardian), HUF, company, firm or trust that needs a PAN for financial transactions.",
      "Applicants must not already hold a PAN — holding more than one PAN is not allowed.",
      "NRIs and foreign citizens apply through separate forms (49AA) — ask us which applies.",
    ],
    eligibilityHi: [
      "कोई भी व्यक्ति, नाबालिग (माता-पिता/अभिभावक के माध्यम से), HUF, कंपनी, फर्म या ट्रस्ट जिसे वित्तीय लेनदेन हेतु पैन चाहिए।",
      "आवेदक के पास पहले से पैन नहीं होना चाहिए — एक से अधिक पैन रखना अनुमत नहीं है।",
      "NRI और विदेशी नागरिक अलग फॉर्म (49AA) से आवेदन करते हैं — हमसे पूछें कौन सा लागू होता है।",
    ],
    documentsEn: [
      { label: "Proof of Identity (any one)", note: "Aadhaar card, Passport, Driving licence, Voter ID, Ration card with photo, Government/PSU photo ID, Pensioner card, CGHS/ECHS card, or an original identity certificate in the prescribed format (Annexure A) / bank certificate (Annexure C)." },
      { label: "Proof of Address (any one)", note: "Aadhaar card, Passport (own or spouse's), Voter ID, Driving licence, Post office passbook, Domicile certificate, Property tax assessment order, Allotment letter (not older than 3 years), or electricity/water/gas/telephone bill, bank or credit card statement (not older than 3 months)." },
      { label: "Proof of Date of Birth (any one)", note: "Birth certificate, Matriculation certificate/mark sheet, Passport, Driving licence, Voter ID, Marriage certificate, Pension payment order, Domicile certificate, or affidavit sworn before a magistrate. Note: Aadhaar is not listed as DOB proof on the Protean portal." },
      { label: "Recent photograph", note: "Recent colour photograph 3.5 cm × 2.5 cm (paper applications) or a scanned photo in the portal's specified format and size." },
      { label: "For minors", note: "Documents of any parent or guardian are accepted as proof of address; the parent/guardian signs the application." },
    ],
    documentsHi: [
      { label: "पहचान का प्रमाण (कोई एक)", note: "आधार कार्ड, पासपोर्ट, ड्राइविंग लाइसेंस, मतदाता पहचान पत्र, फोटो वाला राशन कार्ड, सरकारी/PSU फोटो पहचान पत्र, पेंशनर कार्ड, CGHS/ECHS कार्ड, या निर्धारित प्रारूप में मूल पहचान प्रमाणपत्र (अनुलग्नक A) / बैंक प्रमाणपत्र (अनुलग्नक C)।" },
      { label: "पते का प्रमाण (कोई एक)", note: "आधार कार्ड, पासपोर्ट (अपना या पति/पत्नी का), मतदाता पहचान पत्र, ड्राइविंग लाइसेंस, डाकघर पासबुक, निवास प्रमाण पत्र, संपत्ति कर आकलन आदेश, आवंटन पत्र (3 वर्ष से पुराना नहीं), या बिजली/पानी/गैस/टेलीफोन बिल, बैंक या क्रेडिट कार्ड स्टेटमेंट (3 माह से पुराना नहीं)।" },
      { label: "जन्म तिथि का प्रमाण (कोई एक)", note: "जन्म प्रमाण पत्र, मैट्रिक प्रमाण पत्र/मार्कशीट, पासपोर्ट, ड्राइविंग लाइसेंस, मतदाता पहचान पत्र, विवाह प्रमाण पत्र, पेंशन भुगतान आदेश, निवास प्रमाण पत्र, या मजिस्ट्रेट के सामने शपथपूर्ण हलफनामा। नोट: Protean पोर्टल की सूची में आधार जन्म तिथि के प्रमाण के रूप में नहीं है।" },
      { label: "हाल की फोटो", note: "हाल की रंगीन फोटो 3.5 सेमी × 2.5 सेमी (पेपर आवेदन) या पोर्टल के निर्धारित प्रारूप व आकार में स्कैन की गई फोटो।" },
      { label: "नाबालिग आवेदकों के लिए", note: "माता-पिता या अभिभावक के दस्तावेज़ पते के प्रमाण के रूप में स्वीकार्य हैं; आवेदन पर माता-पिता/अभिभावक हस्ताक्षर करते हैं।" },
    ],
    instructionsEn: [
      "Open the Protean or UTIITSL PAN portal and choose 'New PAN — Form 49A (for Indian citizens)'.",
      "Fill in the name exactly as it appears in your proof documents — do not use initials or abbreviations.",
      "Upload or attach scanned proofs and the photograph in the prescribed format and file size.",
      "Pay the application fee and note the 15-digit acknowledgement number for tracking.",
      "Track the application on the same portal; the e-PAN is sent by e-mail/SMS once allotted.",
    ],
    instructionsHi: [
      "Protean या UTIITSL पैन पोर्टल खोलें और 'नया पैन — फॉर्म 49A (भारतीय नागरिकों हेतु)' चुनें।",
      "नाम ठीक वैसे ही भरें जैसा प्रमाण दस्तावेज़ों में है — आद्याक्षर या संक्षिप्त नाम न लिखें।",
      "निर्धारित प्रारूप और फ़ाइल आकार में स्कैन किए गए प्रमाण और फोटो अपलोड/संलग्न करें।",
      "आवेदन शुल्क भरें और ट्रैकिंग के लिए 15 अंकों की स्वीकृति संख्या नोट करें।",
      "उसी पोर्टल पर आवेदन ट्रैक करें; पैन आवंटित होने पर e-PAN ईमेल/SMS से भेजा जाता है।",
    ],
    warningsEn: [
      "Documents must be in the applicant's name and currently valid; utility bills and bank statements must not be more than 3 months old.",
      "As per the Protean document list, a birth certificate is mandatory as proof of date of birth for individuals born on or after 1 October 2023.",
      "Apply only through Protean, UTIITSL or authorised centres; never share OTPs on unofficial websites.",
    ],
    warningsHi: [
      "दस्तावेज़ आवेदक के नाम के और वर्तमान में वैध होने चाहिए; उपयोगिता बिल और बैंक स्टेटमेंट 3 माह से पुराने नहीं होने चाहिए।",
      "Protean की दस्तावेज़ सूची के अनुसार, 1 अक्टूबर 2023 या उसके बाद जन्मे व्यक्तियों के लिए जन्म तिथि के प्रमाण के रूप में जन्म प्रमाण पत्र अनिवार्य है।",
      "केवल Protean, UTIITSL या अधिकृत केंद्रों से आवेदन करें; गैर-आधिकारिक वेबसाइटों पर OTP कभी साझा न करें।",
    ],
    officialLinks: ["pan-protean", "pan-utiitsl", "pan-docs"],
    sortOrder: 1,
  },
  {
    slug: "pan-correction",
    titleEn: "PAN Card — Correction / Reprint",
    titleHi: "पैन कार्ड — सुधार / पुनः प्रिंट",
    summaryEn:
      "Request a correction of name, date of birth, photo, signature, mobile number or address on an existing PAN, or a reprint of the card, using the 'Change/Correction in PAN Data' option on the Protean or UTIITSL portal.",
    summaryHi:
      "Protean या UTIITSL पोर्टल पर 'पैन डेटा में परिवर्तन/सुधार' विकल्प से मौजूदा पैन में नाम, जन्म तिथि, फोटो, हस्ताक्षर, मोबाइल नंबर या पते का सुधार, या कार्ड पुनः प्रिंट का अनुरोध करें।",
    eligibilityEn: [
      "Existing PAN holders whose card has an error or who need a replacement (reprint) card.",
      "The correction must be supported by documents in the corrected name/detail.",
    ],
    eligibilityHi: [
      "मौजूदा पैन धारक जिनके कार्ड में त्रुटि है या जिन्हें प्रतिस्थापन (पुनः प्रिंट) कार्ड चाहिए।",
      "सुधार संबंधी दस्तावेज़ों से समर्थित होना चाहिए जो सुधारे गए नाम/विवरण में हों।",
    ],
    documentsEn: [
      { label: "Existing PAN details", note: "PAN number (and a copy of the card, if available)." },
      { label: "Proof supporting the change", note: "Same Identity / Address / Date of Birth lists as a new PAN — the document must show the corrected detail (e.g., marriage certificate or gazette notification for a name change)." },
      { label: "Photograph and signature", note: "Scanned as per portal specifications." },
    ],
    documentsHi: [
      { label: "मौजूदा पैन का विवरण", note: "पैन नंबर (और यदि उपलब्ध हो तो कार्ड की प्रति)।" },
      { label: "परिवर्तन का समर्थन करने वाला प्रमाण", note: "नए पैन जैसी ही पहचान/पता/जन्म तिथि की सूचियाँ — दस्तावेज़ में सुधारा गया विवरण होना चाहिए (जैसे नाम बदलने पर विवाह प्रमाण पत्र या राजपत्र अधिसूचना)।" },
      { label: "फोटो और हस्ताक्षर", note: "पोर्टल के निर्देशानुसार स्कैन किए गए।" },
    ],
    instructionsEn: [
      "Choose 'Change/Correction in PAN Data' on the Protean or UTIITSL portal.",
      "Tick only the fields that need correction and enter the correct details.",
      "Upload proofs supporting each corrected field and pay the fee.",
      "Note the acknowledgement number to track the request.",
    ],
    instructionsHi: [
      "Protean या UTIITSL पोर्टल पर 'पैन डेटा में परिवर्तन/सुधार' चुनें।",
      "केवल उन फ़ील्ड पर टिक करें जिनमें सुधार चाहिए और सही विवरण भरें।",
      "प्रत्येक सुधारे गए फ़ील्ड का समर्थन करने वाले प्रमाण अपलोड करें और शुल्क भरें।",
      "अनुरोध ट्रैक करने के लिए स्वीकृति संख्या नोट करें।",
    ],
    warningsEn: [
      "Do not apply for a second PAN to fix an error — the law allows only one PAN per person.",
      "Name changes must be supported by an official document; a self-declaration alone is not accepted.",
    ],
    warningsHi: [
      "त्रुटि ठीक करने के लिए दूसरा पैन आवेदन न करें — कानून प्रति व्यक्ति केवल एक पैन की अनुमति देता है।",
      "नाम परिवर्तन आधिकारिक दस्तावेज़ से समर्थित होना चाहिए; केवल स्व-घोषणा स्वीकार नहीं होती।",
    ],
    officialLinks: ["pan-protean", "pan-utiitsl", "pan-docs"],
    sortOrder: 2,
  },
  {
    slug: "aadhaar-services",
    titleEn: "Aadhaar — Enrolment & Update Guidance",
    titleHi: "आधार — नामांकन और अपडेट मार्गदर्शन",
    summaryEn:
      "Guidance for Aadhaar enrolment, demographic updates (name, address, date of birth, mobile) and e-Aadhaar download. Aadhaar services are performed only through UIDAI-authorised channels (Aadhaar Seva Kendra and registrar/agency centres). Biometric updates always require the resident in person and are never completed online.",
    summaryHi:
      "आधार नामांकन, जनसांख्यिकीय अपडेट (नाम, पता, जन्म तिथि, मोबाइल) और e-आधार डाउनलोड के लिए मार्गदर्शन। आधार सेवाएँ केवल UIDAI-अधिकृत माध्यमों (आधार सेवा केंद्र और रजिस्ट्रार/एजेंसी केंद्र) से होती हैं। बायोमेट्रिक अपडेट हमेशा व्यक्ति की उपस्थिति में होते हैं, ऑनलाइन कभी नहीं।",
    eligibilityEn: [
      "Any resident of India (including NRIs staying in India) may enrol; children of any age can be enrolled.",
      "For children below 5 years, enrolment is based on the Head of Family's (parent/guardian) documents and Aadhaar.",
      "Updates are requested by the Aadhaar holder; for minors, a parent or guardian accompanies the child.",
    ],
    eligibilityHi: [
      "भारत का कोई भी निवासी (भारत में रहने वाले NRI सहित) नामांकन करा सकता है; किसी भी आयु के बच्चे नामांकित हो सकते हैं।",
      "5 वर्ष से कम आयु के बच्चों का नामांकन परिवार के मुखिया (माता-पिता/अभिभावक) के दस्तावेज़ों और आधार के आधार पर होता है।",
      "अपडेट का अनुरोध आधार धारक करता है; नाबालिगों के लिए माता-पिता या अभिभावक साथ आते हैं।",
    ],
    documentsEn: [
      { label: "Proof of Identity (name + photo)", note: "Passport, PAN card, Voter ID, Ration card, Driving licence, Government/PSU photo ID, Pensioner card, Mark sheet, etc. — per UIDAI's list for your age group." },
      { label: "Proof of Address (name + address in India)", note: "Passport, Ration card, Voter ID, Bank passbook/statement, recent electricity/water/gas bill, registered rent/lease/sale deed, etc." },
      { label: "Proof of Relationship (Head of Family based enrolment/update)", note: "Birth certificate, Ration card, MGNREGA job card, caste certificate or family entitlement document showing the Head of Family's name." },
      { label: "Proof of Date of Birth (name + date of birth)", note: "Birth certificate (mandatory for those born on or after 1 Oct 2023), Passport, Mark sheet, Pension payment order, Government certificate." },
      { label: "Head of Family based update", note: "The HoF must have a valid Aadhaar and be present with it to give consent." },
    ],
    documentsHi: [
      { label: "पहचान का प्रमाण (नाम + फोटो)", note: "पासपोर्ट, पैन कार्ड, मतदाता पहचान पत्र, राशन कार्ड, ड्राइविंग लाइसेंस, सरकारी/PSU फोटो पहचान पत्र, पेंशनर कार्ड, मार्कशीट आदि — आपकी आयु वर्ग के लिए UIDAI की सूची के अनुसार।" },
      { label: "पते का प्रमाण (नाम + भारत में पता)", note: "पासपोर्ट, राशन कार्ड, मतदाता पहचान पत्र, बैंक पासबुक/स्टेटमेंट, हाल का बिजली/पानी/गैस बिल, पंजीकृत किराया/लीज/बिक्री दस्तावेज़ आदि।" },
      { label: "संबंध का प्रमाण (परिवार के मुखिया आधारित नामांकन/अपडेट)", note: "जन्म प्रमाण पत्र, राशन कार्ड, मनरेगा जॉब कार्ड, जाति प्रमाण पत्र या परिवार के मुखिया का नाम दर्शाने वाला पारिवारिक दस्तावेज़।" },
      { label: "जन्म तिथि का प्रमाण (नाम + जन्म तिथि)", note: "जन्म प्रमाण पत्र (1 अक्टूबर 2023 या बाद जन्मों के लिए अनिवार्य), पासपोर्ट, मार्कशीट, पेंशन भुगतान आदेश, सरकारी प्रमाण पत्र।" },
      { label: "परिवार के मुखिया आधारित अपडेट", note: "मुखिया के पास वैध आधार होना चाहिए और सहमति के लिए वे आधार के साथ उपस्थित हों।" },
    ],
    instructionsEn: [
      "Check the current UIDAI list of acceptable documents for your age group and the type of update.",
      "Book an appointment at an Aadhaar Seva Kendra or locate the nearest authorised centre.",
      "Carry original documents — photocopies are not accepted at the centre.",
      "Demographic updates with OTP can be done online on the My Aadhaar portal; biometric updates require a visit.",
      "Keep the Enrolment/Update Request Slip (EAN/URN) to check status later.",
    ],
    instructionsHi: [
      "अपनी आयु वर्ग और अपडेट के प्रकार के लिए UIDAI की वर्तमान स्वीकार्य दस्तावेज़ सूची देखें।",
      "आधार सेवा केंद्र में अपॉइंटमेंट बुक करें या नज़दीकी अधिकृत केंद्र खोजें।",
      "मूल दस्तावेज़ साथ लाएँ — केंद्र पर छायाप्रतियाँ स्वीकार नहीं होतीं।",
      "OTP वाले जनसांख्यिकीय अपडेट मेरा आधार पोर्टल पर ऑनलाइन किए जा सकते हैं; बायोमेट्रिक अपडेट के लिए विज़िट आवश्यक है।",
      "बाद में स्थिति देखने के लिए नामांकन/अपडेट अनुरोध पर्ची (EAN/URN) सुरक्षित रखें।",
    ],
    warningsEn: [
      "UIDAI never asks for your OTP by phone, e-mail or through agents — never share it.",
      "Fees for centre-based updates are as per UIDAI's current notification; check the official website before paying.",
      "The acceptable-document lists were amended in 2025–2026; always use the current UIDAI list.",
    ],
    warningsHi: [
      "UIDAI कभी भी फ़ोन, ईमेल या एजेंटों के माध्यम से आपका OTP नहीं मांगता — इसे कभी साझा न करें।",
      "केंद्र पर होने वाले अपडेट की फीस UIDAI की वर्तमान अधिसूचना के अनुसार है; भुगतान से पहले आधिकारिक वेबसाइट देखें।",
      "स्वीकार्य दस्तावेज़ों की सूचियाँ 2025–2026 में संशोधित हुई हैं; हमेशा UIDAI की वर्तमान सूची देखें।",
    ],
    officialLinks: ["uidai", "uidai-docs", "uidai-appointment", "uidai-locator", "myaadhaar"],
    sortOrder: 3,
  },
  {
    slug: "income-certificate",
    titleEn: "Income Certificate (आय प्रमाण पत्र) — UP eDistrict",
    titleHi: "आय प्रमाण पत्र — यूपी ई-डिस्ट्रिक्ट",
    summaryEn:
      "Issued by the Tehsildar (Revenue Department, Uttar Pradesh) through the eDistrict UP / eSathi portal. The department's official checklist lists: self-declaration form, residence proof and salary slip for employed applicants. Service level stated by the department: 20 days.",
    summaryHi:
      "तहसीलदार (राजस्व विभाग, उत्तर प्रदेश) द्वारा ई-डिस्ट्रिक्ट यूपी / eSathi पोर्टल से जारी। विभाग की आधिकारिक चेकलिस्ट में शामिल हैं: स्व-घोषणा फॉर्म, निवास प्रमाण और नौकरीपेशा आवेदकों के लिए वेतन पर्ची। विभाग द्वारा बताई गई सेवा अवधि: 20 दिन।",
    eligibilityEn: [
      "Any person who is a resident of Uttar Pradesh may apply.",
      "Commonly needed for scholarships, government scheme benefits, EWS and income-based admissions.",
    ],
    eligibilityHi: [
      "उत्तर प्रदेश का कोई भी निवासी आवेदन कर सकता है।",
      "सामान्यतः छात्रवृत्ति, सरकारी योजना लाभ, EWS और आय-आधारित प्रवेश के लिए आवश्यक।",
    ],
    documentsEn: [
      { label: "Self-declaration form (स्वप्रमाणित घोषणा पत्र)", note: "Signed by the applicant; the format is available in the eDistrict UP downloads section." },
      { label: "Residence proof", note: "Aadhaar card, ration card, voter ID or other address proof accepted on the portal." },
      { label: "Salary slip", note: "Only for employed applicants (latest slip)." },
      { label: "Other income proof, if applicable", note: "ITR, land record (Khatauni), labour card or any other document supporting the declared income, if asked." },
      { label: "Passport-size photograph", note: "In the size and file format specified on the portal." },
    ],
    documentsHi: [
      { label: "स्व-घोषणा फॉर्म (स्वप्रमाणित घोषणा पत्र)", note: "आवेदक द्वारा हस्ताक्षरित; प्रारूप ई-डिस्ट्रिक्ट यूपी के डाउनलोड अनुभाग में उपलब्ध है।" },
      { label: "निवास प्रमाण", note: "आधार कार्ड, राशन कार्ड, मतदाता पहचान पत्र या पोर्टल पर स्वीकार्य अन्य पते का प्रमाण।" },
      { label: "वेतन पर्ची", note: "केवल नौकरीपेशा आवेदकों के लिए (नवीनतम पर्ची)।" },
      { label: "अन्य आय प्रमाण, यदि लागू हो", note: "ITR, भू-अभिलेख (खतौनी), श्रमिक कार्ड या घोषित आय का समर्थन करने वाला अन्य दस्तावेज़, यदि मांगा जाए।" },
      { label: "पासपोर्ट आकार की फोटो", note: "पोर्टल पर निर्दिष्ट आकार और फ़ाइल प्रारूप में।" },
    ],
    instructionsEn: [
      "Register or log in on UP eSathi and complete Aadhaar e-KYC.",
      "Select Revenue Department → Income Certificate, fill the details and upload the documents.",
      "Pay the prescribed user charges and submit; note the application/SRN number.",
      "The Lekhpal inspects and the Tehsildar approves; track the status on the portal.",
      "Download the digitally signed certificate from eSathi or DigiLocker.",
    ],
    instructionsHi: [
      "यूपी eSathi पर पंजीकरण/लॉगिन करें और आधार e-KYC पूरा करें।",
      "राजस्व विभाग → आय प्रमाण पत्र चुनें, विवरण भरें और दस्तावेज़ अपलोड करें।",
      "निर्धारित उपयोगकर्ता शुल्क भरें और जमा करें; आवेदन/SRN संख्या नोट करें।",
      "लेखपाल निरीक्षण करता है और तहसीलदार अनुमोदन देता है; पोर्टल पर स्थिति ट्रैक करें।",
      "eSathi या DigiLocker से डिजिटल हस्ताक्षरित प्रमाण पत्र डाउनलोड करें।",
    ],
    warningsEn: [
      "Documents and fees shown reflect the official checklist at the last-verified date — confirm the current list on the eDistrict portal before applying.",
      "Income declared must be accurate; a false declaration can lead to cancellation and legal action.",
      "Aadhaar e-KYC is completed by the applicant on the official portal — we never ask for Aadhaar numbers or OTPs.",
    ],
    warningsHi: [
      "दिखाए गए दस्तावेज़ और शुल्क अंतिम सत्यापन तिथि पर आधिकारिक चेकलिस्ट के अनुसार हैं — आवेदन से पहले ई-डिस्ट्रिक्ट पोर्टल पर वर्तमान सूची की पुष्टि करें।",
      "घोषित आय सही होनी चाहिए; झूठा घोषणा पत्र रद्दीकरण और कानूनी कार्रवाई का कारण बन सकता है।",
      "आधार e-KYC आवेदक द्वारा आधिकारिक पोर्टल पर पूरा किया जाता है — हम कभी आधार नंबर या OTP नहीं मांगते।",
    ],
    officialLinks: ["edistrict", "esathi", "edistrict-income"],
    sortOrder: 4,
  },
  {
    slug: "caste-certificate",
    titleEn: "Caste Certificate (जाति प्रमाण पत्र) — UP eDistrict",
    titleHi: "जाति प्रमाण पत्र — यूपी ई-डिस्ट्रिक्ट",
    summaryEn:
      "Caste certificate (SC / ST / OBC) issued by the Tehsildar through eDistrict UP. The portal's service checklist commonly requires a self-declaration, identity and residence proof, caste-related documents and a photograph; the exact list is confirmed from the official 'Procedure & Checklist' for this service.",
    summaryHi:
      "ई-डिस्ट्रिक्ट यूपी के माध्यम से तहसीलदार द्वारा जारी जाति प्रमाण पत्र (अनुसूचित जाति/जनजाति/अन्य पिछड़ा वर्ग)। पोर्टल की सेवा चेकलिस्ट में सामान्यतः स्व-घोषणा, पहचान व निवास प्रमाण, जाति संबंधी दस्तावेज़ और फोटो शामिल होते हैं; सटीक सूची इस सेवा की आधिकारिक 'प्रक्रिया एवं चेकलिस्ट' से पुष्टि की जाती है।",
    eligibilityEn: [
      "Residents of Uttar Pradesh whose caste appears in the official SC / ST / OBC lists applicable to the state.",
      "Used for reservation benefits in education, government recruitment and schemes.",
    ],
    eligibilityHi: [
      "उत्तर प्रदेश के निवासी जिनकी जाति राज्य के लिए लागू आधिकारिक अनुसूचित जाति/जनजाति/अन्य पिछड़ा वर्ग सूचियों में है।",
      "शिक्षा, सरकारी भर्ती और योजनाओं में आरक्षण लाभ के लिए उपयोग।",
    ],
    documentsEn: [
      { label: "Self-declaration form", note: "In the format available on the eDistrict UP portal." },
      { label: "Identity proof", note: "Aadhaar card, voter ID or other government photo ID." },
      { label: "Residence proof", note: "Ration card, Aadhaar card, electricity bill or voter ID showing the UP address." },
      { label: "Caste-related documents", note: "Caste certificate of a parent/family member (if available), school certificate showing the caste entry, or any prior caste record." },
      { label: "Passport-size photograph", note: "As per portal specification." },
    ],
    documentsHi: [
      { label: "स्व-घोषणा फॉर्म", note: "ई-डिस्ट्रिक्ट यूपी पोर्टल पर उपलब्ध प्रारूप में।" },
      { label: "पहचान का प्रमाण", note: "आधार कार्ड, मतदाता पहचान पत्र या अन्य सरकारी फोटो पहचान पत्र।" },
      { label: "निवास प्रमाण", note: "राशन कार्ड, आधार कार्ड, बिजली बिल या मतदाता पहचान पत्र जिसमें यूपी का पता हो।" },
      { label: "जाति संबंधी दस्तावेज़", note: "माता-पिता/परिवार के सदस्य का जाति प्रमाण पत्र (यदि उपलब्ध हो), जाति अंकित स्कूल प्रमाण पत्र, या कोई पूर्व जाति अभिलेख।" },
      { label: "पासपोर्ट आकार की फोटो", note: "पोर्टल के निर्देशानुसार।" },
    ],
    instructionsEn: [
      "Log in to UP eSathi and complete Aadhaar e-KYC.",
      "Select Revenue Department → Caste Certificate and fill in personal and caste details.",
      "Upload the self-declaration and supporting documents in the specified format.",
      "Pay the user charges and note the application number; the Tehsildar verifies through the Lekhpal.",
    ],
    instructionsHi: [
      "यूपी eSathi में लॉगिन करें और आधार e-KYC पूरा करें।",
      "राजस्व विभाग → जाति प्रमाण पत्र चुनें और व्यक्तिगत व जाति विवरण भरें।",
      "निर्दिष्ट प्रारूप में स्व-घोषणा और सहायक दस्तावेज़ अपलोड करें।",
      "उपयोगकर्ता शुल्क भरें और आवेदन संख्या नोट करें; तहसीलदार लेखपाल के माध्यम से सत्यापन करता है।",
    ],
    warningsEn: [
      "The official checklist for this service can change — confirm the current 'Procedure & Checklist' on the eDistrict services page before applying.",
      "Never make a false caste claim; it is a punishable offence and leads to cancellation.",
    ],
    warningsHi: [
      "इस सेवा की आधिकारिक चेकलिस्ट बदल सकती है — आवेदन से पहले ई-डिस्ट्रिक्ट सेवा पृष्ठ पर वर्तमान 'प्रक्रिया एवं चेकलिस्ट' की पुष्टि करें।",
      "कभी भी झूठा जाति दावा न करें; यह दंडनीय अपराध है और प्रमाण पत्र रद्द हो सकता है।",
    ],
    officialLinks: ["edistrict", "esathi"],
    sortOrder: 5,
  },
  {
    slug: "domicile-certificate",
    titleEn: "Domicile Certificate (निवास प्रमाण पत्र) — UP eDistrict",
    titleHi: "निवास प्रमाण पत्र — यूपी ई-डिस्ट्रिक्ट",
    summaryEn:
      "Residence / domicile certificate issued by the Tehsildar or SDM through eDistrict UP. It confirms that the applicant is a resident of Uttar Pradesh and is used for admissions, state government recruitment and scheme eligibility. Requirements differ by the type of certificate requested.",
    summaryHi:
      "ई-डिस्ट्रिक्ट यूपी के माध्यम से तहसीलदार या उपजिलाधिकारी द्वारा जारी निवास प्रमाण पत्र। यह प्रमाणित करता है कि आवेदक उत्तर प्रदेश का निवासी है और प्रवेश, राज्य सरकार की भर्ती तथा योजना पात्रता के लिए उपयोग होता है। आवश्यकताएँ मांगे गए प्रमाण पत्र के प्रकार पर निर्भर करती हैं।",
    eligibilityEn: [
      "Persons who are permanent residents of Uttar Pradesh (or whose family is permanently resident, for students studying elsewhere).",
      "Different variants (e.g., permanent / Mool Niwas vs ordinary residence) exist — choose the one your institution or employer requires.",
    ],
    eligibilityHi: [
      "जो व्यक्ति उत्तर प्रदेश के स्थायी निवासी हैं (या जिनका परिवार स्थायी निवासी है, बाहर पढ़ने वाले छात्रों के लिए)।",
      "विभिन्न प्रकार (जैसे स्थायी/मूल निवास बनाम सामान्य निवास) होते हैं — वही चुनें जो आपका संस्थान या नियोक्ता मांगता है।",
    ],
    documentsEn: [
      { label: "Self-declaration form", note: "In the format available on the eDistrict UP portal." },
      { label: "Aadhaar card", note: "Aadhaar e-KYC is required on eSathi for certificate services." },
      { label: "Residence proof", note: "Ration card, electricity/water bill, voter ID or other address proof showing the UP address." },
      { label: "Educational certificate", note: "Mark sheet / transfer certificate showing the UP address, if applying as a student." },
      { label: "Family ID / ration card number", note: "Some certificate forms on eSathi ask for the Family ID (Ek Parivar Ek Pahchan) or ration card number." },
      { label: "Passport-size photograph", note: "As per portal specification." },
    ],
    documentsHi: [
      { label: "स्व-घोषणा फॉर्म", note: "ई-डिस्ट्रिक्ट यूपी पोर्टल पर उपलब्ध प्रारूप में।" },
      { label: "आधार कार्ड", note: "eSathi पर प्रमाण पत्र सेवाओं के लिए आधार e-KYC आवश्यक है।" },
      { label: "निवास प्रमाण", note: "राशन कार्ड, बिजली/पानी बिल, मतदाता पहचान पत्र या अन्य पते का प्रमाण जिसमें यूपी का पता हो।" },
      { label: "शैक्षिक प्रमाण पत्र", note: "यूपी का पता दर्शाने वाला मार्कशीट/ट्रांसफर सर्टिफिकेट, यदि छात्र के रूप में आवेदन कर रहे हैं।" },
      { label: "फैमिली ID / राशन कार्ड नंबर", note: "eSathi के कुछ प्रमाण पत्र फॉर्म फैमिली ID (एक परिवार एक पहचान) या राशन कार्ड नंबर मांगते हैं।" },
      { label: "पासपोर्ट आकार की फोटो", note: "पोर्टल के निर्देशानुसार।" },
    ],
    instructionsEn: [
      "Log in to UP eSathi and complete Aadhaar e-KYC.",
      "Select Revenue Department → Domicile / Residence Certificate and choose the certificate type you need.",
      "Fill in residence details (district, tehsil, village/ward) and upload documents.",
      "Pay the user charges and note the application number; Lekhpal verification precedes approval.",
    ],
    instructionsHi: [
      "यूपी eSathi में लॉगिन करें और आधार e-KYC पूरा करें।",
      "राजस्व विभाग → निवास प्रमाण पत्र चुनें और आवश्यक प्रमाण पत्र का प्रकार चुनें।",
      "निवास विवरण (जिला, तहसील, गाँव/वार्ड) भरें और दस्तावेज़ अपलोड करें।",
      "उपयोगकर्ता शुल्क भरें और आवेदन संख्या नोट करें; अनुमोदन से पहले लेखपाल सत्यापन होता है।",
    ],
    warningsEn: [
      "Confirm the exact checklist for the certificate type on the official eDistrict services page — requirements differ by variant.",
      "Applicants who have lived outside UP may be asked for additional proof; verification is done at the UP address.",
    ],
    warningsHi: [
      "आधिकारिक ई-डिस्ट्रिक्ट सेवा पृष्ठ पर प्रमाण पत्र के प्रकार के लिए सटीक चेकलिस्ट की पुष्टि करें — आवश्यकताएँ प्रकार के अनुसार भिन्न होती हैं।",
      "जो आवेदक यूपी के बाहर रह चुके हैं, उनसे अतिरिक्त प्रमाण मांगा जा सकता है; सत्यापन यूपी के पते पर होता है।",
    ],
    officialLinks: ["edistrict", "esathi"],
    sortOrder: 6,
  },
  {
    slug: "voter-id",
    titleEn: "Voter ID — New Registration (Form 6)",
    titleHi: "मतदाता पहचान पत्र — नया पंजीकरण (फॉर्म 6)",
    summaryEn:
      "Register as a new elector on the Election Commission of India's Voters' Services Portal using Form 6. The form lists accepted age-proof and residence-proof documents and requires a recent passport-size photograph. Voter registration is free.",
    summaryHi:
      "भारत निर्वाचन आयोग के मतदाता सेवा पोर्टल पर फॉर्म 6 से नए मतदाता के रूप में पंजीकरण करें। फॉर्म में स्वीकार्य आयु-प्रमाण और निवास-प्रमाण दस्तावेज़ों की सूची है और हाल की पासपोर्ट आकार की फोटो आवश्यक है। मतदाता पंजीकरण निःशुल्क है।",
    eligibilityEn: [
      "Indian citizens who are 18 years or older on the qualifying date (1 January of the roll-revision year) and ordinarily resident at the given address.",
      "Applicants must not already be enrolled in another constituency.",
    ],
    eligibilityHi: [
      "भारतीय नागरिक जो योग्यता तिथि (पंजीकरण वर्ष की 1 जनवरी) को 18 वर्ष या अधिक आयु के हैं और दिए गए पते पर सामान्यतः निवासी हैं।",
      "आवेदक पहले से किसी अन्य निर्वाचन क्षेत्र में पंजीकृत नहीं होने चाहिए।",
    ],
    documentsEn: [
      { label: "Recent passport-size photograph", note: "Colour photograph 4.5 cm × 3.5 cm with a white background." },
      { label: "Proof of age", note: "Birth certificate, Aadhaar card, PAN card, Driving licence, Class X/XII certificate with date of birth, or Indian Passport. Per ECI, documentary age proof is needed for applicants aged 18–21; for older applicants a declaration suffices." },
      { label: "Proof of ordinary residence", note: "Water/electricity/gas bill for that address, Aadhaar card, current bank or post-office passbook, Indian Passport, revenue land records (including Kisan Bahi), registered rent lease deed (tenants) or registered sale deed (owners). A document in the name of a parent, spouse or adult child at the same address is accepted." },
      { label: "Aadhaar (optional)", note: "Furnishing Aadhaar is voluntary and cannot be the ground for rejecting the application." },
    ],
    documentsHi: [
      { label: "हाल की पासपोर्ट आकार की फोटो", note: "सफ़ेद पृष्ठभूमि वाली रंगीन फोटो 4.5 सेमी × 3.5 सेमी।" },
      { label: "आयु का प्रमाण", note: "जन्म प्रमाण पत्र, आधार कार्ड, पैन कार्ड, ड्राइविंग लाइसेंस, जन्म तिथि वाला कक्षा 10/12 प्रमाण पत्र, या भारतीय पासपोर्ट। ECI के अनुसार 18–21 वर्ष के आवेदकों को दस्तावेज़ीय आयु-प्रमाण चाहिए; अधिक आयु वालों के लिए घोषणा पर्याप्त है।" },
      { label: "सामान्य निवास का प्रमाण", note: "उस पते का पानी/बिजली/गैस बिल, आधार कार्ड, वर्तमान बैंक या डाकघर पासबुक, भारतीय पासपोर्ट, राजस्व भू-अभिलेख (किसान बही सहित), पंजीकृत किराया लीज दस्तावेज़ (किरायेदार) या पंजीकृत बिक्री दस्तावेज़ (स्वामी)। उसी पते पर माता-पिता, पति/पत्नी या वयस्क संतान के नाम का दस्तावेज़ भी स्वीकार्य है।" },
      { label: "आधार (वैकल्पिक)", note: "आधार देना स्वैच्छिक है और इसे आवेदन अस्वीकार करने का आधार नहीं बनाया जा सकता।" },
    ],
    instructionsEn: [
      "Sign up on voters.eci.gov.in with your mobile number and verify with OTP.",
      "Choose 'New registration for general electors' (Form 6) and fill in personal and address details.",
      "Upload the photograph and self-attested documents; note the reference number.",
      "A Booth Level Officer visits the address for verification; track the status on the portal.",
    ],
    instructionsHi: [
      "अपने मोबाइल नंबर से voters.eci.gov.in पर साइन अप करें और OTP से सत्यापित करें।",
      "'सामान्य निर्वाचकों के लिए नया पंजीकरण' (फॉर्म 6) चुनें और व्यक्तिगत व पता विवरण भरें।",
      "फोटो और स्व-प्रमाणित दस्तावेज़ अपलोड करें; संदर्भ संख्या नोट करें।",
      "बूथ स्तरीय अधिकारी सत्यापन हेतु पते पर आते हैं; पोर्टल पर स्थिति ट्रैक करें।",
    ],
    warningsEn: [
      "Voter registration is free of charge — no agent or centre should charge a government fee for it.",
      "If none of the listed documents is available, field verification is done by the Booth Level Officer.",
      "Aadhaar is voluntary for Form 6; never share your Aadhaar OTP with anyone other than the official portal.",
    ],
    warningsHi: [
      "मतदाता पंजीकरण निःशुल्क है — किसी भी एजेंट या केंद्र द्वारा इसके लिए सरकारी शुल्क नहीं लिया जाना चाहिए।",
      "यदि सूचीबद्ध दस्तावेज़ों में से कोई उपलब्ध न हो, तो बूथ स्तरीय अधिकारी क्षेत्र सत्यापन करते हैं।",
      "फॉर्म 6 के लिए आधार स्वैच्छिक है; अपना आधार OTP आधिकारिक पोर्टल के अतिरिक्त किसी के साथ साझा न करें।",
    ],
    officialLinks: ["voters", "voters-form6"],
    sortOrder: 7,
  },
  {
    slug: "passport",
    titleEn: "Passport — Fresh / Re-issue Application",
    titleHi: "पासपोर्ट — नया / पुनः निर्गत आवेदन",
    summaryEn:
      "Apply for a fresh passport or re-issue on the Passport Seva portal (Ministry of External Affairs). Documents depend on the applicant category — the portal's Document Advisor gives the exact list. Generally: proof of address, proof of date of birth, photographs and, for re-issue, the old passport.",
    summaryHi:
      "पासपोर्ट सेवा पोर्टल (विदेश मंत्रालय) पर नए पासपोर्ट या पुनः निर्गत के लिए आवेदन करें। दस्तावेज़ आवेदक श्रेणी पर निर्भर करते हैं — पोर्टल का डॉक्यूमेंट एडवाइज़र सटीक सूची देता है। सामान्यतः: पते का प्रमाण, जन्म तिथि का प्रमाण, फोटो और पुनः निर्गत के लिए पुराना पासपोर्ट।",
    eligibilityEn: [
      "Indian citizens applying for their first ordinary passport (fresh) or a replacement (re-issue: expiry, exhaustion of pages, damage, loss or change in particulars).",
      "Minors apply through a parent or guardian; government/PSU employees submit an Annexure A/G/H certificate.",
    ],
    eligibilityHi: [
      "भारतीय नागरिक जो अपने पहले सामान्य पासपोर्ट (नया) या प्रतिस्थापन (पुनः निर्गत: समाप्ति, पृष्ठ खत्म, क्षति, हानि या विवरण परिवर्तन) के लिए आवेदन कर रहे हैं।",
      "नाबालिग माता-पिता या अभिभावक के माध्यम से आवेदन करते हैं; सरकारी/PSU कर्मचारी अनुलग्नक A/G/H प्रमाण पत्र देते हैं।",
    ],
    documentsEn: [
      { label: "Proof of address (present address)", note: "Per the Passport Seva list: water/telephone/electricity bill, Income Tax Assessment Order, Voter ID, gas connection proof, employer certificate, spouse's passport, parent's passport (minors), Aadhaar card, rent agreement, or photo passbook of a running bank account. Bank statements are not accepted." },
      { label: "Proof of date of birth", note: "Birth certificate, school leaving certificate or other documents from the Passport Seva list — check the Document Advisor for your date of birth and applicant category." },
      { label: "Proof of identity", note: "Aadhaar is accepted as Proof of Identity and Address, subject to validation with the Aadhaar database; other government photo IDs as listed." },
      { label: "Photographs", note: "Two colour photographs 4.5 cm × 3.5 cm with a white background." },
      { label: "Old passport (for re-issue)", note: "Original old passport with self-attested copies of the first two and last two pages; FIR copy for lost passports." },
      { label: "Annexures", note: "Annexure A / G / H for government, PSU and statutory-body employees; ECNR documents if applicable." },
    ],
    documentsHi: [
      { label: "पते का प्रमाण (वर्तमान पता)", note: "पासपोर्ट सेवा सूची के अनुसार: पानी/टेलीफोन/बिजली बिल, आयकर आकलन आदेश, मतदाता पहचान पत्र, गैस कनेक्शन प्रमाण, नियोक्ता प्रमाण पत्र, पति/पत्नी का पासपोर्ट, माता-पिता का पासपोर्ट (नाबालिग), आधार कार्ड, किराया अनुबंध, या चालू बैंक खाते की फोटो पासबुक। बैंक स्टेटमेंट स्वीकार नहीं।" },
      { label: "जन्म तिथि का प्रमाण", note: "जन्म प्रमाण पत्र, स्कूल लीविंग सर्टिफिकेट या पासपोर्ट सेवा सूची के अन्य दस्तावेज़ — अपनी जन्म तिथि और आवेदक श्रेणी के लिए डॉक्यूमेंट एडवाइज़र देखें।" },
      { label: "पहचान का प्रमाण", note: "आधार कार्ड पहचान और पते के प्रमाण के रूप में स्वीकार्य है, जो आधार डेटाबेस से सत्यापन पर निर्भर है; अन्य सरकारी फोटो पहचान पत्र सूची के अनुसार।" },
      { label: "फोटो", note: "सफ़ेद पृष्ठभूमि वाली दो रंगीन फोटो 4.5 सेमी × 3.5 सेमी।" },
      { label: "पुराना पासपोर्ट (पुनः निर्गत के लिए)", note: "पहले दो और अंतिम दो पृष्ठों की स्व-प्रमाणित प्रतियों सहित मूल पुराना पासपोर्ट; खोए पासपोर्ट के लिए FIR प्रति।" },
      { label: "अनुलग्नक", note: "सरकारी, PSU और वैधानिक निकाय के कर्मचारियों के लिए अनुलग्नक A/G/H; यदि लागू हो तो ECNR दस्तावेज़।" },
    ],
    instructionsEn: [
      "Register on passportindia.gov.in and choose 'Apply for Fresh Passport' or 'Re-issue of Passport'.",
      "Fill the online form, use the Document Advisor to confirm your document list and pay the fee.",
      "Book an appointment at a Passport Seva Kendra / Post Office Passport Seva Kendra.",
      "Carry originals and self-attested photocopies; police verification follows as applicable.",
    ],
    instructionsHi: [
      "passportindia.gov.in पर पंजीकरण करें और 'नया पासपोर्ट' या 'पासपोर्ट पुनः निर्गत' चुनें।",
      "ऑनलाइन फॉर्म भरें, डॉक्यूमेंट एडवाइज़र से अपनी दस्तावेज़ सूची की पुष्टि करें और शुल्क भरें।",
      "पासपोर्ट सेवा केंद्र / डाकघर पासपोर्ट सेवा केंद्र में अपॉइंटमेंट बुक करें।",
      "मूल दस्तावेज़ और स्व-प्रमाणित छायाप्रतियाँ ले जाएँ; यथालागू पुलिस सत्यापन होता है।",
    ],
    warningsEn: [
      "Use the Document Advisor on the official portal — the exact list depends on your applicant category and date of birth.",
      "No agent can guarantee an earlier appointment; apply only through passportindia.gov.in.",
      "Bank statements are not accepted as address proof — the photo passbook of a running account is.",
    ],
    warningsHi: [
      "आधिकारिक पोर्टल का डॉक्यूमेंट एडवाइज़र उपयोग करें — सटीक सूची आपकी आवेदक श्रेणी और जन्म तिथि पर निर्भर करती है।",
      "कोई भी एजेंट पहले अपॉइंटमेंट की गारंटी नहीं दे सकता; केवल passportindia.gov.in से आवेदन करें।",
      "बैंक स्टेटमेंट पते के प्रमाण के रूप में स्वीकार नहीं — चालू खाते की फोटो पासबुक स्वीकार्य है।",
    ],
    officialLinks: ["passport", "passport-docs"],
    sortOrder: 8,
  },
];

export const SEED_GUIDE_LINKS = verified;
