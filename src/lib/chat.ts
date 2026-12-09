import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { chatLogs, documentGuides, services } from "@/db/schema";
import { getSettings } from "@/lib/settings";
import { formatHourRange, hoursForToday, mapsDirectionsUrl, whatsappHref } from "@/lib/utils";
import { MOBILE_ACCESSORIES, TOP_AUDIO_BRANDS, TOP_POWER_BRANDS } from "@/lib/accessories";
import type { Locale } from "@/lib/types";

export interface ChatLink {
  label: string;
  href: string;
}

export interface ChatReply {
  text: string;
  intent: string;
  links: ChatLink[];
}

const DAY_LABELS_EN: Record<string, string> = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };
const DAY_LABELS_HI: Record<string, string> = { mon: "सोम", tue: "मंगल", wed: "बुध", thu: "गुरु", fri: "शुक्र", sat: "शनि", sun: "रवि" };

const EXTRA_CHECKLISTS: Record<string, { en: string[]; hi: string[] }> = {
  ration: {
    en: [
      "Aadhaar card of family members",
      "Existing ration card (for renewal, name addition or new card where applicable)",
      "Family ID number, if available",
      "Residence / income proof as asked on the portal",
      "Passport-size photographs of family members",
    ],
    hi: [
      "परिवार के सदस्यों के आधार कार्ड",
      "मौजूदा राशन कार्ड (नवीनीकरण, नाम जोड़ने या लागू होने पर नए कार्ड हेतु)",
      "फैमिली ID नंबर, यदि उपलब्ध हो",
      "पोर्टल पर मांगा गया निवास / आय प्रमाण",
      "परिवार के सदस्यों की पासपोर्ट आकार की फोटो",
    ],
  },
  birth: {
    en: [
      "Hospital birth record / discharge summary",
      "Aadhaar card and ID proof of both parents",
      "Application form (UP eDistrict / Nagar Nikay as applicable)",
      "For delayed registration, affidavit or school proof may be asked",
    ],
    hi: [
      "अस्पताल का जन्म अभिलेख / डिस्चार्ज सारांश",
      "दोनों माता-पिता के आधार कार्ड और पहचान प्रमाण",
      "आवेदन फॉर्म (यथालागू यूपी ई-डिस्ट्रिक्ट / नगर निकाय)",
      "देर से पंजीकरण पर हलफनामा या स्कूल प्रमाण मांगा जा सकता है",
    ],
  },
  death: {
    en: [
      "Medical / hospital death record or death certificate copy, if available",
      "Aadhaar card of the deceased, if available",
      "ID and Aadhaar of the applicant",
      "Application form (UP eDistrict / Nagar Nikay as applicable)",
    ],
    hi: [
      "चिकित्सा / अस्पताल मृत्यु अभिलेख या उपलब्ध हो तो मृत्यु प्रमाण पत्र की प्रति",
      "उपलब्ध हो तो मृतक का आधार कार्ड",
      "आवेदक का पहचान प्रमाण और आधार कार्ड",
      "आवेदन फॉर्म (यथालागू यूपी ई-डिस्ट्रिक्ट / नगर निकाय)",
    ],
  },
  character: {
    en: ["Aadhaar card", "Address proof (ration card / voter ID / electricity bill)", "Passport-size photograph", "Application on UP eDistrict / eSathi"],
    hi: ["आधार कार्ड", "पते का प्रमाण (राशन कार्ड / मतदाता पहचान पत्र / बिजली बिल)", "पासपोर्ट आकार की फोटो", "यूपी ई-डिस्ट्रिक्ट / eSathi पर आवेदन"],
  },
  scholarship: {
    en: [
      "Aadhaar card of the student",
      "Income certificate, caste certificate and domicile certificate (UP eDistrict)",
      "Previous year marksheet and fee receipt",
      "Bank passbook of the student (for the scholarship amount)",
    ],
    hi: [
      "छात्र का आधार कार्ड",
      "आय प्रमाण पत्र, जाति प्रमाण पत्र और निवास प्रमाण पत्र (यूपी ई-डिस्ट्रिक्ट)",
      "पिछले वर्ष की मार्कशीट और फीस रसीद",
      "छात्र की बैंक पासबुक (छात्रवृत्ति राशि हेतु)",
    ],
  },
  driving: {
    en: [
      "Age proof — birth certificate, Class 10 certificate or passport",
      "Address proof — Aadhaar, voter ID, passport or utility bill",
      "Passport-size photograph",
      "Application / Form 1 on the Parivahan portal; medical certificate if applicable",
      "Learner licence test first, then the driving test for the permanent licence",
    ],
    hi: [
      "आयु का प्रमाण — जन्म प्रमाण पत्र, कक्षा 10 प्रमाण पत्र या पासपोर्ट",
      "पते का प्रमाण — आधार, मतदाता पहचान पत्र, पासपोर्ट या उपयोगिता बिल",
      "पासपोर्ट आकार की फोटो",
      "परिवहन पोर्टल पर आवेदन / फॉर्म 1; यदि लागू हो तो मेडिकल प्रमाण पत्र",
      "पहले लर्नर लाइसेंस परीक्षा, फिर स्थायी लाइसेंस हेतु ड्राइविंग टेस्ट",
    ],
  },
  pension: {
    en: [
      "Age proof / Aadhaar card of the applicant",
      "Income and residence proof, as asked for the scheme",
      "Bank passbook (for pension payment)",
      "Passport-size photographs and the scheme application form",
    ],
    hi: [
      "आवेदक का आयु प्रमाण / आधार कार्ड",
      "योजना के अनुसार मांगा गया आय और निवास प्रमाण",
      "बैंक पासबुक (पेंशन भुगतान हेतु)",
      "पासपोर्ट आकार की फोटो और योजना आवेदन फॉर्म",
    ],
  },
};

