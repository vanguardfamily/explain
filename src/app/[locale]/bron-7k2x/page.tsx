import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTAButton } from "@/components/CTA";
import { getDict, notFoundMetadata } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";

/*
 * Скрытая страница для клиентов с оплаченной бронью.
 * Доступ только по прямой ссылке: нигде на сайте на неё нет ссылок,
 * её нет в sitemap, поисковикам запрещено индексировать.
 */

interface BookingProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: BookingProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return notFoundMetadata(DEFAULT_LOCALE);
  const t = getDict(locale);
  return {
    title: t.booking.metaTitle,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false },
    },
    alternates: { canonical: null, languages: {} },
    openGraph: null,
  };
}

export default async function BookingPage({ params }: BookingProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const b = t.booking;

  return (
    <div className="interior-page">
      <section className="exams-intro border-b">
        <div className="container-x">
          <p className="section-label">
            <span aria-hidden="true">✓ </span>
            {b.label}
          </p>
          <h1>{b.h1}</h1>
          <p className="interior-lede">{b.lede}</p>
          <div className="mt-8">
            <CTAButton message={b.whatsappMessage}>{b.ctaButton}</CTAButton>
          </div>
        </div>
      </section>

      <section className="section-y border-b">
        <div className="container-x">
          <h2 className="exam-faq-heading">{b.stepsHeading}</h2>
          <ol className="exam-faq-list">
            {b.steps.map((s) => (
              <li key={s.n} className="card">
                <p className="section-label">{s.n}</p>
                <h3 className="mt-3">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y border-b tint-gray">
        <div className="container-x">
          <h2 className="exam-faq-heading">{b.prepareHeading}</h2>
          <ul className="exam-points">
            {b.prepare.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="consent">{b.note}</p>
        </div>
      </section>

      <section className="section-y tint-sun">
        <div className="container-x interior-cta-inner">
          <div>
            <h2>{b.ctaHeading}</h2>
            <p>{b.ctaText}</p>
          </div>
          <CTAButton message={b.whatsappMessage}>{b.ctaButton}</CTAButton>
        </div>
      </section>
    </div>
  );
}
