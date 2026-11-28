"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { nav, site } from "@/lib/data";
import { Arrow, Logo } from "./icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 300);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section highlight
  useEffect(() => {
    const ids = [...nav.map((n) => n.href), "#contact"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.querySelector(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Fullscreen menu timeline
  useEffect(() => {
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(menuRef.current, { visibility: "visible" })
        .fromTo(menuRef.current, { clipPath: "circle(0% at 95% 5%)" }, { clipPath: "circle(150% at 95% 5%)", duration: 0.9, ease: "power4.inOut" })
        .fromTo("[data-menu-item]", { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "expo.out", stagger: 0.06 }, "-=0.4")
        .fromTo("[data-menu-fade]", { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.5");
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (open) {
      tl.current?.timeScale(1).play();
      window.__lenis?.stop();
    } else {
      tl.current?.timeScale(1.6).reverse();
      window.__lenis?.start();
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "bg-ink/70 backdrop-blur-xl border-b border-line" : ""}`}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 md:h-24 md:px-12">
          <a href="#home" aria-label={`${site.name} — home`} className="relative z-10">
            <Logo className="h-10 w-10 md:h-11 md:w-11" />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10 font-display text-[1.05rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    data-active={active === item.href}
                    className={`link-underline pb-1 transition-colors duration-300 ${
                      active === item.href ? "text-white" : "text-mist/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-8">
            <a href="#contact" className="group hidden items-center gap-2 font-display text-[1.05rem] sm:flex">
              <span className="border-b border-white pb-0.5">Contact</span>
              <Arrow className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="group flex h-10 w-12 flex-col items-end justify-center gap-[7px]"
            >
              <span className={`h-[2px] bg-white transition-all duration-500 ${open ? "w-8 translate-y-[4.5px] rotate-45" : "w-12"}`} />
              <span className={`h-[2px] bg-white transition-all duration-500 ${open ? "w-8 -translate-y-[4.5px] -rotate-45" : "w-8 group-hover:w-12"}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className="invisible fixed inset-0 z-40 flex flex-col justify-between bg-ink-2 px-6 pt-32 pb-10 md:px-12"
        aria-hidden={!open}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_80%_20%,rgba(59,130,246,0.18),transparent_60%)]" />
        <nav aria-label="Menu" className="relative mx-auto w-full max-w-[1600px]">
          <ul className="space-y-1 md:space-y-2">
            {[...nav, { label: "Contact", href: "#contact" }].map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <a
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  data-menu-item
                  className="group flex items-baseline gap-5 font-display text-5xl font-semibold tracking-tight text-white/90 transition-colors hover:text-white md:text-7xl lg:text-8xl"
                >
                  <span className="font-sans text-sm font-normal text-cyan md:text-base">0{i + 1}</span>
                  <span className="transition-transform duration-500 group-hover:translate-x-4">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div data-menu-fade className="relative mx-auto flex w-full max-w-[1600px] flex-wrap items-end justify-between gap-6 text-mist">
          <div className="space-y-1">
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="link-underline block text-lg text-white">
              {site.email}
            </a>
            <a href={site.phoneHref} tabIndex={open ? 0 : -1} className="link-underline block">
              {site.phone}
            </a>
          </div>
          <div className="flex gap-6 text-sm uppercase tracking-[0.2em]">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="link-underline">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="link-underline">
              GitHub
            </a>
            <a href={site.resume} target="_blank" tabIndex={open ? 0 : -1} className="link-underline">
              Resume
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
