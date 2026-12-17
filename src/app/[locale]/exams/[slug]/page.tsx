import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { CTAButton } from "@/components/CTA";
import { ExamLogo } from "@/components/ExamLogo";
import { getDict, notFoundMetadata } from "@/i18n/translations";
import { DEFAULT_LOCALE, LOCALES, isLocale, localPath } from "@/lib/i18n";
import { pageSeo } from "@/lib/seo";
import { EXAMS, SITE, getExam } from "@/lib/site";

interface ExamProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    EXAMS.map((exam) => ({ locale, slug: exam.slug })),
  );
}

export async function generateMetadata({
  params,
}: ExamProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const exam = getExam(slug);
  if (!isLocale(locale) || !exam) {
    return notFoundMetadata(isLocale(locale) ? locale : DEFAULT_LOCALE);
  }
  const copy = exam.copy[locale];
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    ...pageSeo(
      locale,
      `/exams/${exam.slug}`,
      copy.metaTitle,
      copy.metaDescription,
    ),
  };
}

export default async function ExamPage({ params }: ExamProps) {
  const { locale, slug } = await params;
  const exam = getExam(slug);
  if (!isLocale(locale) || !exam) notFound();
  const t = getDict(locale);
  const copy = exam.copy[locale];
  const name = exam.name[locale];
  const path = localPath(locale, `/exams/${exam.slug}`);

  const crumbs = [
    { label: t.common.breadcrumbHome, href: localPath(locale, "/") },
    { label: t.common.catalogCrumb, href: localPath(locale, "/exams") },
    { label: name, href: path },
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.home.prepareFor(name),
    description: copy.description,
    url: `${SITE.url}${path}`,
    provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
    areaServed: SITE.cities,
    inLanguage: locale,
  };

  const faqJsonLd =
    copy.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: copy.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  const others = EXAMS.filter((e) => e.slug !== exam.slug);

  return (
    <div className="interior-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(crumbs, SITE.url)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}

      <section className="exam-hero border-b">
        <div className="container-x">
          <Breadcrumbs items={crumbs} label={t.common.breadcrumbs} />
          <div className="exam-hero-grid">
            <div className="exam-hero-main">
              <ExamLogo logo={exam.logo} size="lg" />
              <h1>{name}</h1>
              <p className="exam-tagline-lg">{copy.tagline}</p>
              <p className="measure">{copy.description}</p>
              <p className="points-heading">{t.common.whatsIncluded}</p>
              <ul className="exam-points">
                {copy.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <aside className="offer-panel">
              <p className="section-label">{t.common.specialOffer}</p>
              <p className="offer-value">{exam.price.discount}</p>
              <hr className="offer-divider" />
              <CTAButton exam={name} />
            </aside>
          </div>
        </div>
      </section>

      {copy.sections.length > 0 ? (
        <section className="section-y border-b">
          <div className="container-x exam-body-grid">
            {copy.sections.map((s) => (
              <article key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {copy.faq.length > 0 ? (
        <section className="section-y border-b">
          <div className="container-x">
            <h2 className="exam-faq-heading">
              {t.examDetail.faqHeading(name)}
            </h2>
            <ul className="exam-faq-list">
              {copy.faq.map((f) => (
                <li key={f.q} className="card">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section-y border-b tint-sun">
        <div className="container-x interior-cta-inner">
          <div>
            <h2>{t.examDetail.ctaHeading(name)}</h2>
            <p>{t.examDetail.ctaText}</p>
          </div>
          <CTAButton exam={name}>{t.common.ctaConsult}</CTAButton>
        </div>
      </section>

      <section className="related">
        <div className="container-x">
          <p className="section-label">{t.common.otherExams}</p>
          <ul>
            {others.map((e) => (
              <li key={e.slug}>
                <Link
                  href={localPath(locale, `/exams/${e.slug}`)}
                  className="chip"
                >
                  <ExamLogo logo={e.logo} size="sm" bare />
                  {e.name[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
