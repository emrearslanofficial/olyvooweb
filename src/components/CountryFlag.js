import React from "react";

// Lightweight inline SVG flags (CSP-safe, zero external requests, crisp on Windows/macOS/iOS/Android).
const FLAGS = {
  TR: (
    <>
      <rect width="24" height="16" fill="#E30A17" />
      <circle cx="10.2" cy="8" r="4" fill="#FFFFFF" />
      <circle cx="11.2" cy="8" r="3.2" fill="#E30A17" />
      <polygon points="14.2,8 16.4,7.2 15.1,9.1 15.1,6.9 16.4,8.8" fill="#FFFFFF" />
    </>
  ),
  IT: (
    <>
      <rect width="8" height="16" x="0" fill="#009246" />
      <rect width="8" height="16" x="8" fill="#FFFFFF" />
      <rect width="8" height="16" x="16" fill="#CE2B37" />
    </>
  ),
  JP: (
    <>
      <rect width="24" height="16" fill="#FFFFFF" />
      <circle cx="12" cy="8" r="4.5" fill="#BC002D" />
    </>
  ),
  FR: (
    <>
      <rect width="8" height="16" x="0" fill="#0055A4" />
      <rect width="8" height="16" x="8" fill="#FFFFFF" />
      <rect width="8" height="16" x="16" fill="#EF4135" />
    </>
  ),
  DE: (
    <>
      <rect width="24" height="5.4" y="0" fill="#111111" />
      <rect width="24" height="5.4" y="5.3" fill="#DD0000" />
      <rect width="24" height="5.4" y="10.6" fill="#FFCE00" />
    </>
  ),
  US: (
    <>
      <rect width="24" height="16" fill="#B22234" />
      <rect width="24" height="2" y="2" fill="#FFFFFF" />
      <rect width="24" height="2" y="6" fill="#FFFFFF" />
      <rect width="24" height="2" y="10" fill="#FFFFFF" />
      <rect width="24" height="2" y="14" fill="#FFFFFF" />
      <rect width="10" height="8" fill="#3C3B6E" />
    </>
  ),
  KR: (
    <>
      <rect width="24" height="16" fill="#FFFFFF" />
      <circle cx="12" cy="8" r="3.6" fill="#CD2E3A" />
      <path d="M8.4 8a3.6 3.6 0 0 0 7.2 0z" fill="#0047A0" />
    </>
  ),
  ES: (
    <>
      <rect width="24" height="4" y="0" fill="#AA151B" />
      <rect width="24" height="8" y="4" fill="#F1BF00" />
      <rect width="24" height="4" y="12" fill="#AA151B" />
    </>
  ),
  BR: (
    <>
      <rect width="24" height="16" fill="#009B3A" />
      <polygon points="12,2.5 21,8 12,13.5 3,8" fill="#FEDF00" />
      <circle cx="12" cy="8" r="3.2" fill="#002776" />
    </>
  ),
  GB: (
    <>
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="4.2" />
      <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="2.4" />
    </>
  ),
  SA: (
    <>
      <rect width="24" height="16" fill="#006C35" />
      <rect x="5" y="10.2" width="14" height="1.4" rx="0.7" fill="#FFFFFF" />
      <rect x="6" y="5.5" width="12" height="3" rx="1" fill="#FFFFFF" opacity="0.85" />
    </>
  ),
  CN: (
    <>
      <rect width="24" height="16" fill="#DE2910" />
      <polygon points="5.5,3 6.3,5.4 8.8,5.4 6.8,6.9 7.5,9.2 5.5,7.8 3.5,9.2 4.2,6.9 2.2,5.4 4.7,5.4" fill="#FFDE00" />
    </>
  ),
};

const LANG_TO_COUNTRY = {
  tr: "TR",
  en: "GB",
  de: "DE",
  "pt-BR": "BR",
  "es-419": "ES",
  "fr-FR": "FR",
  "zh-CN": "CN",
  ar: "SA",
};

export const getCountryForLang = (langCode) => LANG_TO_COUNTRY[langCode] || "GB";

const CountryFlag = ({ code, className = "w-5 h-3.5" }) => {
  const artwork = FLAGS[code];
  if (!artwork) return null;
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} rounded-[3px] shrink-0 border border-white/15 block`}
      aria-hidden="true"
    >
      {artwork}
    </svg>
  );
};

export default CountryFlag;
