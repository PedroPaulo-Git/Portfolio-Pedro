import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { Panel, PillDivider } from "./panel";
import { Reveal } from "./reveal";

export function About({ t, stack }: { t: Dictionary["about"]; stack: Dictionary["stack"] }) {
  return (
    <Panel id="about" tone="plain" z={25} labelledBy="about-title">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-28 sm:px-6 sm:pt-24 sm:pb-36">
        <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="font-display text-sm text-muted">{t.eyebrow}</p>
            <h2 id="about-title" className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {t.title}
            </h2>
            <div className="mt-7 space-y-5 text-pretty text-[15px] leading-relaxed text-muted">
              {t.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {t.highlights.map((h) => (
                <p key={h.title}>
                  <b className="font-semibold text-fg">{h.title}</b> {h.text}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Icon / number checkerboard from the original "Minha Jornada" grid. */}
          <Reveal delay={0.08}>
            <ul className="grid grid-cols-2 overflow-hidden rounded-[24px] shadow-soft sm:grid-cols-4 lg:grid-cols-2">
              {t.tiles.map((tile, i) => {
                const iconFirst = Math.floor(i / 1) % 2 === 0;
                const icon = (
                  <div className="grid h-36 place-items-center bg-panel">
                    <Image src={`/icons/${tile.icon}.png`} alt="" width={64} height={64} className="h-14 w-auto dark:invert" />
                  </div>
                );
                const value = (
                  <div className="flex h-36 flex-col items-center justify-center bg-panel-soft px-2 text-center">
                    <span className="font-display text-3xl font-semibold">{tile.value}</span>
                    <span className="mt-1 text-sm text-muted">{tile.label}</span>
                  </div>
                );
                return (
                  <li key={tile.label} className="contents">
                    {iconFirst ? icon : value}
                    {iconFirst ? value : icon}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-24">
          <PillDivider>{stack.pill}</PillDivider>
        </Reveal>

        <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {stack.groups.map((g, i) => (
            <li key={g.title}>
              <Reveal delay={(i % 3) * 0.05}>
                <p className="font-display text-lg font-semibold">{g.title}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {g.items.map((item) => (
                    <li key={item} className="rounded-full bg-panel-soft px-3 py-1 text-sm text-muted shadow-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
