import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { Chip, Panel } from "./panel";
import { Reveal } from "./reveal";
import { ArrowUpRight, GitHub } from "./icons";
import { MoreProjects } from "./more-projects";

type Featured = Dictionary["projects"]["featured"][number];

function Cover({ project }: { project: Featured }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.name}
        fill
        sizes="(min-width: 1024px) 560px, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    );
  }
  // Projects without a screenshot get a typographic cover in the same frame.
  return (
    <div className="absolute inset-0 grid place-items-center bg-ink px-6 text-center text-ink-fg">
      <div>
        <p className="font-display text-6xl font-semibold tracking-tight">{project.name}</p>
        <p className="mt-4 font-mono text-xs opacity-60">{project.tags.join(" · ")}</p>
      </div>
    </div>
  );
}

export function Projects({ t }: { t: Dictionary["projects"] }) {
  return (
    <Panel id="projects" tone="dots" z={30} labelledBy="projects-title">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-28 sm:px-6 sm:pt-24 sm:pb-36">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="projects-title" className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {t.title} <span className="text-fg-soft">{t.titleSoft}</span>
          </h2>
          <p className="mt-5 text-pretty text-muted">{t.description}</p>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {t.featured.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-[28px] bg-panel p-3 shadow-soft">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-panel-soft">
                    <Cover project={p} />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-2xl leading-tight font-semibold tracking-tight">{p.name}</h3>
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${t.code}: ${p.name}`}
                        className="mt-0.5 text-fg transition-opacity hover:opacity-60"
                      >
                        <GitHub width={22} height={22} />
                      </a>
                    </div>
                    <p className="mt-1.5 font-display text-[15px] font-medium">{p.kind}</p>
                    <p className="mt-0.5 text-sm text-fg-soft">{p.date}</p>
                    <p className="mt-4 flex-1 text-pretty text-[15px] leading-relaxed text-muted">{p.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                      {p.tags.map((tag) => (
                        <Chip key={tag}>{tag}</Chip>
                      ))}
                    </ul>
                    {p.href && (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm text-ink-fg transition-transform hover:-translate-y-0.5"
                      >
                        {t.live} <ArrowUpRight width={15} height={15} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <MoreProjects items={t.more} showMore={t.showMore} showLess={t.showLess} />
      </div>
    </Panel>
  );
}
