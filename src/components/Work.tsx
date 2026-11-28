"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";
import ProjectArt from "./ProjectArt";
import SectionLabel from "./SectionLabel";

gsap.registerPlugin(ScrollTrigger);

export default function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    // Pinned horizontal scroll on large screens; natural vertical list elsewhere.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const distance = () => t.scrollWidth - window.innerWidth + 96;
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(progress.current, { scaleX: self.progress }),
        },
      });
      return () => tween.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={section}
      aria-labelledby="work-title"
      className="relative overflow-hidden py-28 md:py-40 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12">
        <SectionLabel index="03" label="Selected work" />
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 lg:mb-12">
          <h2 id="work-title" data-reveal="title" className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] font-semibold tracking-tight">
            Things I&apos;ve <span className="text-gradient">shipped</span>
          </h2>
          <div className="hidden items-center gap-4 text-sm tracking-[0.25em] text-mist lg:flex">
            SCROLL
            <span className="relative block h-px w-40 bg-line">
              <span ref={progress} className="absolute inset-0 origin-left scale-x-0 bg-linear-to-r from-violet to-cyan" />
            </span>
          </div>
        </div>
      </div>

      <ul
        ref={track}
        className="flex flex-col gap-8 px-6 md:px-12 lg:w-max lg:flex-row lg:gap-10 lg:pl-[max(3rem,calc((100vw_-_1600px)/2_+_3rem))]"
      >
        {projects.map((p, i) => (
          <li key={p.title} className="lg:w-[clamp(340px,min(36vw,calc(160svh_-_720px)),600px)]">
            <article className="group" data-cursor>
              <ProjectArt project={p} />
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold md:text-3xl">{p.title}</h3>
                <span className="shrink-0 font-display text-sm text-cyan">0{i + 1}</span>
              </div>
              <p className="mt-1 text-sm tracking-[0.2em] text-mist uppercase">
                {p.context} · {p.year}
              </p>
              <p className="mt-4 text-base leading-relaxed text-mist md:text-lg lg:line-clamp-3">{p.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.title} tech stack`}>
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-white/80">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
