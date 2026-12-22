import { ThemeProvider } from 'next-themes';
import type { Metadata } from "next";
import { DEFAULT_LANGUAGE, isValidLanguage } from "@/config/languages";
import { SITE_URL } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import "../globals.css";

type LayoutParams = { params: { locale: string } };

const getLocale = ({ locale }: LayoutParams["params"]) =>
  isValidLanguage(locale) ? locale : DEFAULT_LANGUAGE;

export function generateMetadata({ params }: LayoutParams): Metadata {
  const locale = getLocale(params);
  const { title, description } = getDictionary(locale).meta;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { cs: "/cs", en: "/en" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      type: "profile",
      images: [{ url: `/images/og-${locale}.jpg`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * First visit in a session: show the back before the first paint, then let the
 * card's own transition turn it over. Runs without React, so a slow or failed
 * bundle can never leave the card on the wrong side.
 */
const introScript = `(function () {
  try {
    if (sessionStorage.getItem('cardIntroPlayed')) return;
    sessionStorage.setItem('cardIntroPlayed', 'true');
    if (/[?&]section=tech/.test(location.search)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var root = document.documentElement;
    root.dataset.intro = '';
    document.addEventListener('DOMContentLoaded', function () {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { delete root.dataset.intro; });
      });
    });
  } catch (e) {}
})()`;

export default function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & LayoutParams>) {
  return (
    <html lang={getLocale(params)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
