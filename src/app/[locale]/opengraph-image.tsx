import { ImageResponse } from "next/og";
import { hasLocale, locales } from "@/i18n/config";
import pt from "@/i18n/dictionaries/pt";
import en from "@/i18n/dictionaries/en";

export const alt = "Pedro Paulo · Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEn = hasLocale(locale) && locale === "en";
  const t = isEn ? en : pt;
  const role = isEn ? "Full Stack Developer" : "Desenvolvedor Full Stack";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#efefef",
          color: "#141414",
          backgroundImage: "radial-gradient(rgba(190,190,190,0.8) 1px, transparent 1.2px)",
          backgroundSize: "6px 6px",
        }}
      >
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              background: "#ffffff",
              borderRadius: 999,
              padding: "14px 26px",
              fontSize: 26,
              color: "#5f5f66",
              transform: "rotate(-6deg)",
              boxShadow: "0 10px 30px -12px rgba(0,0,0,0.25)",
            }}
          >
            {t.hero.hello}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>Pedro Paulo</div>
          <div style={{ fontSize: 46, marginTop: 6, color: "#8a8787" }}>{role}</div>
          <div style={{ fontSize: 28, marginTop: 30, color: "#5f5f66" }}>{t.meta.ogTagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
