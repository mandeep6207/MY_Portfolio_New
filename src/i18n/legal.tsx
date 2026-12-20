import type { ReactNode } from "react";
import { legal } from "./content";
import type { Locale } from "./translations";
import type { LegalPageId } from "../lib/route";
import { legalHref } from "../lib/route";

export type LegalSection = { title: string; body: ReactNode };
export type LegalDoc = {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  sections: LegalSection[];
};

function Link({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="legal-link" href={href} data-cursor>
      {children}
    </a>
  );
}

function contact(locale: Locale) {
  return (
    <p>
      {legal.name}
      <br />
      {legal.city[locale]}, {legal.country[locale]}
      <br />
      <Link href={`mailto:${legal.email}`}>{legal.email}</Link>
    </p>
  );
}

function imprint(locale: Locale): LegalDoc {
  const hi = locale === "hi";
  return {
    eyebrow: hi ? "जानकारी" : "Information",
    title: hi ? "कानूनी जानकारी" : "Imprint",
    intro: (
      <p className="text-muted">
        {hi
          ? "यह व्यक्तिगत पोर्टफोलियो Mandeep Kumar द्वारा संचालित है।"
          : "This personal portfolio is operated by Mandeep Kumar."}
      </p>
    ),
    sections: [
      { title: hi ? "संचालक" : "Operator", body: contact(locale) },
      {
        title: hi ? "होस्टिंग" : "Hosting",
        body: (
          <p>
            {hi
              ? "वेबसाइट Vercel पर होस्ट की गई है। होस्टिंग प्रदाता के बारे में अधिक जानकारी के लिए "
              : "This website is hosted on Vercel. For more information about the hosting provider, see "}
            <Link href="https://vercel.com/legal/privacy-policy">Vercel Privacy Policy</Link>.
          </p>
        ),
      },
      {
        title: hi ? "बाहरी लिंक" : "External links",
        body: (
          <p>
            {hi
              ? "इस साइट में बाहरी वेबसाइटों के लिंक हैं। उन वेबसाइटों की सामग्री और गोपनीयता प्रथाओं के लिए उनके संचालक जिम्मेदार हैं।"
              : "This site contains links to external websites. Their respective operators are responsible for their content and privacy practices."}
          </p>
        ),
      },
    ],
  };
}

function privacy(locale: Locale): LegalDoc {
  const hi = locale === "hi";
  const sections: LegalSection[] = [
    {
      title: hi ? "1. डेटा नियंत्रक" : "1. Data controller",
      body: (
        <>
          <p>{hi ? "इस वेबसाइट के संबंध में संपर्क:" : "For privacy questions about this website, contact:"}</p>
          {contact(locale)}
        </>
      ),
    },
    {
      title: hi ? "2. वेबसाइट होस्टिंग" : "2. Website hosting",
      body: (
        <>
          <p>
            {hi
              ? "यह वेबसाइट Vercel पर होस्ट है। वेबसाइट अनुरोधों को पूरा करने और सेवा की सुरक्षा तथा विश्वसनीयता बनाए रखने के लिए होस्टिंग प्रदाता तकनीकी डेटा, जैसे अनुरोध और सर्वर लॉग, प्रोसेस कर सकता है।"
              : "This website is hosted by Vercel. To deliver the site and maintain service security and reliability, the hosting provider may process technical data such as requests and server logs."}
          </p>
          <p>
            {hi ? "Vercel की जानकारी: " : "See Vercel's information: "}
            <Link href="https://vercel.com/legal/privacy-policy">Privacy Policy</Link>.
          </p>
        </>
      ),
    },
    {
      title: hi ? "3. संपर्क फ़ॉर्म और ईमेल" : "3. Contact form and email",
      body: (
        <>
          <p>
            {hi
              ? "यदि आप संपर्क फ़ॉर्म भेजते हैं, तो आपके द्वारा दर्ज नाम, ईमेल पता, विषय और संदेश का उपयोग आपकी पूछताछ का उत्तर देने के लिए किया जाता है। फ़ॉर्म UseSend के माध्यम से भेजा जाता है। सीधे ईमेल करने पर आपके ईमेल प्रदाता भी संदेश के प्रसारण में शामिल होते हैं।"
              : "If you submit the contact form, the name, email address, subject and message you provide are used to respond to your enquiry. The form is delivered through UseSend. If you email directly, your email provider is also involved in transmitting the message."}
          </p>
          <p>
            {hi
              ? "केवल वही जानकारी दें जो आपके अनुरोध का उत्तर देने के लिए आवश्यक है।"
              : "Please provide only the information needed to respond to your request."}
          </p>
        </>
      ),
    },
    {
      title: hi ? "4. कुकीज़ और विश्लेषण" : "4. Cookies and analytics",
      body: (
        <p>
          {hi
            ? "यह साइट भाषा की पसंद को आपके ब्राउज़र के localStorage में रख सकती है। यह मान सर्वर को नहीं भेजा जाता। इस कोड में विज्ञापन या analytics script शामिल नहीं है। यदि Umami analytics को बाहरी रूप से सक्षम किया गया हो, तो संपर्क फ़ॉर्म सबमिशन इवेंट भेजा जा सकता है। होस्टिंग और बाहरी सेवाओं द्वारा आवश्यक तकनीकी processing अलग हो सकती है।"
            : "This site may store your language preference in your browser's localStorage. That value is not sent to the server. No advertising or analytics script is included in this repository. If Umami analytics is enabled externally, a contact-form submission event may be sent. Necessary technical processing by hosting and external services may also occur."}
        </p>
      ),
    },
    {
      title: hi ? "5. बाहरी फ़ॉन्ट और लिंक" : "5. External fonts and links",
      body: (
        <p>
          {hi
            ? "साइट के कुछ फ़ॉन्ट Fontshare से लोड होते हैं, इसलिए आपका ब्राउज़र फ़ॉन्ट फ़ाइलों का अनुरोध सीधे उस सेवा से कर सकता है। बाहरी लिंक खोलने पर संबंधित वेबसाइट की गोपनीयता नीति लागू होती है।"
            : "Some fonts used by this site are loaded from Fontshare, so your browser may request font files directly from that service. When you follow an external link, that website's privacy policy applies."}
        </p>
      ),
    },
    {
      title: hi ? "6. आपके अनुरोध" : "6. Your requests",
      body: (
        <p>
          {hi
            ? "संपर्क जानकारी के संबंध में प्रश्न या अनुरोध के लिए ऊपर दिए गए ईमेल पते पर लिखें।"
            : "For questions or requests concerning information submitted through the contact form, write to the email address above."}
        </p>
      ),
    },
  ];

  return {
    eyebrow: hi ? "जानकारी" : "Information",
    title: hi ? "गोपनीयता नीति" : "Privacy",
    intro: (
      <p className="text-muted">
        {hi ? "अपडेट: " : "Updated: "}
        {legal.updated[locale]}
      </p>
    ),
    sections,
  };
}

export function getLegalDoc(page: LegalPageId, locale: Locale): LegalDoc {
  return page === "imprint" ? imprint(locale) : privacy(locale);
}
