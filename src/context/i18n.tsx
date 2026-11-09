import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { STRINGS, resolve } from "@/data/content";
import type { I18nKey, Lang, Localized } from "@/data/content";

type I18n = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: I18nKey) => string;
  pick: (value: Localized) => string;
};

const I18nContext = createContext<I18n>({
  lang: "en",
  setLang: () => {},
  t: (key) => STRINGS.en[key],
  pick: (value) => resolve(value, "en"),
});

export function useI18n() {
  return useContext(I18nContext);
}

/** Path is the source of truth for the locale: `/` is English, `/id` is Indonesian. */
export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang: (next) => {
        try {
          localStorage.setItem("lang", next);
        } catch {
          // ignore storage errors (private mode, etc.)
        }
        navigate(next === "id" ? "/id" : "/");
      },
      t: (key) => STRINGS[lang][key],
      pick: (value) => resolve(value, lang),
    }),
    [lang, navigate],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}