import React, { createContext, useContext, useState, useEffect } from "react";
import { translations, SUPPORTED_LANGS, detectInitialLang } from "../i18n/translations";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(detectInitialLang);

  const setLang = (next) => {
    const valid = SUPPORTED_LANGS.some((l) => l.code === next) ? next : "en";
    setLangState(valid);
  };

  useEffect(() => {
    try {
      localStorage.setItem("olyvoo_lang", lang);
    } catch (e) {}
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    }
  }, [lang]);

  const t = translations[lang] || translations.en;
  const isRTL = lang === "ar";

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL, languages: SUPPORTED_LANGS }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
