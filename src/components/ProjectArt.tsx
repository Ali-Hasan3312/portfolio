import type { Project } from "@/lib/data";

/** Stylised UI mockups (pure CSS/SVG) — swap for real screenshots via next/image when available. */
export default function ProjectArt({ project }: { project: Project }) {
  const [a, b] = project.hue;
  return (
    <div
      className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10"
      style={{ background: `radial-gradient(120% 120% at 0% 0%, ${a}55, transparent 55%), radial-gradient(120% 120% at 100% 100%, ${b}55, transparent 55%), #0a1029` }}
      aria-hidden="true"
    >
      <div className="absolute inset-x-[7%] top-[10%] bottom-0 overflow-hidden rounded-t-xl border border-white/15 bg-ink/80 shadow-2xl backdrop-blur transition-transform duration-700 group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 h-2 w-1/3 rounded-full bg-white/10" />
        </div>
        <div className="flex h-full gap-3 p-3">
          <div className="hidden w-1/5 flex-col gap-2 sm:flex">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="h-2 rounded-full" style={{ background: i === 1 ? a : "rgba(255,255,255,0.1)", width: `${90 - i * 8}%` }} />
            ))}
          </div>
          <div className="flex-1">
            <Body project={project} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Body({ project }: { project: Project }) {
  const [a, b] = project.hue;
  const grad = `linear-gradient(90deg, ${a}, ${b})`;
  switch (project.kind) {
    case "delivery":
      return (
        <div className="grid h-full grid-cols-5 gap-3">
          <div className="col-span-3 space-y-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg bg-white/5 p-2">
                <span className="h-6 w-6 rounded-md" style={{ background: grad, opacity: 1 - i * 0.2 }} />
                <span className="h-2 flex-1 rounded-full bg-white/15" />
                <span className="h-4 w-10 rounded-full" style={{ background: i === 0 ? b : "rgba(255,255,255,0.1)" }} />
              </div>
            ))}
          </div>
          <div className="col-span-2 rounded-lg bg-white/5 p-2">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <path d="M10 80 C 30 60, 40 70, 55 45 S 80 20, 90 15" fill="none" stroke={b} strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="10" cy="80" r="5" fill={a} />
              <circle cx="90" cy="15" r="5" fill={b} />
            </svg>
          </div>
        </div>
      );
    case "fleet":
      return (
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-1 rounded-lg bg-white/5 p-2">
              <span className="h-5 w-8 rounded-sm border border-white/30" style={{ background: i % 5 === 0 ? `${b}66` : "transparent" }} />
              <span className="h-1 w-10 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: i % 7 === 3 ? "#f59e0b" : "#34d399" }} />
            </div>
          ))}
        </div>
      );
    case "health":
      return (
        <div className="flex h-full flex-col gap-2">
          <div className="grid grid-cols-3 gap-2">
            {["♥", "◔", "⚡"].map((s, i) => (
              <div key={s} className="rounded-lg bg-white/5 p-2 text-xs" style={{ color: i === 0 ? b : "#ffffff99" }}>
                {s} <span className="ml-1 inline-block h-2 w-8 rounded-full bg-white/15" />
              </div>
            ))}
          </div>
          <div className="flex-1 rounded-lg bg-white/5 p-2">
            <svg viewBox="0 0 200 60" className="h-full w-full" preserveAspectRatio="none">
              <path d="M0 35 L30 35 L38 10 L46 55 L54 30 L80 32 L95 32 L102 15 L110 48 L118 32 L150 33 L160 20 L168 42 L176 32 L200 32" fill="none" stroke={b} strokeWidth="2" />
            </svg>
          </div>
        </div>
      );
    case "tracking":
      return (
        <div className="flex h-full flex-col gap-2">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg bg-white/5 p-2">
                <span className="block h-3 w-8 rounded" style={{ background: grad }} />
                <span className="mt-1 block h-1.5 w-12 rounded-full bg-white/15" />
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-1.5 rounded-lg bg-white/5 p-2">
            {[40, 65, 35, 80, 55, 90, 70, 60, 85, 45].map((h, i) => (
              <span key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: grad, opacity: 0.5 + i * 0.05 }} />
            ))}
          </div>
        </div>
      );
    case "shop":
      return (
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="rounded-lg bg-white/5 p-1.5">
              <span className="block aspect-square rounded-md" style={{ background: `linear-gradient(${i * 60}deg, ${a}aa, ${b}55)` }} />
              <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-white/20" />
              <span className="mt-1 block h-1.5 w-1/3 rounded-full" style={{ background: b }} />
            </div>
          ))}
        </div>
      );
    case "jobs":
      return (
        <div className="space-y-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg bg-white/5 p-2">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full" style={{ background: grad }} />
                <span className="h-2 w-1/3 rounded-full bg-white/25" />
                <span className="ml-auto h-4 w-12 rounded-full border" style={{ borderColor: b }} />
              </div>
              <div className="mt-1.5 flex gap-1.5 pl-7">
                <span className="h-1.5 w-8 rounded-full bg-white/10" />
                <span className="h-1.5 w-10 rounded-full bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      );
  }
}
