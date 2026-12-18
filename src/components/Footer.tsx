import { getDict } from "@/i18n/translations";
import type { Locale } from "@/lib/i18n";
import { EXAMS, SITE } from "@/lib/site";
import { CTAButton } from "./CTA";

/* Футер без переходов на другие страницы. */
export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const wa = SITE.whatsapp.replace(/\D/g, "");

  return (
    <footer className="bg-ink text-paper">
      <div className="container-x section-y">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-2xl">ExamAssist</p>
            <p className="mt-3 max-w-sm text-sm text-paper/70">
              {t.common.footerTagline}
            </p>
            <p className="data mt-6 text-xs text-sun">{t.site.citiesLine}</p>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <p className="text-sm text-paper/70">
              {EXAMS.map((e) => e.name[locale]).join(" · ")}
            </p>
            {wa ? (
              <a
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block text-sm font-semibold text-sun hover:underline"
              >
                WhatsApp: +{wa}
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-paper/20 pt-8 sm:flex-row sm:items-center">
          <p className="data text-xs text-paper/60">
            {t.common.rights(new Date().getFullYear())}
          </p>
          <CTAButton className="w-full sm:w-auto" variant="dark">
            {t.common.ctaWrite}
          </CTAButton>
        </div>
      </div>
    </footer>
  );
}
