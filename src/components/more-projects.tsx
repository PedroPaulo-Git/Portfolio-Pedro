"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { ArrowDown, ArrowUpRight } from "./icons";

type Item = Dictionary["projects"]["more"][number];

export function MoreProjects({ items, showMore, showLess }: { items: Item[]; showMore: string; showLess: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-12">
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            id="more-projects"
            key="more"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-5 overflow-hidden pb-2 sm:grid-cols-2 lg:grid-cols-3"
          >
            {items.map((p) => (
              <li key={p.name}>
                <a
                  href={p.href ?? p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-[24px] bg-panel p-2.5 shadow-soft transition-transform hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-panel-soft">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3 px-2 pt-4 pb-2">
                    <div className="min-w-0">
                      <p className="truncate font-display text-lg font-semibold">{p.name}</p>
                      <p className="truncate text-sm text-muted">{p.kind}</p>
                      <p className="text-xs text-fg-soft">{p.date}</p>
                    </div>
                    <ArrowUpRight width={18} height={18} className="mt-1 shrink-0 text-fg-soft transition-colors group-hover:text-fg" />
                  </div>
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <div className={`flex justify-center ${open ? "mt-10" : ""}`}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="more-projects"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm text-ink-fg shadow-soft transition-transform hover:-translate-y-0.5"
        >
          {open ? showLess : showMore}
          <ArrowDown width={15} height={15} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
    </div>
  );
}
