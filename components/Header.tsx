import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { AnimatePresence, motion } from "framer-motion";

import { BrandLogo } from "./BrandLogo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLocale } from "./LocaleProvider";

const navItems = [
  { id: "home", label: "nav.home" },
  { id: "about", label: "nav.about" },
  { id: "how-it-works", label: "nav.howItWorks" },
  { id: "sectors", label: "nav.sectors" },
  { id: "why", label: "nav.why" },
  { id: "testimonials", label: "nav.testimonials" },
  { id: "contact", label: "nav.contact" }
];

export const Header = () => {
  const { t } = useLocale();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [router.asPath]);

  const navVariant = {
    initial: { opacity: 0, y: -16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } }
  };

  const wrapperClass = "bg-white shadow-soft";
  const navLinkBase = "text-ink/80 transition hover:text-primary";

  const mobileTriggerClass =
    "lg:hidden flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-white text-primary transition hover:border-primary/35 hover:bg-primary/5";

  return (
    <motion.header
      variants={navVariant}
      initial="initial"
      animate="animate"
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${wrapperClass}`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="#home" className="group flex items-center gap-1.5">
          <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 shadow-soft ring-1 ring-white/50">
            <BrandLogo size={44} priority />
          </span>
          <span className="flex flex-col items-start leading-none">
            <span className="font-display text-base font-bold uppercase tracking-[0.02em] text-primary md:text-lg">
              BridgeHire
            </span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-accent md:text-[0.75rem]">
              Global
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={`relative text-sm font-medium transition ${navLinkBase}`}>
              <span>{t(label)}</span>
              <motion.span
                className="absolute -bottom-2 left-0 h-0.5 w-full bg-accent"
                initial={{ scaleX: 0, originX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher appearance="light" />
        </div>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className={mobileTriggerClass}
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-6 rounded-full bg-current transition ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span className={`block h-0.5 w-6 rounded-full bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
            <span
              className={`block h-0.5 w-6 rounded-full bg-current transition ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="px-4 pb-6 lg:hidden"
          >
            <div className="rounded-3xl bg-gradient-overlay p-6 text-white">
              <div className="space-y-4">
                {navItems.map(({ id, label }) => (
                  <a key={id} href={`#${id}`} className="block text-lg font-semibold text-white/90">
                    {t(label)}
                  </a>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-center">
                <LanguageSwitcher />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
