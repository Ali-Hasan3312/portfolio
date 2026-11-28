import { skills } from "@/lib/data";
import SectionLabel from "./SectionLabel";

const builtWith = [
  "Technology",
  "Web & Interactive",
  "Animation",
  "Portfolio",
  "Scrolling",
  "Transitions",
  "3D",
  "Interaction Design",
  "GSAP",
  "Three.js",
  "Next.js",
];

function Row({ items, reverse, speed }: { items: string[]; reverse?: boolean; speed: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden py-2">
      <div className="marquee gap-4 pr-4" data-reverse={reverse} style={{ ["--speed" as string]: speed }}>
        {doubled.map((s, i) => (
          <span key={`${s}-${i}`} className="pill text-lg md:text-xl" aria-hidden={i >= items.length}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Stack() {
  const groups = Object.entries(skills);
  const all = Object.values(skills).flat();
  const half = Math.ceil(all.length / 2);

  return (
    <section id="stack" aria-labelledby="stack-title" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel index="05" label="Tech stack" />
        <h2 id="stack-title" data-reveal="title" className="mb-16 max-w-3xl font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] font-semibold tracking-tight">
          The <span className="text-gradient">toolkit</span> behind the work
        </h2>
      </div>

      <div data-reveal="up" className="space-y-3">
        <Row items={all.slice(0, half)} speed="55s" />
        <Row items={all.slice(half)} speed="48s" reverse />
      </div>

      <div className="mx-auto mt-20 grid max-w-[1600px] gap-px overflow-hidden px-6 md:px-12 lg:grid-cols-4">
        {groups.map(([group, list], i) => (
          <div key={group} data-reveal="up" data-delay={i * 0.08} className="border-t border-line pt-6 pb-8 lg:pr-8">
            <h3 className="mb-4 text-sm tracking-[0.3em] text-cyan uppercase">{group}</h3>
            <p className="text-lg leading-relaxed text-mist">{list.join(" · ")}</p>
          </div>
        ))}
      </div>

      {/* Colophon: what this site itself is built with */}
      <div className="mx-auto mt-28 max-w-[1600px] px-6 text-center md:px-12">
        <p data-reveal="up" className="text-xl font-light text-mist md:text-2xl">
          This website was built with…
        </p>
        <ul data-reveal="up" className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-center gap-3 md:gap-4">
          <li className="flex h-14 w-14 items-center justify-center rounded-full border border-line" aria-label="Ink navy">
            <span className="h-8 w-8 rounded-full bg-ink ring-1 ring-white/20" />
          </li>
          <li className="flex h-14 w-14 items-center justify-center rounded-full border border-line" aria-label="Electric blue">
            <span className="h-8 w-8 rounded-full bg-azure" />
          </li>
          {builtWith.map((t) => (
            <li key={t} className="pill text-base md:text-lg">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
