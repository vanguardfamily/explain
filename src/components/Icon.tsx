const P: Record<string, string> = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  x: "M6 6l12 12M18 6L6 18",
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  down: "M12 4v11M7 11l5 5 5-5M5 20h14",
  out: "M8 16L17 7M9 7h8v8",
  computer: "M4 5h16v11H4zM2 20h20",
  phone: "M7 2.5h10v19H7zM11 18.5h2",
  account: "M4 5h16v10H4zM8 20l4-5 4 5",
  keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8",
  ticket: "M3 7h18v3.5a1.5 1.5 0 000 3V17H3v-3.5a1.5 1.5 0 000-3z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  chat: "M4 5h16v11H9l-5 4z",
  chevron: "M6 9l6 6 6-6",
};
export function Icon({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={"shrink-0 " + className}>
      <path d={P[name]} />
    </svg>
  );
}
