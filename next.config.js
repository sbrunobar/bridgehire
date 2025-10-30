/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ["en", "pt-BR", "es"],
    defaultLocale: "pt-BR",
    localeDetection: true
  },
  images: {
    domains: ["images.unsplash.com"]
  }
};

module.exports = nextConfig;
