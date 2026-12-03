import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { Panel } from "./panel";
import { Reveal } from "./reveal";
import { ArrowUpRight } from "./icons";

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <Panel tone="dots" z={50} className="!mt-0 !pt-0">
      <div className="mx-auto flex min-h-[40rem] max-w-5xl flex-col items-center justify-center px-4 pt-32 pb-24 text-center sm:min-h-[44rem] sm:pt-36">
        <Reveal>
          <div className="relative mx-auto w-fit rounded-full bg-gradient-to-t from-bg to-panel p-1 shadow-soft">
            <Image
              src="/avatar.webp"
              alt="Pedro Paulo"
              width={128}
              height={128}
              priority
              className="size-28 rounded-full object-cover sm:size-32"
            />
            <span className="animate-kick absolute top-4 -right-24 rounded-full bg-pill px-4 py-3 text-xs whitespace-nowrap shadow-soft sm:-right-28">
              {t.hello}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-10 inline-flex items-center gap-2 rounded-full bg-pill/80 px-3.5 py-1.5 text-xs text-muted shadow-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            {t.status}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="text-gradient mt-6 font-display text-[2.6rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {t.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted sm:text-base">
            {t.description}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-col items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-6 py-4 text-sm text-ink-fg shadow-soft transition-transform hover:-translate-y-0.5"
            >
              <span className="relative">
                {t.contact}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-ink-fg/60 transition-transform duration-300 group-hover:scale-x-100" />
              </span>
              <ArrowUpRight width={16} height={16} />
            </a>
            <a href="#projects" className="group relative text-sm text-muted transition-colors hover:text-fg">
              {t.projects}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-fg-soft transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          </div>
        </Reveal>
      </div>
    </Panel>
  );
}
