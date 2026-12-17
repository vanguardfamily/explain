import { CITY_FLAG } from "@/lib/site";

export function CityFlag({
  city,
  className = "",
}: {
  city: string;
  className?: string;
}) {
  const code = CITY_FLAG[city];
  if (!code) return null;
  return (
    <span
      aria-hidden
      className={`inline-block h-[1em] w-[1.5em] shrink-0 rounded-[2px] bg-cover bg-center ring-1 ring-black/10 ${className}`}
      style={{ backgroundImage: `url(/flags/${code}.svg)` }}
    />
  );
}
