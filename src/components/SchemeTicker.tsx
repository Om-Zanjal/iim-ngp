import React from 'react';
import { ShieldCheck, HeartPulse, Sparkles, Activity } from 'lucide-react';
import { Language } from '../locales/translations';

interface SchemeTickerProps {
  lang: Language;
}

export const SchemeTicker: React.FC<SchemeTickerProps> = ({ lang }) => {
  const schemes = lang === 'en' ? [
    { name: "Ayushman Bharat PM-JAY", detail: "Provides cashless cover of up to ₹5 Lakh per family per year for secondary & tertiary hospitalisation." },
    { name: "Janani Suraksha Yojana (JSY)", detail: "Safe motherhood intervention promoting institutional delivery with direct cash assistance." },
    { name: "Mission Indradhanush", detail: "Intensified immunization drive reaching children and pregnant women with life-saving vaccines." },
    { name: "National TB Elimination Programme (NTEP)", detail: "Free tuberculosis diagnosis, treatment, and Nikshay Poshan support of ₹500/month." },
    { name: "PM Surakshit Matritva Abhiyan (PMSMA)", detail: "Comprehensive and quality antenatal care (ANC) for pregnant women on the 9th of every month." },
    { name: "Rashtriya Bal Swasthya Karyakram (RBSK)", detail: "Early screening of children (0-18 years) for 4 Ds: Defects, Diseases, Deficiencies, Delays." },
    { name: "ABHA ID Campaign", detail: "Generate your 14-digit Ayushman Bharat Health Account today for a seamless, secure medical history." }
  ] : [
    { name: "आयुष्मान भारत PM-JAY", detail: "माध्यमिक और तृतीयक अस्पताल में भर्ती के लिए प्रति वर्ष प्रति परिवार ₹5 लाख तक का कैशलेस कवर प्रदान करता है।" },
    { name: "जननी सुरक्षा योजना (JSY)", detail: "प्रत्यक्ष नकद सहायता के साथ संस्थागत प्रसव को बढ़ावा देकर सुरक्षित मातृत्व पहल।" },
    { name: "मिशन इंद्रधनुष", detail: "जीवन रक्षक टीकों के साथ बच्चों और गर्भवती महिलाओं तक पहुंचने वाला सघन टीकाकरण अभियान।" },
    { name: "राष्ट्रीय टीबी उन्मूलन कार्यक्रम", detail: "मुफ्त तपेदिक निदान, उपचार और ₹500/माह की निक्षय पोषण सहायता।" },
    { name: "प्रधानमंत्री सुरक्षित मातृत्व अभियान", detail: "हर महीने की 9 तारीख को गर्भवती महिलाओं के लिए व्यापक और गुणवत्तापूर्ण प्रसव पूर्व देखभाल (ANC)।" },
    { name: "राष्ट्रीय बाल स्वास्थ्य कार्यक्रम (RBSK)", detail: "बच्चों (0-18 वर्ष) की 4 डी (विकार, बीमारी, कमी, विकास में देरी) के लिए शीघ्र जांच।" },
    { name: "आभा आईडी अभियान", detail: "निर्बाध, सुरक्षित चिकित्सा इतिहास के लिए आज ही अपना 14-अंकीय आयुष्मान भारत स्वास्थ्य खाता बनाएं।" }
  ];

  return (
    <div className="relative w-full bg-blue-950 border-b border-blue-900 text-white overflow-hidden py-2 px-4 select-none">
      {/* Badge/Header block */}
      <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center bg-red-600 text-white font-bold px-3 text-xs tracking-wider border-r border-red-700 shadow-lg">
        <HeartPulse className="w-3.5 h-3.5 mr-1 animate-pulse" />
        <span>{lang === 'en' ? 'GOV SCHEMES' : 'सरकारी योजनाएं'}</span>
      </div>

      {/* Marquee Wrapper */}
      <div className="flex w-full pl-36 whitespace-nowrap overflow-hidden">
        <div className="flex animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused] cursor-pointer space-x-12">
          {schemes.map((scheme, idx) => (
            <div key={idx} className="inline-flex items-center space-x-2 text-sm">
              <span className="inline-flex items-center justify-center bg-blue-900/60 text-blue-200 border border-blue-800/80 rounded px-2 py-0.5 text-xs font-semibold">
                <ShieldCheck className="w-3 h-3 mr-1 text-teal-400" />
                {scheme.name}
              </span>
              <span className="text-slate-400 font-medium">|</span>
              <span className="text-slate-200 font-medium">{scheme.detail}</span>
              <span className="text-red-500 font-extrabold mx-4">★</span>
            </div>
          ))}
          {/* Duplicate for infinite loop spacing */}
          {schemes.map((scheme, idx) => (
            <div key={`dup-${idx}`} className="inline-flex items-center space-x-2 text-sm">
              <span className="inline-flex items-center justify-center bg-blue-900/60 text-blue-200 border border-blue-800/80 rounded px-2 py-0.5 text-xs font-semibold">
                <ShieldCheck className="w-3 h-3 mr-1 text-teal-400" />
                {scheme.name}
              </span>
              <span className="text-slate-400 font-medium">|</span>
              <span className="text-slate-200 font-medium">{scheme.detail}</span>
              <span className="text-red-500 font-extrabold mx-4">★</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
