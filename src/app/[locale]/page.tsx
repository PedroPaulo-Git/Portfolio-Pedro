import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { TopBar } from "@/components/top-bar";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Experience } from "@/components/experience";
import { Architecture } from "@/components/architecture";
import { Projects } from "@/components/projects";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { links } from "@/lib/links";
import { SITE_URL } from "@/i18n/config";

export default async function Home() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pedro Paulo",
    jobTitle: locale === "pt" ? "Desenvolvedor Full Stack" : "Full Stack Developer",
    url: `${SITE_URL}/${locale}`,
    email: `mailto:${links.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Caruaru", addressRegion: "PE", addressCountry: "BR" },
    sameAs: [links.github, links.linkedin, links.instagram],
    knowsAbout: ["Node.js", "NestJS", "TypeScript", "React", "Next.js", "Google Cloud Pub/Sub", "Microservices"],
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ink-fg"
      >
        Skip to content
      </a>
      <TopBar t={t.topbar} locale={locale} />
      <main id="main" className="overflow-x-clip">
        <Hero t={t.hero} />
        <Marquee label={t.marqueeLabel} />
        <Experience t={t.experience} />
        <Architecture t={t.architecture} />
        <Projects t={t.projects} />
        <About t={t.about} stack={t.stack} />
        <Contact t={t.contact} rights={t.footer.rights} />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
