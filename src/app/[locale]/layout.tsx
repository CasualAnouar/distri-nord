import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { fontVariables } from "../fonts";
import "../globals.css";
import { isLocale, locales } from "@/i18n/dict";
import { LocaleProvider } from "@/i18n/locale";
import { StoreProvider } from "@/lib/store";
import { getStoreConfig, publicConfig } from "@/lib/server/data";
import { Header } from "@/components/Header";
import { SITE_URL } from "@/lib/site-url";

// Title and description come from the seller's texts (Paramètres), in the page's language.
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { settings } = await getStoreConfig();
  const title = `${settings.storeName[locale]} · ${settings.tagline[locale]}`;
  const description = settings.heroText[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: `/${locale}`, languages: { fr: "/fr", ar: "/ar", "x-default": "/fr" } },
    openGraph: { title, description, siteName: settings.storeName[locale], locale: locale === "ar" ? "ar_MA" : "fr_MA", type: "website" },
  };
}

export const viewport: Viewport = { themeColor: "#0b2654" };

// Pages are built once and kept in the cache. Every change (dashboard edits, and orders that move
// stock) refreshes them at once, so the hourly rebuild is only a safety net for edits made outside
// the dashboard.
export const revalidate = 3600;

// Only /fr and /ar exist: any other first segment is a 404 (src/app/global-not-found.tsx).
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const config = publicConfig(await getStoreConfig());
  // Tells search engines what the shop is (name, phone, city), from the seller's own settings.
  const { settings } = config;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: settings.storeName[locale],
    description: settings.heroText[locale],
    url: `${SITE_URL}/${locale}`,
    telephone: settings.whatsapp.linkPhone || undefined,
    paymentAccepted: "Cash",
    areaServed: config.cities.filter((c) => c.active).map((c) => c[locale]),
  };
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={fontVariables}>
      <body className="min-h-dvh antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <LocaleProvider locale={locale}>
          <StoreProvider initialConfig={config}>
            <Header />
            {children}
          </StoreProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
