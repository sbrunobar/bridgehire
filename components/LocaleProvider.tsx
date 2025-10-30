import { createContext, ReactNode, useContext, useMemo } from "react";
import { useRouter } from "next/router";

import en from "../public/locales/en/common.json";
import es from "../public/locales/es/common.json";
import ptBR from "../public/locales/pt-BR/common.json";

type LocaleKey = "en" | "pt-BR" | "es";

type Dictionary = typeof en;

type LocaleContextType = {
  locale: LocaleKey;
  dictionary: Dictionary;
  t: (path: string) => string;
  switchLocale: (locale: LocaleKey) => Promise<void>;
};

const dictionaries: Record<LocaleKey, Dictionary> = {
  en,
  "pt-BR": ptBR,
  es
};

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

const resolvePath = (source: Record<string, any>, path: string) =>
  path.split(".").reduce<any>((acc, key) => (acc && key in acc ? acc[key] : undefined), source);

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const activeLocale = (router.locale as LocaleKey) ?? "pt-BR";

  const value = useMemo(() => {
    const dictionary = dictionaries[activeLocale] ?? dictionaries["pt-BR"];
    const t = (path: string) => {
      const resolved = resolvePath(dictionary, path);
      return typeof resolved === "string" ? resolved : path;
    };

    const switchLocale = async (locale: LocaleKey) => {
      if (locale === activeLocale) return;
      await router.push(router.asPath, router.asPath, { locale });
    };

    return { locale: activeLocale, dictionary, t, switchLocale };
  }, [activeLocale, router]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export const useLocale = () => {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return ctx;
};
