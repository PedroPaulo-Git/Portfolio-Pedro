import type { Dictionary } from "@/i18n/dictionaries/pt";
import { Panel } from "./panel";
import { Reveal } from "./reveal";

type Lane = { title: string; items: string[] };

function LaneBox({ lane, index, highlight = false }: { lane: Lane; index: number; highlight?: boolean }) {
  return (
    <div
      className={`flex flex-col rounded-[14px] border p-4 ${
        highlight ? "border-ink bg-ink text-ink-fg shadow-soft" : "border-line bg-panel shadow-sm"
      }`}
    >
      <span className={`font-mono text-[10px] ${highlight ? "text-ink-fg/60" : "text-fg-soft"}`}>0{index}</span>
      <p className="mt-1 font-display text-[15px] leading-tight font-semibold">{lane.title}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5 lg:flex-col">
        {lane.items.map((item) => (
          <li
            key={item}
            className={`rounded-md px-2 py-1 font-mono text-[11px] ${
              highlight ? "bg-ink-fg/10 text-ink-fg/85" : "bg-panel-soft text-muted"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Arrow() {
  return (
    <div aria-hidden className="flex items-center justify-center text-fg-soft">
      <svg className="hidden lg:block" width="26" height="12" viewBox="0 0 26 12" fill="none">
        <path d="M0 6h23m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <svg className="lg:hidden" width="12" height="22" viewBox="0 0 12 22" fill="none">
        <path d="M6 0v19m0 0-5-5m5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function Architecture({ t }: { t: Dictionary["architecture"] }) {
  const { lanes } = t;
  return (
    <Panel id="architecture" tone="plain" z={35} labelledBy="architecture-title">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-28 sm:px-6 sm:pt-24 sm:pb-36">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm text-muted">{t.eyebrow}</p>
          <h2 id="architecture-title" className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            {t.title} <span className="text-fg-soft">{t.titleSoft}</span>
          </h2>
          <p className="mt-5 text-pretty text-muted">{t.description}</p>
        </Reveal>

        <Reveal className="mt-14">
          <figure className="bg-dots rounded-[28px] border border-line p-4 sm:p-6">
            <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1.15fr_auto_1fr_auto_1fr] lg:items-stretch">
              <LaneBox lane={lanes.client} index={1} />
              <Arrow />
              <LaneBox lane={lanes.api} index={2} />
              <Arrow />
              <LaneBox lane={lanes.bus} index={3} highlight />
              <Arrow />
              <LaneBox lane={lanes.workers} index={4} />
              <Arrow />
              <LaneBox lane={lanes.suppliers} index={5} />
            </div>
            <figcaption className="mt-4 flex items-center gap-2 font-mono text-[11px] text-muted">
              <svg aria-hidden width="22" height="10" viewBox="0 0 22 10" fill="none">
                <path d="M22 5H3m0 0 4-4M3 5l4 4" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
              {t.callback}
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <h3 className="font-display text-xl font-semibold">{t.stepsTitle}</h3>
            <ol className="mt-6 space-y-4">
              {t.steps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink font-mono text-xs text-ink-fg">
                    {i + 1}
                  </span>
                  <p className="pt-0.5 text-pretty text-[15px] leading-relaxed text-muted">{step}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.05}>
            <ul className="grid gap-3">
              {t.takeaways.map((item) => (
                <li key={item.title} className="rounded-[20px] bg-panel-soft p-5 shadow-sm">
                  <p className="font-display text-lg font-semibold">{item.title}</p>
                  <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Panel>
  );
}
