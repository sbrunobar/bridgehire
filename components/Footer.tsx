import Link from "next/link";

import { BrandLogo } from "./BrandLogo";
import { useLocale } from "./LocaleProvider";

export const Footer = () => {
  const { dictionary } = useLocale();
  const { footer, hero, contact } = dictionary;
  const contactDetails = contact.details;

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-16 lg:flex-row lg:items-start lg:justify-between lg:px-10">
        <div className="max-w-lg space-y-6">
          <div className="flex items-center gap-4">
            <span className="relative flex h-16 w-16 items-center justify-center rounded-3xl bg-white/95 shadow-soft ring-1 ring-white/40">
              <BrandLogo size={48} />
            </span>
            <div className="flex flex-col leading-none">
              <p className="font-display text-lg font-bold uppercase tracking-[0.04em] text-white md:text-xl">
                BridgeHire
              </p>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-accent md:text-xs">Global</p>
            </div>
          </div>
          <p className="text-white/70 text-balance">{hero.subtitle}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
            <span className="rounded-full bg-white/10 px-4 py-2 text-white">
              {footer.partner}
            </span>
            <Link
              href={`https://${footer.website}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 transition hover:border-accent hover:text-accent"
            >
              {footer.website}
            </Link>
          </div>
        </div>

        <div className="grid gap-8 text-sm text-white/70 sm:grid-cols-2 lg:text-left">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/50">BridgeHire</p>
            <p className="font-medium text-white">{footer.company}</p>
            <p>{footer.address}</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/50">{contactDetails.headline}</p>
            <p>
              <span className="font-medium text-white">{contactDetails.phoneLabel}:</span> {contactDetails.phone}
            </p>
            <p>
              <span className="font-medium text-white">{contactDetails.emailLabel}:</span> {contactDetails.email}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p>
            &copy; {new Date().getFullYear()} {dictionary.brand.name}. {footer.rights}
          </p>
          <p className="text-white/40">{dictionary.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
