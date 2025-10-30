import Head from "next/head";
import { useRouter } from "next/router";

import { useLocale } from "./LocaleProvider";

const siteUrl = "https://bridgehire.com";
const socialImage = "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80";

export const SEOHead = () => {
  const { locale, dictionary } = useLocale();
  const { asPath } = useRouter();
  const meta = dictionary.meta;
  const url = `${siteUrl}${asPath === "/" ? "" : asPath}`;

  return (
    <Head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="keywords" content={meta.keywords} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={meta.ogTitle} />
      <meta property="og:description" content={meta.ogDescription} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={locale.replace("-", "_")} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.ogTitle} />
      <meta name="twitter:description" content={meta.ogDescription} />
      <meta name="twitter:image" content={socialImage} />
      <link rel="canonical" href={url} />
      <link rel="icon" href="/favicon.svg" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
    </Head>
  );
};
