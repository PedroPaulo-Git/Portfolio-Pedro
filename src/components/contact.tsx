import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { links } from "@/lib/links";
import { Reveal } from "./reveal";
import { GitHub, Instagram, LinkedIn, Mail, WhatsApp } from "./icons";

export function Contact({ t, rights }: { t: Dictionary["contact"]; rights: string }) {
  const wa = `https://wa.me/${links.whatsapp}?text=${encodeURIComponent(t.whatsappMessage)}`;
  const socials = [
    { href: links.instagram, label: "Instagram", Icon: Instagram },
    { href: links.github, label: "GitHub", Icon: GitHub },
    { href: links.linkedin, label: "LinkedIn", Icon: LinkedIn },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-dots relative -mt-20 pt-20" style={{ zIndex: 20 }}>
      <div className="mx-auto max-w-6xl px-4 pt-20 pb-10 text-center sm:px-6 sm:pt-28">
        <Reveal>
          <div className="mx-auto grid size-28 place-items-center rounded-full bg-gradient-to-t from-panel-soft to-panel shadow-soft">
            <Image src="/icons/handshake.png" alt="" width={80} height={80} className="w-20 dark:invert" />
          </div>
          <h2 id="contact-title" className="text-gradient mx-auto mt-8 max-w-3xl font-display text-4xl leading-[1.08] font-semibold tracking-tight sm:text-6xl">
            {t.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-muted">{t.description}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${links.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm text-ink-fg shadow-soft transition-transform hover:-translate-y-0.5"
            >
              <Mail width={16} height={16} /> {t.email}
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-pill px-6 py-3.5 text-sm shadow-soft transition-transform hover:-translate-y-0.5"
            >
              <WhatsApp width={16} height={16} /> {t.whatsapp}
            </a>
          </div>
        </Reveal>

        <footer className="mt-28 flex flex-col-reverse items-center justify-between gap-5 border-t border-line pt-8 text-sm text-muted sm:flex-row">
          <p>© Pedro Paulo. {rights}</p>
          <ul className="flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border-2 border-line bg-pill text-fg transition-transform hover:-translate-y-0.5"
                >
                  <Icon width={17} height={17} />
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  );
}
