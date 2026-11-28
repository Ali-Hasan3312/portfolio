"use client";

import dynamic from "next/dynamic";
import { site } from "@/lib/data";
import { Arrow, Laurel } from "./icons";

const ParticleRibbon = dynamic(() => import("./ParticleRibbon"), { ssr: false });

export default function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative flex min-h-svh flex-col overflow-hidden">
      <ParticleRibbon />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_40%,transparent,rgba(5,8,22,0.6))]" />
      {/* thin vertical accent line, like a page margin */}
      <div className="pointer-events-none absolute top-0 left-6 h-40 w-px bg-linear-to-b from-white/30 to-transparent md:left-12" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-end px-6 pt-32 pb-28 md:px-12 md:pb-32">
        <p data-reveal="hero" data-hero-fade className="mb-6 text-sm tracking-[0.3em] text-cyan uppercase">
          {site.name} · {site.role}
        </p>
        <h1 className="font-display font-semibold tracking-tight">
          <span className="block">
            <span data-hero-line className="block text-[clamp(3.2rem,9vw,8.5rem)] leading-[1.02]">
              <span className="text-gradient">Logic</span> &amp; craft
            </span>
          </span>
          <span className="block">
            <span data-hero-line className="block pb-2 text-[clamp(1.6rem,4.2vw,4rem)] leading-[1.1] font-normal text-mist/80">
              Full-stack products, engineered to perform.
            </span>
          </span>
        </h1>
        <p data-reveal="hero" data-hero-fade className="mt-8 max-w-xl text-lg leading-relaxed text-mist md:text-xl">
          I build fast, reliable web applications end-to-end — from clean APIs and tuned databases to polished
          interfaces, with AI woven in where it adds real value.
        </p>
        <div data-reveal="hero" data-hero-fade className="mt-10 flex flex-wrap gap-4">
          <a href="#contact" className="btn-primary">
            Let&apos;s build together <Arrow className="h-5 w-5" />
          </a>
          <a href="#work" className="btn-ghost">
            View my work
          </a>
        </div>
      </div>

      <div
        data-reveal="hero"
        data-hero-fade
        className="absolute right-6 bottom-28 z-10 hidden items-center gap-3 md:right-12 md:flex"
      >
        <Laurel className="h-24 w-10" />
        <div className="text-center">
          <div className="mb-1 text-amber-300" aria-hidden="true">
            ★★★★★
          </div>
          <p className="font-display text-lg font-medium">80% faster apps</p>
          <p className="text-xs tracking-[0.35em] text-mist">2+ YEARS · FULL-STACK</p>
        </div>
        <Laurel flip className="h-24 w-10" />
      </div>

      <a
        href="#about"
        data-reveal="hero"
        data-hero-fade
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:flex flex-col items-center gap-3 text-[0.7rem] tracking-[0.4em] text-mist/70"
      >
        SCROLL
        <span className="scroll-line block h-12 w-px bg-white/15" />
      </a>
    </section>
  );
}
