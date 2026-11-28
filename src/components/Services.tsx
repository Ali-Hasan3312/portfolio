import { services } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import GlowCard from "./GlowCard";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40">
      <SectionLabel index="02" label="Services" />
      <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
        <h2 id="services-title" data-reveal="title" className="max-w-3xl font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] font-semibold tracking-tight">
          What I bring to <span className="text-gradient">your product</span>
        </h2>
        <p data-reveal="up" className="max-w-md text-lg text-mist">
          From idea to deployment, I cover the full stack — so your product is fast, maintainable and ready to grow.
        </p>
      </div>
      <ul className="grid gap-6 md:grid-cols-2">
        {services.map((s, i) => (
          <li key={s.title} data-reveal="up" data-delay={(i % 2) * 0.1}>
            <GlowCard className="group h-full p-8 md:p-12">
              <div className="flex items-start justify-between">
                <span className="font-display text-sm text-cyan">0{i + 1}</span>
                <span className="h-12 w-12 rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-cyan/60 group-hover:bg-cyan/10" />
              </div>
              <h3 className="mt-16 font-display text-3xl font-semibold md:text-4xl">{s.title}</h3>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist">{s.text}</p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${s.title} technologies`}>
                {s.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-4 py-1.5 text-sm text-mist">
                    {t}
                  </li>
                ))}
              </ul>
            </GlowCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
