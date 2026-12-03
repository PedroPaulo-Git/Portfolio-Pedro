import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/theme-provider";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { locales, SITE_URL } from "@/i18n/config";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Display face from the original portfolio, used for headlines. Only the regular
// cut is shipped: the Fontspring DEMO cuts replace "-" with a "DEMO" glyph and
// are not licensed for production. Heavier weights are synthesized, as before.
const otterco = localFont({
  variable: "--font-otterco",
  display: "swap",
  src: "../../fonts/otterco-regular.otf",
  // The file is a demo cut: punctuation/symbols and the digit "4" render as a "DEMO"
  // stamp (probed glyph by glyph). Only the clean glyphs are mapped to it; everything
  // else falls back to the next face, as the old site did by hand with Arial spans.
  declarations: [
    {
      prop: "unicode-range",
      value: "U+0020, U+002C, U+002E, U+0030-0033, U+0035-003B, U+003F, U+0041-005A, U+0061-007A, U+00C0-00FF",
    },
  ],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary();
  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    authors: [{ name: "Pedro Paulo", url: SITE_URL }],
    keywords: ["Desenvolvedor Full Stack", "Full Stack Developer", "Node.js", "NestJS", "TypeScript", "React", "Next.js", "GCP", "Pub/Sub"],
    alternates: {
      canonical: `/${locale}`,
      languages: { "pt-BR": "/pt", en: "/en", "x-default": "/pt" },
    },
    openGraph: {
      type: "profile",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      url: `/${locale}`,
      siteName: "Pedro Paulo",
      title: t.meta.title,
      description: t.meta.description,
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#efefef" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0f" },
  ],
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  return (
    <html
      lang={locale === "pt" ? "pt-BR" : "en"}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${otterco.variable} antialiased`}
    >
      <body className="bg-dots min-h-dvh font-sans">
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
