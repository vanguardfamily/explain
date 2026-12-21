import { CONTACTS, INDEPENDENT } from "@/content/guide";
import { tr } from "@/content/localize";
import { getT } from "@/i18n/ui";
import { waDisplay, waLink } from "@/lib/wa";
import { Icon } from "./Icon";

/* Общий финал страницы: вопрос, каналы связи, основной сайт. */
export function Footer({ locale, title = "Остались вопросы? Напишите нам" }: { locale: string; title?: string }) {
  const t = getT(locale);
  const links = [
    { href: waLink(t("Здравствуйте! У меня вопрос.")), name: "WhatsApp", sub: waDisplay() },
    CONTACTS.instagram && { href: CONTACTS.instagram, name: "Instagram", sub: CONTACTS.instagram.replace(/^https?:\/\/(www\.)?/, "") },
    CONTACTS.telegram && { href: CONTACTS.telegram, name: "Telegram", sub: CONTACTS.telegram.replace(/^https?:\/\/(www\.)?/, "") },
    { href: CONTACTS.website, name: t("Основной сайт"), sub: CONTACTS.websiteLabel },
  ].filter(Boolean) as { href: string; name: string; sub: string }[];
  return (
    <footer id="contact" className="forest scroll-mt-20">
      <div className="wrap grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
        <h2 className="max-w-md text-[clamp(1.6rem,3vw,2.4rem)]">{t(title)}</h2>
        <ul>
          {links.map((l) => (
            <li key={l.name} className="border-t border-white/20 last:border-b">
              <a href={l.href} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 py-4 hover:text-sun">
                <span className="text-lg font-bold">{l.name}</span>
                <span className="flex items-center gap-3 text-paper/75">{l.sub}<Icon name="out" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap grid gap-3 pb-8 text-sm leading-relaxed text-paper/70">
        <p className="max-w-2xl">{tr(locale, INDEPENDENT)}</p>
        <p>© {new Date().getFullYear()} ExamAssist</p>
      </div>
    </footer>
  );
}
