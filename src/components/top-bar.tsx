"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";
import { links } from "@/lib/links";
import { ArrowUpRight, Check, Copy, Mail, Moon, Sun } from "./icons";

function CopyEmailPill({ t }: { t: Dictionary["topbar"] }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => setDone(false), 1800);
    return () => clearTimeout(id);
  }, [done]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setDone(true);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };

  return (
    <div className="flex items-center rounded-full bg-panel/70 p-1 shadow-soft backdrop-blur-md">
      <a href={`mailto:${links.email}`} className="hidden px-3 text-xs text-muted transition-colors hover:text-fg sm:block">
        {links.email}
      </a>
      <a href={`mailto:${links.email}`} aria-label="Email" className="grid size-9 place-items-center text-muted sm:hidden">
        <Mail width={16} height={16} />
      </a>
      <button
        type="button"
        onClick={copy}
        className="flex items-center gap-1.5 rounded-full bg-pill px-4 py-2 text-xs font-medium shadow-sm transition-transform active:scale-95"
      >
        {done ? <Check width={14} height={14} className="text-ok" /> : <Copy width={14} height={14} className="sm:hidden" />}
        <span className={done ? "" : "hidden sm:inline"}>{done ? t.copied : t.copy}</span>
        <span className="sr-only" aria-live="polite">{done ? t.copied : ""}</span>
      </button>
    </div>
  );
}

function CvMenu({ t }: { t: Dictionary["topbar"] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary className="flex cursor-pointer list-none items-center rounded-full bg-pill px-5 py-3 text-xs font-medium shadow-soft transition-transform select-none active:scale-95 [&::-webkit-details-marker]:hidden">
        {t.cv}
      </summary>
      <div className="absolute left-0 mt-2 w-56 overflow-hidden rounded-2xl border border-line bg-panel p-1.5 shadow-soft">
        {[
          { href: links.cvPt, label: t.cvPt, flag: "/icons/br.png" },
          { href: links.cvEn, label: t.cvEn, flag: "/icons/usa.png" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-panel-soft"
          >
            <Image src={item.flag} alt="" width={18} height={18} className="size-[18px] rounded-full object-cover" />
            <span className="flex-1">{item.label}</span>
            <ArrowUpRight width={15} height={15} className="text-muted" />
          </a>
        ))}
      </div>
    </details>
  );
}

function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const options: { value: Locale; flag: string; name: string }[] = [
    { value: "pt", flag: "/icons/br.png", name: "Português" },
    { value: "en", flag: "/icons/usa.png", name: "English" },
  ];
  return (
    <div role="group" aria-label={label} className="flex items-center gap-0.5 rounded-full bg-panel/70 p-1 shadow-soft backdrop-blur-md">
      {options.map((o) => {
        const active = o.value === locale;
        return (
          <Link
            key={o.value}
            href={`/${o.value}`}
            hrefLang={o.value === "pt" ? "pt-BR" : "en"}
            aria-label={o.name}
            aria-current={active ? "true" : undefined}
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold uppercase transition-all ${
              active ? "bg-pill text-fg shadow-sm" : "text-muted opacity-60 hover:opacity-100"
            }`}
          >
            <Image src={o.flag} alt="" width={16} height={16} className="size-4 rounded-full object-cover" />
            {o.value}
          </Link>
        );
      })}
    </div>
  );
}

function ThemeSwitch({ t }: { t: Dictionary["topbar"] }) {
  const { setTheme } = useTheme();
  // Active state is driven by the `.dark` class through CSS, so the server HTML
  // and the first client render always match (no hydration flash).
  const base = "grid size-8 place-items-center rounded-full transition-all";
  return (
    <div role="group" aria-label={t.theme} className="flex items-center gap-0.5 rounded-full bg-panel/70 p-1 shadow-soft backdrop-blur-md">
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-label={t.light}
        title={t.light}
        className={`${base} bg-pill text-fg shadow-sm dark:bg-transparent dark:text-muted dark:shadow-none`}
      >
        <Sun width={15} height={15} />
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-label={t.dark}
        title={t.dark}
        className={`${base} text-muted dark:bg-pill dark:text-fg dark:shadow-sm`}
      >
        <Moon width={15} height={15} />
      </button>
    </div>
  );
}

export function TopBar({ t, locale }: { t: Dictionary["topbar"]; locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] border-b transition-all duration-300 ${
        scrolled ? "border-line bg-bg/75 py-2.5 backdrop-blur-xl" : "border-transparent py-5 sm:py-8"
      }`}
    >
      <div className="mx-auto flex max-w-[92rem] items-center justify-between gap-3 px-4 sm:px-10">
        <div className="flex items-center gap-2.5">
          <CopyEmailPill t={t} />
          <CvMenu t={t} />
        </div>

        <div className="flex items-center gap-2.5">
          <nav aria-label="Social" className="mr-2 hidden items-center gap-2 text-[13px] text-muted lg:flex">
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">LinkedIn</a>
            <span aria-hidden>/</span>
            <a href={links.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">GitHub</a>
            <span aria-hidden>/</span>
            <a href={links.instagram} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">Instagram</a>
          </nav>
          <LanguageSwitch locale={locale} label={t.language} />
          <ThemeSwitch t={t} />
        </div>
      </div>
    </header>
  );
}
