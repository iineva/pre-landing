import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { copy, getInitialLanguage, persistLanguage } from "./i18n";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => getInitialLanguage());

  useEffect(() => {
    document.documentElement.lang = language;
    persistLanguage(language);
  }, [language]);

  const value = useMemo(() => {
    const t = (key) => copy[language]?.[key] ?? copy.en[key] ?? key;
    return { language, setLanguage, t };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider.");
  }
  return context;
}