export async function answerChat(message: string, locale: Locale, sessionId: string): Promise<ChatReply> {
  const msg = message.toLowerCase().trim();
  const hi = locale === "hi";
  const settings = await getSettings();
  const t = (en: string, hin: string) => (hi ? hin : en);
  const test = (re: RegExp) => re.test(msg);
  const directionsUrl = mapsDirectionsUrl(settings.addressEn, settings.mapsUrl);
  const waUrl = whatsappHref(
    settings.whatsapp,
    t(
      "Hello, I would like to enquire at Aman Jan Sewa and Mobile Repair.",
      "नमस्ते, मुझे अमन जन सेवा एंड मोबाइल रिपेयर से जानकारी चाहिए।",
    ),
  );
  let reply: ChatReply | null = null;

  const docLinks: ChatLink[] = [
    { label: t("Documents guide", "दस्तावेज़ गाइड"), href: "/documents" },
    { label: t("Official links", "आधिकारिक लिंक"), href: "/links" },
  ];

  /* --------------------------- mobile accessories -------------------------- */
  if (
    !reply &&
    test(
      /accessor|cover|case|skin|wrap|tempered|screen guard|earphone|earbud|neckband|headphone|tws|charger|adapter|cable|speaker|bluetooth|boat|jbl|sony|एक्सेसरीज़|कवर|स्किन|टेम्पर्ड|ग्लास|ईयरफोन|ईयरबड|नेकबैंड|चार्जर|केबल|स्पीकर|ब्रांड/,
    )
  ) {
    const items = MOBILE_ACCESSORIES.map((a) => `• ${hi ? a.nameHi : a.nameEn}`);
    reply = {
      intent: "accessories",
      text: [
        t(
          "We stock a full range of mobile accessories at Aman Jan Sewa and Mobile Repair:",
          "अमन जन सेवा एंड मोबाइल रिपेयर पर सभी प्रमुख मोबाइल एक्सेसरीज़ उपलब्ध हैं:",
        ),
        ...items,
        "",
        `${t("Top audio brands", "टॉप ऑडियो ब्रांड्स")}: ${TOP_AUDIO_BRANDS.slice(0, 10).join(", ")}`,
        `${t("Charger brands", "चार्जर ब्रांड्स")}: ${TOP_POWER_BRANDS.slice(0, 8).join(", ")}`,
        t(
          "Visit the shop or message us on WhatsApp with your phone model to check stock.",
          "अपने फोन मॉडल का स्टॉक जानने के लिए दुकान पर आएँ या व्हाट्सएप करें।",
        ),
      ].join("\n"),
      links: [
        { label: t("View accessories", "एक्सेसरीज़ देखें"), href: "/services/mobile-accessories" },
        { label: t("WhatsApp us", "व्हाट्सएप करें"), href: waUrl },
      ],
    };
  }

  /* ------------------------- photocopy & printing -------------------------- */
  const isPrintQuery = test(/print|scan|photocopy|photo copy|xerox|lamination|colour|color|black.?and.?white|प्रिंट|स्कैन|ज़ेरॉक्स|फोटोकॉपी|रंगीन|कलर|ब्लैक|छायाप्रति|लेमिनेशन/);
  if (!reply && isPrintQuery && !test(/passport|voter|pan|aadhaar|certificate|पैन|आधार|पासपोर्ट/)) {
    reply = {
      intent: "photocopy",
      text: t(
        "We offer both Black & White Photocopy and Colour (coloured) Photocopy daily! Also available: mobile/PDF document printouts, clear scanning, lamination and instant passport-size photos. Just bring your documents, pen drive or phone.",
        "हमारे पास ब्लैक-एंड-व्हाइट (Black & White) और कलर (रंगीन) दोनों प्रकार की फोटोकॉपी प्रतिदिन उपलब्ध है! साथ ही मोबाइल/PDF प्रिंटआउट, साफ स्कैनिंग, लेमिनेशन और तुरंत पासपोर्ट साइज फोटो की सुविधा भी है। अपने दस्तावेज़, पेन ड्राइव या फ़ोन साथ लाएँ।",
      ),
      links: [
        { label: t("Jan Seva Kendra", "जन सेवा केंद्र"), href: "/services/jan-seva-kendra" },
        { label: t("Get directions", "गूगल मैप रास्ता"), href: directionsUrl },
      ],
    };
  }

  /* ------------------------------ documents ------------------------------ */
  const isDocQuery = test(/document|checklist|proof|required|need to (bring|carry|submit)|कागज़ात|दस्तावेज़|प्रमाण|चाहिए|ज़रूरी|bring|carry/);
  if (!reply && isDocQuery) {
    const wantsCorrection = test(/correct|reprint|update|सुधार|बदलाव|पुनः प्रिंट|सुधार करें/);
    const guideSlug: string | null = test(/pan|पैन/)
      ? wantsCorrection
        ? "pan-correction"
        : "pan-new"
      : test(/aadhaar|आधार/)
        ? "aadhaar-services"
        : test(/income|आय प्रमाण/)
          ? "income-certificate"
          : test(/caste|जाति/)
            ? "caste-certificate"
            : test(/domicile|residence|निवास/)
              ? "domicile-certificate"
              : test(/voter|मतदाता|election/)
                ? "voter-id"
                : test(/passport|पासपोर्ट/)
                  ? "passport"
                  : null;
    const extraKey: string | null = !guideSlug
      ? test(/ration|family id|राशन|फैमिली/)
        ? "ration"
        : test(/birth certificate|जन्म प्रमाण/)
          ? "birth"
          : test(/death certificate|मृत्यु प्रमाण/)
            ? "death"
            : test(/character|चरित्र/)
              ? "character"
              : test(/scholarship|छात्रवृत्ति/)
                ? "scholarship"
                : test(/driving|licence|license|ड्राइविंग|लाइसेंस/)
                  ? "driving"
                  : test(/pension|पेंशन/)
                    ? "pension"
                    : null
      : null;

    if (guideSlug) {
      const [guide] = await db.select().from(documentGuides).where(eq(documentGuides.slug, guideSlug)).limit(1);
      if (guide) {
        const docs = (hi ? guide.documentsHi : guide.documentsEn).slice(0, 6).map((d) => `• ${d.label}`);
        reply = {
          intent: "documents",
          text: [
            hi ? guide.summaryHi : guide.summaryEn,
            hi ? "दस्तावेज़ सूची:" : "Documents required:",
            ...docs,
            `${t("Last verified", "अंतिम सत्यापन")}: ${guide.lastVerified}. ${t("Requirements depend on applicant category and current official rules — please confirm on the official portal.", "आवश्यकताएँ आवेदक श्रेणी और वर्तमान आधिकारिक नियमों पर निर्भर हैं — कृपया आधिकारिक पोर्टल पर पुष्टि करें।")}`,
          ].join("\n"),
          links: [{ label: t("Full guide", "पूरी गाइड"), href: `/documents?service=${guide.slug}` }, ...docLinks],
        };
      }
    }
    if (!reply && extraKey) {
      const list = EXTRA_CHECKLISTS[extraKey];
      reply = {
        intent: "documents",
        text: [
          hi ? "आमतौर पर मांगे जाने वाले दस्तावेज़:" : "Documents commonly asked for:",
          ...(hi ? list.hi : list.en).map((d) => `• ${d}`),
          t(
            "Exact requirements depend on the applicant category and current official rules — please confirm the latest list on the official portal, or visit the shop and we will check your documents.",
            "सटीक आवश्यकताएँ आवेदक श्रेणी और वर्तमान आधिकारिक नियमों पर निर्भर हैं — कृपया आधिकारिक पोर्टल पर नवीनतम सूची की पुष्टि करें, या दुकान पर आएँ, हम आपके दस्तावेज़ जाँचेंगे।",
          ),
        ].join("\n"),
        links: docLinks,
      };
    }
    if (!reply) {
      reply = {
        intent: "documents",
        text: t(
          "Which service? I have checklists for PAN card (new & correction), Aadhaar, income certificate, caste certificate, domicile certificate, voter ID and passport — plus ration card, birth/death certificate, character certificate, scholarship, driving licence and pension guidance. Just name the service.",
          "किस सेवा के लिए? मेरे पास पैन कार्ड (नया व सुधार), आधार, आय प्रमाण पत्र, जाति प्रमाण पत्र, निवास प्रमाण पत्र, मतदाता पहचान पत्र और पासपोर्ट की सूची है — साथ ही राशन कार्ड, जन्म/मृत्यु प्रमाण पत्र, चरित्र प्रमाण पत्र, छात्रवृत्ति, ड्राइविंग लाइसेंस और पेंशन मार्गदर्शन। बस सेवा का नाम बताएँ।",
        ),
        links: docLinks,
      };
    }
  }

  /* ------------------------------- greeting ------------------------------- */
  if (!reply && (test(/^(hi|hello|hey|namaste|namaskar|pranam|good (morning|afternoon|evening))\b/) || test(/^(नमस्ते|नमस्कार|प्रणाम|हैलो)/))) {
    reply = {
      intent: "greeting",
      text: t(
        "Namaste! Welcome to Aman Jan Sewa and Mobile Repair. I can help with opening hours, mobile repair, mobile accessories (covers, skins, tempered glasses, earphones, chargers, speakers), B&W and colour photocopy, document checklists and Google Maps directions.",
        "नमस्ते! अमन जन सेवा एंड मोबाइल रिपेयर में आपका स्वागत है। मैं कार्य समय, मोबाइल मरम्मत, मोबाइल एक्सेसरीज़ (कवर, स्किन, टेम्पर्ड ग्लास, ईयरफोन, चार्जर, स्पीकर), ब्लैक-एंड-व्हाइट व कलर फोटोकॉपी, दस्तावेज़ सूची और गूगल मैप रास्ते में मदद कर सकता हूँ।",
      ),
      links: [
        { label: t("Mobile Accessories", "मोबाइल एक्सेसरीज़"), href: "/services/mobile-accessories" },
        { label: t("Documents guide", "दस्तावेज़ गाइड"), href: "/documents" },
        { label: t("Get directions", "गूगल मैप रास्ता"), href: directionsUrl },
      ],
    };
  }

  /* -------------------------------- hours -------------------------------- */
  if (!reply && test(/hour|open|close|timing|when.*(open|close)|समय|खुल|बंद|कब|sunday|रविवार/)) {
    const today = hoursForToday(settings.hours);
    const range = today && !today.closed ? formatHourRange(today) : t("Closed today", "आज बंद है");
    reply = {
      intent: "hours",
      text: `${t("We are open all 7 days", "हम पूरे 7 दिन खुलते हैं")}: ${settings.hours
        .filter((h) => !h.closed)
        .map((h) => `${t(DAY_LABELS_EN[h.day], DAY_LABELS_HI[h.day])} ${formatHourRange(h)}`)
        .join(", ")}. ${t("Today", "आज")}: ${range}.`,
      links: [{ label: t("All opening hours", "पूरा समय"), href: "/contact" }],
    };
  }

  /* -------------------------- contact / location -------------------------- */
  if (!reply && test(/contact|call|phone|number|whatsapp|email|gmail|mail|address|location|where|direction|map|reach|संपर्क|फ़ोन|नंबर|व्हाट्सएप|ईमेल|जीमेल|कहाँ|पता|रास्ता|मैप|कैसे आएँ/)) {
    reply = {
      intent: "contact",
      text: [
        `${hi ? settings.businessNameHi : settings.businessNameEn}`,
        `${t("Phone / WhatsApp", "फ़ोन / व्हाट्सएप")}: ${settings.phone}`,
        `${t("Email", "ईमेल")}: ${settings.email}`,
        `${t("Address", "पता")}: ${hi ? settings.addressHi : settings.addressEn}`,
        t("Open all 7 days (10:00–20:00).", "पूरे 7 दिन खुला (10:00–20:00)।"),
      ].join("\n"),
      links: [
        { label: t("Open WhatsApp", "व्हाट्सएप खोलें"), href: waUrl },
        { label: t("Google Maps directions", "गूगल मैप रास्ता"), href: directionsUrl },
        { label: t("Contact page", "संपर्क पृष्ठ"), href: "/contact" },
      ],
    };
  }

  /* -------------------------- services / prices -------------------------- */
  if (!reply && test(/price|cost|charge|fee|rate|estimate|how much|कीमत|शुल्क|खर्च|अनुमान|दाम|सेवा|service|repair|मरम्मत|jan seva|jan sewa|जन सेवा|about|shop|दुकान/)) {
    const rows = await db.select().from(services).where(eq(services.active, true)).orderBy(asc(services.sortOrder));
    const mobile = rows.filter((r) => r.category === "mobile").slice(0, 6);
    const digital = rows.filter((r) => r.category === "digital").slice(0, 8);
    const line = (r: { nameEn: string; nameHi: string }) => `• ${hi ? r.nameHi : r.nameEn}`;
    reply = {
      intent: "services",
      text: [
        `${t("Mobile Repairing", "मोबाइल मरम्मत")}:`,
        ...mobile.map(line),
        "",
        `${t("Jan Seva Kendra & Photocopy (B&W + Colour)", "जन सेवा केंद्र व फोटोकॉपी (ब्लैक-एंड-व्हाइट + कलर)")}:`,
        ...digital.map(line),
        "",
        t(
          "Mobile Accessories: Covers, mobile skins, tempered glasses, top-brand earphones, chargers & Bluetooth speakers.",
          "मोबाइल एक्सेसरीज़: कवर, मोबाइल स्किन, टेम्पर्ड ग्लास, टॉप-ब्रांड ईयरफोन, चार्जर और ब्लूटूथ स्पीकर।",
        ),
        t(
          "Charges depend on the exact phone model and work required — confirmed at the counter before starting.",
          "शुल्क आपके फोन मॉडल और कार्य पर निर्भर करता है — काम शुरू होने से पहले काउंटर पर बताया जाता है।",
        ),
      ].join("\n"),
      links: [
        { label: t("Mobile Repairing", "मोबाइल मरम्मत"), href: "/services/mobile-repairing" },
        { label: t("Accessories", "एक्सेसरीज़"), href: "/services/mobile-accessories" },
        { label: t("Jan Seva Kendra", "जन सेवा केंद्र"), href: "/services/jan-seva-kendra" },
      ],
    };
  }

  /* ------------------------------- booking -------------------------------- */
  if (!reply && test(/book|appointment|schedule|बुक|अपॉइंटमेंट/)) {
    reply = {
      intent: "booking",
      text: t(
        "You can book a mobile repair or a Jan Seva Kendra service on the Book page — we only need your name, mobile number, the service and a preferred date. We will call or WhatsApp you to confirm.",
        "आप मोबाइल मरम्मत या जन सेवा केंद्र सेवा बुक पृष्ठ पर बुक कर सकते हैं — हमें केवल आपका नाम, मोबाइल नंबर, सेवा और पसंदीदा तिथि चाहिए। हम पुष्टि के लिए आपको कॉल या व्हाट्सएप करेंगे।",
      ),
      links: [{ label: t("Book a service", "सेवा बुक करें"), href: "/book" }],
    };
  }

  /* --------------------------------- links --------------------------------- */
  if (!reply && test(/link|official|website|portal|apply online|लिंक|आधिकारिक|वेबसाइट|पोर्टल/)) {
    reply = {
      intent: "links",
      text: t(
        "All official portals — UP eDistrict, eSathi, PAN (Protean/UTIITSL), UIDAI, Voters' Services and Passport Seva — are listed on the Official Links page. They open in a new tab.",
        "सभी आधिकारिक पोर्टल — यूपी ई-डिस्ट्रिक्ट, eSathi, पैन (Protean/UTIITSL), UIDAI, मतदाता सेवा और पासपोर्ट सेवा — आधिकारिक लिंक पृष्ठ पर हैं। वे नए टैब में खुलते हैं।",
      ),
      links: [{ label: t("Official links", "आधिकारिक लिंक"), href: "/links" }],
    };
  }

  /* -------------------------------- privacy -------------------------------- */
  if (!reply && test(/otp|aadhaar number|share.*(aadhaar|otp)|आधार नंबर|ओटीपी/)) {
    reply = {
      intent: "privacy",
      text: t(
        "Please never share Aadhaar numbers or OTPs here. We only collect your name, mobile number, service and preferred date. Complete Aadhaar e-KYC yourself on the official portal.",
        "कृपया यहाँ आधार नंबर या OTP कभी साझा न करें। हम केवल आपका नाम, मोबाइल नंबर, सेवा और पसंदीदा तिथि लेते हैं। आधार e-KYC स्वयं आधिकारिक पोर्टल पर पूरा करें।",
      ),
      links: [{ label: t("Privacy policy", "गोपनीयता नीति"), href: "/privacy" }],
    };
  }

  if (!reply && process.env.OPENAI_API_KEY) {
    reply = await llmFallback(message, locale, settings);
  }

  const finalReply: ChatReply =
    reply ??
    ({
      intent: "fallback",
      text: t(
        "I can help with opening hours, mobile repair, mobile accessories (covers, skins, tempered glasses, earphones, chargers, speakers), B&W and colour photocopy, document checklists, and Google Maps directions — or message us on WhatsApp directly.",
        "मैं कार्य समय, मोबाइल मरम्मत, मोबाइल एक्सेसरीज़ (कवर, स्किन, टेम्पर्ड ग्लास, ईयरफोन, चार्जर, स्पीकर), ब्लैक-एंड-व्हाइट व कलर फोटोकॉपी, दस्तावेज़ सूची और गूगल मैप रास्ते में मदद कर सकता हूँ — या सीधे व्हाट्सएप करें।",
      ),
      links: [
        { label: t("WhatsApp us", "व्हाट्सएप करें"), href: waUrl },
        { label: t("Contact us", "संपर्क करें"), href: "/contact" },
      ],
    } satisfies ChatReply);

  try {
    await db.insert(chatLogs).values([
      { sessionId, role: "user", message: message.slice(0, 500), intent: finalReply.intent },
      { sessionId, role: "bot", message: finalReply.text.slice(0, 1000), intent: finalReply.intent },
    ]);
  } catch {
    // logging is best-effort
  }
  return finalReply;
}

