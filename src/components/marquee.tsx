import Image from "next/image";
import { Panel } from "./panel";

const logos = [
  { src: "/logos/nestjs.webp", alt: "NestJS", w: 339 },
  { src: "/logos/node.webp", alt: "Node.js", w: 420 },
  { src: "/logos/ts.webp", alt: "TypeScript", w: 465 },
  { src: "/logos/next.webp", alt: "Next.js", w: 204 },
  { src: "/logos/react.webp", alt: "React", w: 462 },
  { src: "/logos/prisma.webp", alt: "Prisma", w: 392 },
  { src: "/logos/postgres.webp", alt: "PostgreSQL", w: 369 },
  { src: "/logos/mysql.webp", alt: "MySQL", w: 176 },
  { src: "/logos/aws.webp", alt: "AWS", w: 196 },
  { src: "/logos/tailwind.webp", alt: "Tailwind CSS", w: 491 },
  { src: "/logos/js.webp", alt: "JavaScript", w: 392 },
  { src: "/logos/python.webp", alt: "Python", w: 494 },
  { src: "/logos/git.webp", alt: "Git", w: 286 },
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-16 pr-16 sm:gap-24 sm:pr-24">
      {logos.map((l) => (
        <li key={l.alt} className="shrink-0">
          <Image
            src={l.src}
            alt={hidden ? "" : l.alt}
            width={l.w}
            height={120}
            draggable={false}
            className="h-10 w-auto opacity-75 grayscale select-none sm:h-14 dark:opacity-80 dark:invert"
          />
        </li>
      ))}
    </ul>
  );
}

export function Marquee({ label }: { label: string }) {
  return (
    <Panel tone="soft" z={45}>
      <div aria-label={label} role="region" className="flex overflow-hidden py-16 sm:py-24 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </Panel>
  );
}
