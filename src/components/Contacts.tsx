import { CONTACTS } from "@/content/guide";
import { waDisplay, waLink } from "@/lib/wa";

/* Блок контактов: WhatsApp, Instagram, Telegram (если заданы) и основной сайт. */
export function Contacts({
  heading = "Остались вопросы?",
  text = "Мы на связи — пишите, отвечаем быстро.",
}: {
  heading?: string;
  text?: string;
}) {
  const items = [
    { href: waLink("Здравствуйте! У меня вопрос."), label: "WhatsApp", sub: waDisplay(), icon: "💬" },
    CONTACTS.instagram
      ? { href: CONTACTS.instagram, label: "Instagram", sub: CONTACTS.instagram.replace(/^https?:\/\/(www\.)?/, ""), icon: "📸" }
      : null,
    CONTACTS.telegram
      ? { href: CONTACTS.telegram, label: "Telegram", sub: CONTACTS.telegram.replace(/^https?:\/\/(www\.)?/, ""), icon: "✈️" }
      : null,
  ].filter(Boolean) as { href: string; label: string; sub: string; icon: string }[];

  return (
    <section id="contact" className="scroll-mt-28 bg-sun">
      <div className="container-x py-[clamp(3.5rem,8vw,6rem)]">
        <h2 className="text-[clamp(1.85rem,3.5vw,3rem)]">{heading}</h2>
        <p className="mt-3 max-w-md text-ink/75">{text}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="card card-glow flex items-center gap-3 p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-lg" aria-hidden="true">
                  {c.icon}
                </span>
                <span>
                  <span className="block font-semibold">{c.label}</span>
                  <span className="data block text-xs text-ink-soft">{c.sub}</span>
                </span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={CONTACTS.website}
              target="_blank"
              rel="noreferrer"
              className="card card-glow flex items-center gap-3 !bg-ink p-4 text-paper"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sun text-lg" aria-hidden="true">
                🌐
              </span>
              <span>
                <span className="block font-semibold">{CONTACTS.websiteLabel}</span>
                <span className="block text-xs text-paper/70">подробная информация о нас</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
