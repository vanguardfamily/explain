import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { JetBrains_Mono, Manrope, Unbounded } from "next/font/google";
import "../globals.css";
import "../home.css";
import "../interior.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getDict } from "@/i18n/translations";
import { LOCALES, DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/locale-context";
import { contactPhone, pageSeo, sameAsUrls } from "@/lib/seo";
import { CITY_COUNTRY, SITE } from "@/lib/site";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-unbounded",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-jetbrains",
  display: "swap",
});

const META_PIXEL_ID = "1479437990693711";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

const META_PIXEL = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface LocaleParams {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: t.site.titleDefault,
      template: `%s — ${SITE.name}`,
    },
    description: t.site.description,
    ...pageSeo(locale, "/", t.site.ogTitle, t.site.description),
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#eaffd0",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  const current = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const t = getDict(current);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE.name,
    description: t.site.description,
    url: SITE.url,
    areaServed: [
      ...SITE.cities.map((city) => ({
        "@type": "City",
        name: `${city}, ${CITY_COUNTRY[city] ?? "Казахстан"}`,
      })),
      ...[...new Set(SITE.cities.map((city) => CITY_COUNTRY[city] ?? "Казахстан"))].map(
        (country) => ({ "@type": "Country", name: country }),
      ),
    ],
    knowsLanguage: ["ru", "kk", "en"],
    inLanguage: current,
    ...(contactPhone()
      ? {
          telephone: contactPhone(),
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: contactPhone(),
              contactType: "customer service",
              availableLanguage: ["ru", "kk", "en"],
              areaServed: "KZ",
            },
          ],
        }
      : {}),
    ...(SITE.email ? { email: SITE.email } : {}),
    ...(process.env.NEXT_PUBLIC_LOGO_URL
      ? { logo: process.env.NEXT_PUBLIC_LOGO_URL }
      : {}),
    ...(sameAsUrls().length > 0 ? { sameAs: sameAsUrls() } : {}),
  };

  return (
    <html
      lang={current}
      className={`${unbounded.variable} ${manrope.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <script
          id="meta-pixel"
          dangerouslySetInnerHTML={{ __html: META_PIXEL }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
            href="#main"
            className="chip sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
          >
            {t.common.skip}
          </a>
        <LocaleProvider locale={current}>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer locale={current} />
        </LocaleProvider>
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
