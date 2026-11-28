"use client";

import { useSyncExternalStore } from "react";
import { nav, site } from "@/lib/data";
import { Arrow, Logo } from "./icons";

const year = () => new Date().getFullYear();

export default function Footer() {
  const y = useSyncExternalStore(() => () => {}, year, () => 2026);
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-[1600px] px-6 pt-24 pb-10 md:px-12">
        <a href="#contact" className="group block">
          <p className="text-sm tracking-[0.3em] text-mist uppercase">Let&apos;s talk</p>
          <p className="mt-4 flex items-center gap-6 font-display text-[clamp(2.4rem,8vw,7.5rem)] leading-none font-semibold tracking-tight">
            <span className="text-gradient">Start a project</span>
            <Arrow className="h-[0.7em] w-[0.7em] shrink-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
          </p>
        </a>
        <div className="mt-24 flex flex-wrap items-center justify-between gap-8 border-t border-line pt-8 text-sm text-mist">
          <div className="flex items-center gap-4">
            <Logo className="h-8 w-8" />
            <span>
              © {y} {site.name}. All rights reserved.
            </span>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-6">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-underline hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex gap-6">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white">
              GitHub
            </a>
            <a href="#home" className="link-underline hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
