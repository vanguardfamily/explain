export function StepLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="label flex items-center gap-2 text-accent">
      <span className="rounded-full bg-ink px-2 py-0.5 text-paper">{n}</span>
      {children}
    </p>
  );
}
