import Image from "next/image";
import { motion } from "framer-motion";

import { useLocale } from "./LocaleProvider";

const locales = [
  { code: "en" as const, label: "EN", flagSrc: "/flags/us.svg", flagAlt: "United States flag" },
  { code: "pt-BR" as const, label: "PT", flagSrc: "/flags/br.svg", flagAlt: "Brazil flag" },
  { code: "es" as const, label: "ES", flagSrc: "/flags/es.svg", flagAlt: "Spain flag" }
];

type LanguageSwitcherProps = {
  appearance?: "dark" | "light";
};

// LanguageSwitcher allows toggling locales with animated pill feedback.
export const LanguageSwitcher = ({ appearance = "dark" }: LanguageSwitcherProps) => {
  const { locale, switchLocale } = useLocale();

  const baseClass =
    appearance === "light"
      ? "border-primary/20 bg-white text-primary"
      : "border-white/25 bg-white/10 text-white";
  const activeBackgroundClass = appearance === "light" ? "bg-primary" : "bg-white";
  const activeTextClass = appearance === "light" ? "text-white" : "text-primary";
  const inactiveTextClass = appearance === "light" ? "text-primary" : "text-white";

  return (
    <div className={`relative flex items-center gap-1 rounded-full border px-1 py-1 text-sm backdrop-blur ${baseClass}`}>
      {locales.map(({ code, label, flagSrc, flagAlt }) => {
        const active = locale === code;
        return (
          <button
            key={code}
            onClick={() => switchLocale(code)}
            className={`relative z-10 flex h-8 items-center justify-center gap-1 rounded-full px-3 font-medium transition-colors ${
              active ? activeTextClass : inactiveTextClass
            }`}
            aria-pressed={active}
            type="button"
          >
            {active && (
              <motion.span
                layoutId="locale-pill"
                className={`absolute inset-0 rounded-full shadow-soft ${activeBackgroundClass}`}
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
            <span className="relative flex items-center">
              <Image src={flagSrc} alt={flagAlt} width={18} height={12} className="rounded-sm" />
            </span>
            <span className="relative text-xs leading-tight tracking-wide">{label}</span>
          </button>
        );
      })}
    </div>
  );
};
