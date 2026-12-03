import type { Dictionary } from "@/i18n/dictionaries/pt";
import { Chip, Panel, PillDivider } from "./panel";
import { Reveal } from "./reveal";

export function Experience({ t }: { t: Dictionary["experience"] }) {
  return (
    <Panel id="experience" tone="dots" z={40} labelledBy="experience-title">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-28 sm:px-6 sm:pt-24 sm:pb-36">
        <Reveal>
          <h2
            id="experience-title"
            className="text-gradient mx-auto max-w-3xl text-center font-display text-2xl leading-tight font-semibold text-balance sm:text-4xl"
          >
            {t.statement}
          </h2>
        </Reveal>

        <Reveal className="mt-14">
          <PillDivider>{t.pill}</PillDivider>
        </Reveal>

        <ol className="mt-14 space-y-6">
          {t.jobs.map((job, i) => (
            <li key={job.company}>
              <Reveal delay={i * 0.05}>
                <article className="rounded-[28px] bg-panel p-6 shadow-soft sm:p-10">
                  <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div>
                      <p className="font-display text-sm text-muted">{job.role}</p>
                      <h3 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{job.company}</h3>
                      <p className="mt-2 text-sm text-muted">{job.context}</p>
                    </div>
                    <p className="flex items-center gap-2 rounded-full bg-panel-soft px-3.5 py-1.5 font-mono text-xs text-muted">
                      {i === 0 && <span className="size-1.5 rounded-full bg-ok" aria-hidden />}
                      {job.period}
                    </p>
                  </header>

                  <ul className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-pretty text-[15px] leading-relaxed">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-fg" />
                        <span className="text-muted">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-8 flex flex-wrap gap-1.5" aria-label="Stack">
                    {job.tags.map((tag) => (
                      <Chip key={tag}>{tag}</Chip>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Panel>
  );
}
