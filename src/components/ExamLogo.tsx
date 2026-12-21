export function ExamLogo({ logo, big = false }: { logo: { src?: string; text?: string; alt: string }; big?: boolean }) {
  return (
    <span className={"inline-flex items-center rounded-xl bg-white " + (big ? "h-14 px-4" : "h-8")}>
      {logo.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo.src} alt={logo.alt} className={"w-auto object-contain object-left " + (big ? "h-8 max-w-[13rem]" : "h-6 max-w-[9.5rem]")} />
      ) : (
        <span className={"display " + (big ? "text-2xl" : "text-lg")}>{logo.text}</span>
      )}
    </span>
  );
}
