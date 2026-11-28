"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/data";
import { Arrow } from "./icons";
import SectionLabel from "./SectionLabel";

const priorities = ["Urgent", "In the next few weeks", "No rush"];
const topics = ["Full-stack app", "API / Backend", "Database optimisation", "AI integration", "Hiring / Job offer", "Other"];

const field =
  "w-full rounded-2xl border border-line bg-ink-2/60 px-5 py-4 text-white placeholder:text-mist/50 outline-none transition focus:border-cyan/70 focus:bg-ink-2";

export default function Contact() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", email: "", phone: "", priority: priorities[1], topic: "", message: "", consent: false });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const set = (k: keyof typeof data, v: string | boolean) => setData((d) => ({ ...d, [k]: v }));
  const empty = { name: "", email: "", phone: "", priority: priorities[1], topic: "", message: "", consent: false };

  const next = () => {
    if (!data.name.trim()) return setError("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return setError("Please enter a valid email address.");
    setError("");
    setStep(2);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (step === 1) return next();
    if (!data.topic) return setError("Please choose what you need help with.");
    if (data.message.trim().length < 10) return setError("Please add a short message (at least 10 characters).");
    if (!data.consent) return setError("Please agree to be contacted about your enquiry.");
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setSent(true);
      setData(empty);
      setStep(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-[500px] max-w-4xl rounded-full bg-azure/10 blur-[120px]" />
      <SectionLabel index="06" label="Contact" />
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" data-reveal="title" className="font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-[1.02] font-semibold tracking-tight">
            Have an <span className="text-gradient">exciting</span> project?
          </h2>
          <p data-reveal="up" className="mt-6 max-w-md text-lg text-mist">
            Tell me a little about it — I usually reply within one working day.
          </p>
          <ul data-reveal="up" className="mt-12 space-y-5">
            <li>
              <p className="text-xs tracking-[0.3em] text-mist uppercase">Email</p>
              <a href={`mailto:${site.email}`} className="link-underline mt-1 inline-block font-display text-xl md:text-2xl">
                {site.email}
              </a>
            </li>
            <li>
              <p className="text-xs tracking-[0.3em] text-mist uppercase">Phone / WhatsApp</p>
              <a href={site.phoneHref} className="link-underline mt-1 inline-block font-display text-xl md:text-2xl">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-6 pt-2">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-6 !py-3 text-sm">
                LinkedIn <Arrow className="h-4 w-4" />
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-6 !py-3 text-sm">
                GitHub <Arrow className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>

        <div data-reveal="up" className="lg:col-span-7">
          <form onSubmit={submit} noValidate className="glow-card relative p-6 md:p-10" aria-describedby={error ? "form-error" : undefined}>
            <div className="mb-8 flex items-center justify-between">
              <p className="font-display text-lg">{step === 1 ? "About you" : "Your project"}</p>
              <div className="flex items-center gap-3 text-sm text-mist">
                Step {step} / 2
                <span className="relative h-1 w-24 overflow-hidden rounded-full bg-line">
                  <span className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-violet to-cyan transition-all duration-500" style={{ width: `${step * 50}%` }} />
                </span>
              </div>
            </div>

            {/* Honeypot field — hidden from people, bots tend to fill it */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            {sent ? (
              <div role="status" className="py-10 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-400/10 text-3xl text-emerald-400">
                  ✓
                </div>
                <p className="font-display text-2xl font-semibold">Message sent — thank you!</p>
                <p className="mx-auto mt-3 max-w-sm text-mist">
                  I&apos;ve received your enquiry and will get back to you within one working day.
                </p>
                <button type="button" onClick={() => setSent(false)} className="btn-ghost mt-8 !px-6 !py-3 text-sm">
                  Send another message
                </button>
              </div>
            ) : step === 1 ? (
              <div className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm text-mist">Name *</span>
                    <input className={field} value={data.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="Your name" required />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-mist">Email *</span>
                    <input className={field} type="email" value={data.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="you@company.com" required />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block text-sm text-mist">Phone (optional)</span>
                  <input className={field} type="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" placeholder="+1 555 000 000" />
                </label>
                <fieldset>
                  <legend className="mb-3 text-sm text-mist">Timeline</legend>
                  <div className="flex flex-wrap gap-3">
                    {priorities.map((p) => (
                      <button
                        key={p}
                        type="button"
                        aria-pressed={data.priority === p}
                        onClick={() => set("priority", p)}
                        className={`rounded-full border px-5 py-2.5 text-sm transition ${data.priority === p ? "border-cyan bg-cyan/10 text-white" : "border-line text-mist hover:border-white/40"}`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            ) : (
              <div className="space-y-5">
                <fieldset>
                  <legend className="mb-3 text-sm text-mist">How can I help? *</legend>
                  <div className="flex flex-wrap gap-3">
                    {topics.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={data.topic === t}
                        onClick={() => set("topic", t)}
                        className={`rounded-full border px-5 py-2.5 text-sm transition ${data.topic === t ? "border-cyan bg-cyan/10 text-white" : "border-line text-mist hover:border-white/40"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label className="block">
                  <span className="mb-2 block text-sm text-mist">Message *</span>
                  <textarea className={`${field} min-h-40 resize-y`} value={data.message} onChange={(e) => set("message", e.target.value)} placeholder="What are you building, and where can I help?" required />
                </label>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-mist">
                  <input type="checkbox" checked={data.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 h-4 w-4 accent-cyan" />
                  I agree that my details are used only to reply to this enquiry.
                </label>
              </div>
            )}

            {!sent && (
              <>
                <p id="form-error" role="alert" className="mt-5 min-h-6 text-sm text-rose-400">
                  {error}
                </p>
                <div className="mt-2 flex items-center justify-between gap-4">
                  {step === 2 ? (
                    <button type="button" disabled={sending} onClick={() => { setError(""); setStep(1); }} className="btn-ghost !px-6 !py-3 text-sm disabled:opacity-50">
                      Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <button type="submit" disabled={sending} aria-busy={sending} className="btn-primary disabled:cursor-wait disabled:opacity-70">
                    {step === 1 ? "Next" : sending ? "Sending…" : "Send message"}
                    {sending ? (
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
                    ) : (
                      <Arrow className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
