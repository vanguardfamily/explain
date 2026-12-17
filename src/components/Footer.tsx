import Link from "next/link";
import { getDict } from "@/i18n/translations";
import { localPath, type Locale } from "@/lib/i18n";
import { EXAMS, SITE } from "@/lib/site";
import { CTAButton } from "./CTA";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <footer className="bg-ink text-paper">
      <div className="container-x section-y">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl">ExamAssist</p>
            <p className="mt-3 max-w-sm text-sm text-paper/70">
              {t.common.footerTagline}
            </p>
            <p className="data mt-6 text-xs text-sun">{t.site.citiesLine}</p>
          </div>

          <div className="md:col-span-3">
            <p className="label text-sun">{t.common.footerNav}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href={localPath(locale, "/")}
                  className="transition-colors hover:text-sun"
                >
                  {t.common.breadcrumbHome}
                </Link>
              </li>
              <li>
                <Link
                  href={localPath(locale, "/exams")}
                  className="transition-colors hover:text-sun"
                >
                  {t.common.navExams}
                </Link>
              </li>
              <li>
                <Link
                  href={localPath(locale, "/about")}
                  className="transition-colors hover:text-sun"
                >
                  {t.common.navAbout}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="label text-sun">{t.common.examsLabel}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {EXAMS.map((e) => (
                <li key={e.slug}>
                  <Link
                    href={localPath(locale, `/exams/${e.slug}`)}
                    className="transition-colors hover:text-sun"
                  >
                    {e.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
            {SITE.whatsapp ? (
              <a
                href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block text-sm font-semibold text-sun hover:underline"
              >
                WhatsApp: +{SITE.whatsapp.replace(/\D/g, "")}
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-paper/20 pt-8 sm:flex-row sm:items-center">
          <p className="data text-xs text-paper/60">
            {t.common.rights(new Date().getFullYear())}
          </p>
          <CTAButton className="w-full sm:w-auto" variant="dark">
            {t.common.ctaTake}
          </CTAButton>
        </div>
      </div>
    </footer>
  );
}