async function llmFallback(
  message: string,
  locale: Locale,
  settings: { businessNameEn: string; addressEn: string; phone: string; email: string },
): Promise<ChatReply> {
  const base = (process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1").replace(/\/$/, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content: `You are the assistant of ${settings.businessNameEn}, a mobile repair, mobile accessories (covers, skins, tempered glasses, top-brand earphones, chargers, Bluetooth speakers), black-and-white and colour photocopy, and Jan Seva Kendra centre in Lucknow, Uttar Pradesh (${settings.addressEn}, phone ${settings.phone}, email ${settings.email}), open all 7 days. Answer in ${locale === "hi" ? "Hindi" : "English"} in under 120 words. Never ask for Aadhaar numbers, OTPs or documents. Never invent government rules — point to official portals. Never state any price amount — say the cost is confirmed at the counter.`,
          },
          { role: "user", content: message.slice(0, 500) },
        ],
      }),
    });
    const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!res.ok || !text) throw new Error("LLM unavailable");
    return { text, intent: "llm", links: [] };
  } catch {
    return {
      text: locale === "hi" ? "क्षमा करें, अभी मैं उत्तर नहीं दे पा रहा। कृपया हमें कॉल या व्हाट्सएप करें।" : "Sorry, I could not answer that just now. Please call or WhatsApp us.",
      intent: "error",
      links: [{ label: locale === "hi" ? "संपर्क करें" : "Contact us", href: "/contact" }],
    };
  } finally {
    clearTimeout(timer);
  }
}
