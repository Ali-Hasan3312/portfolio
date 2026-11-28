import { site, stats } from "@/lib/data";
import { Arrow } from "./icons";
import SectionLabel from "./SectionLabel";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40">
      <SectionLabel index="01" label="About" />
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="about-title" data-reveal="title" className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] font-semibold tracking-tight">
            Code &amp; <span className="text-gradient">clarity</span>, shipped to production.
          </h2>
          <div data-reveal="up" className="mt-10 flex flex-wrap gap-4">
            <a href={site.resume} target="_blank" className="btn-ghost">
              Download resume <Arrow className="h-5 w-5" />
            </a>
          </div>
          <div data-reveal="up" className="mt-10 inline-flex items-center gap-3 rounded-full border border-line px-5 py-2.5 text-sm text-mist">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Available for new roles · Open to relocation
          </div>
        </div>
        <div className="lg:col-span-7">
          <p data-reveal="words" className="font-display text-[clamp(1.4rem,2.4vw,2.2rem)] leading-[1.4] text-white">
            I&apos;m Ali, a full-stack developer from {site.location} with 2+ years of experience building production
            web applications with Node.js, React, Next.js, TypeScript and PostgreSQL. I care about the parts users
            feel but rarely see — well-designed APIs, efficient queries and systems that stay fast under load — and
            I enjoy turning AI models and automation into features that actually ship.
          </p>
        </div>
      </div>

      <dl data-reveal="up" className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-ink p-8 md:p-10">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="font-display text-5xl font-semibold md:text-7xl">
                <span className="text-gradient" data-count={s.value}>
                  {s.value}
                </span>
                <span className="text-gradient">{s.suffix}</span>
              </span>
              <p className="mt-4 text-sm leading-relaxed text-mist md:text-base">{s.label}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
