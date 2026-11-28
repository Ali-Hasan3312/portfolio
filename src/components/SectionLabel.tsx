export default function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div data-reveal="up" className="mb-12 flex items-center gap-4 text-sm tracking-[0.3em] text-mist uppercase">
      <span className="text-cyan">{index}</span>
      <span className="h-px w-12 bg-linear-to-r from-cyan to-transparent" />
      <span>{label}</span>
    </div>
  );
}
