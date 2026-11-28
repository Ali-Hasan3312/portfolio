import { certifications, education, experience } from "@/lib/data";
import SectionLabel from "./SectionLabel";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40">
      <SectionLabel index="04" label="Experience" />
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 id="experience-title" data-reveal="title" className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] font-semibold tracking-tight">
              Where I&apos;ve <span className="text-gradient">built</span>
            </h2>
            <p data-reveal="up" className="mt-6 max-w-sm text-lg text-mist">
              Three product teams, one focus: shipping reliable software that performs in production.
            </p>
          </div>
        </div>

        <ol data-timeline className="relative lg:col-span-8">
          <span className="absolute top-2 bottom-2 left-[7px] w-px bg-line" aria-hidden="true" />
          <span data-timeline-line className="absolute top-2 bottom-2 left-[7px] w-px bg-linear-to-b from-violet via-azure to-cyan" aria-hidden="true" />
          {experience.map((job) => (
            <li key={job.company} data-reveal="up" className="relative pb-16 pl-12 last:pb-0">
              <span className="absolute top-2 left-0 h-[15px] w-[15px] rounded-full border-2 border-cyan bg-ink shadow-[0_0_16px_rgba(34,211,238,0.6)]" />
              <p className="text-sm tracking-[0.2em] text-cyan uppercase">{job.period}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold md:text-3xl">
                {job.role} <span className="text-mist">— {job.company}</span>
              </h3>
              <ul className="mt-5 space-y-3">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3 text-lg leading-relaxed text-mist">
                    <span className="mt-3 h-1 w-3 shrink-0 rounded bg-azure" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-28 grid gap-6 md:grid-cols-2">
        <div data-reveal="up" className="rounded-3xl border border-line p-8 md:p-10">
          <h3 className="mb-6 text-sm tracking-[0.3em] text-mist uppercase">Education</h3>
          <ul className="space-y-6">
            {education.map((e) => (
              <li key={e.title}>
                <p className="font-display text-xl font-semibold">{e.title}</p>
                <p className="mt-1 text-mist">
                  {e.place} · {e.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal="up" data-delay={0.1} className="rounded-3xl border border-line p-8 md:p-10">
          <h3 className="mb-6 text-sm tracking-[0.3em] text-mist uppercase">Certifications</h3>
          <ul className="space-y-4">
            {certifications.map((c) => (
              <li key={c} className="flex gap-3 text-lg text-white/90">
                <span className="text-cyan" aria-hidden="true">✦</span>
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-mist">
            <span className="text-white">Languages:</span> Urdu (native) · English
          </p>
        </div>
      </div>
    </section>
  );
}
