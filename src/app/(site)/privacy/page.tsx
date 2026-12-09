import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";
import { getSettings } from "@/lib/settings";
import { todayISO } from "@/lib/utils";

export const generateMetadata = (): Promise<Metadata> => pageMeta("privacy");

export const dynamic = "force-dynamic";

export default async function PrivacyPage() {
  const locale = await readLocale();
  const t = getDict(locale);
  const settings = await getSettings();
  const hi = locale === "hi";
  const sections = hi
    ? [
        { title: "1. हम कौन हैं", body: `${settings.businessNameHi} (${hi ? settings.addressHi : settings.addressEn}) उत्तर प्रदेश में एक निजी मोबाइल मरम्मत और डिजिटल सेवा केंद्र है। यह वेबसाइट किसी सरकारी विभाग की नहीं है।` },
        { title: "2. हम कौन सी जानकारी लेते हैं", body: "जब आप बुकिंग, पूछताछ या समीक्षा फॉर्म भरते हैं तो हम केवल आपका नाम, मोबाइल नंबर, चुनी गई सेवा, पसंदीदा तिथि और विवरण (वैकल्पिक) लेते हैं। पूछताछ फॉर्म में ईमेल वैकल्पिक है। हम इस वेबसाइट पर आधार नंबर, OTP, पैन स्कैन या कोई पहचान दस्तावेज़ नहीं लेते; ऐसी जानकारी वाले फॉर्म अस्वीकार किए जाते हैं।" },
        { title: "3. जानकारी का उपयोग", body: "आपकी जानकारी का उपयोग केवल आपके अनुरोध को संसाधित करने, अनुमान या दस्तावेज़ सूची की पुष्टि करने, स्थिति अपडेट भेजने और शिकायतों का जवाब देने के लिए किया जाता है। यह व्यवसाय के स्वामी को सूचित करने के लिए व्हाट्सएप बिज़नेस API और ईमेल (SMTP) के माध्यम से सुरक्षित रूप से भेजी जा सकती है।" },
        { title: "4. स्टोरेज और बनाए रखना", body: "डेटा हमारे डेटाबेस (PostgreSQL) में संग्रहीत होता है। बुकिंग रिकॉर्ड आपके अनुरोध को पूरा करने और व्यापारिक रिकॉर्ड रखने के लिए बनाए रखे जाते हैं। आप डिलीट का अनुरोध कर सकते हैं; कानूनी रूप से आवश्यक रिकॉर्ड को छोड़कर।" },
        { title: "5. सरकारी पोर्टल और तीसरे पक्ष", body: "सरकारी आवेदन आधिकारिक पोर्टल पर आपकी सहमति से किए जाते हैं। आधार e-KYC, OTP और दस्तावेज़ अपलोड आवेदक द्वारा आधिकारिक वेबसाइट पर ही पूरा किया जाता है। बाहरी लिंक की अपनी गोपनीयता नीतियाँ होती हैं।" },
        { title: "6. कुकीज़", body: "हम केवल एक आवश्यक कुकी (भाषा प्राथमिकता) और स्वामी लॉगिन के लिए एक सुरक्षित सत्र कुकी का उपयोग करते हैं। कोई विज्ञापन या ट्रैकिंग कुकी नहीं है।" },
        { title: "7. सुरक्षा", body: "फॉर्म सर्वर-साइड सत्यापन, दर-सीमा और हनीपॉट से सुरक्षित हैं। स्वामी लॉगिन हैश वाले पासवर्ड और HttpOnly सत्र कुकीज़ का उपयोग करता है। API कुंजी केवल सर्वर पर रहती हैं।" },
        { title: "8. आपके अधिकार और संपर्क", body: `अपनी जानकारी देखने, सुधारने या हटाने के लिए ${settings.phone} पर कॉल करें या ${settings.email} पर लिखें।` },
      ]
    : [
        { title: "1. Who we are", body: `${settings.businessNameEn} (${settings.addressEn}) is a private mobile repair and digital service centre in Uttar Pradesh. This website is not a government website.` },
        { title: "2. What we collect", body: "When you use the booking, enquiry or review forms we collect only your name, mobile number, the chosen service, a preferred date and an optional description. Email is optional on the enquiry form. We never collect Aadhaar numbers, OTPs, PAN scans or identity documents on this website; forms containing such data are rejected." },
        { title: "3. How we use it", body: "Your information is used only to process your request, confirm an estimate or document checklist, send status updates and respond to complaints. It may be sent securely to the business owner via the WhatsApp Business API and email (SMTP) for notification purposes." },
        { title: "4. Storage and retention", body: "Data is stored in our PostgreSQL database. Booking records are retained to fulfil your request and keep business records. You may request deletion, except for records we must keep by law." },
        { title: "5. Government portals and third parties", body: "Government applications are filed on the official portal with your consent. Aadhaar e-KYC, OTPs and document uploads are completed by you on the official website only. External links have their own privacy policies." },
        { title: "6. Cookies", body: "We use only an essential language-preference cookie and a secure session cookie for owner login. There are no advertising or tracking cookies." },
        { title: "7. Security", body: "Forms are protected by server-side validation, rate limiting and a honeypot. Owner login uses hashed passwords and HttpOnly session cookies. API keys stay on the server." },
        { title: "8. Your rights and contact", body: `To view, correct or delete your information, call ${settings.phone} or write to ${settings.email}.` },
      ];

  return (
    <>
      <PageHero eyebrow={t.footer.privacy} title={t.privacy.title} subtitle={`${t.privacy.updated}: ${todayISO()}`} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-xl font-extrabold text-navy-900">{s.title}</h2>
              <p className="mt-2 leading-relaxed text-slate-700">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
