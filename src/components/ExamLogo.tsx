/* Логотип экзамена на светлой плашке. Для экзаменов без файла — фирменный текст. */
export function ExamLogo({
  logo,
  size = "md",
}: {
  logo: { src?: string; text?: string; alt: string };
  size?: "sm" | "md" | "lg";
}) {
  const h = size === "sm" ? "h-9" : size === "lg" ? "h-16" : "h-12";
  const imgH = size === "sm" ? "max-h-5" : size === "lg" ? "max-h-9" : "max-h-7";
  return (
    <span
      className={`inline-flex ${h} items-center justify-center rounded-2xl border-2 border-ink bg-white px-3.5`}
    >
      {logo.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo.src} alt={logo.alt} className={`${imgH} w-auto max-w-[9rem] object-contain`} />
      ) : (
        <span className="font-display tracking-tight text-ink" style={{ fontSize: size === "lg" ? 26 : size === "sm" ? 15 : 20 }}>
          {logo.text}
        </span>
      )}
    </span>
  );
}
