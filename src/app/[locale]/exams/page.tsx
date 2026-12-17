import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { CTAButton, ExamLink } from "@/components/CTA";
import { ExamLogo } from "@/components/ExamLogo";
import { getDict, notFoundMetadata } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale, localPath } from "@/lib/i18n";
import { pageSeo } from "@/lib/seo";
import { EXAMS, SITE } from "@/lib/site";

interface ExamsProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ExamsProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return notFoundMetadata(DEFAULT_LOCALE);
  const t = getDict(locale);
  return {
    title: t.examsPage.metaTitle,
    description: t.examsPage.metaDescription,
    ...pageSeo(
      locale,
      "/exams",
      t.examsPage.metaTitle,
      t.examsPage.metaDescription,
    ),
  };
}

export default async function ExamsPage({ params }: ExamsProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);

  const crumbs = [
    { label: t.common.breadcrumbHome, href: localPath(locale, "/") },
    { label: t.common.catalogCrumb, href: localPath(locale, "/exams") },
  ];

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.examsPage.h1,
    itemListElement: EXAMS.map((exam, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: exam.name[locale],
      url: `${SITE.url}${localPath(locale, `/exams/${exam.slug}`)}`,
    })),
  };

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
      />

      <section className="exams-intro border-b">
        <div className="container-x">
          <Breadcrumbs items={crumbs} label={t.common.breadcrumbs} />
          <p className="section-label mt-8">{t.examsPage.label}</p>
          <h1>{t.examsPage.h1}</h1>
          <p className="interior-lede">{t.examsPage.lede}</p>
        </div>
      </section>

      <section className="exams-catalog border-b">
        <div className="container-x">
          <ul className="exam-list">
            {EXAMS.map((exam, i) => {
              const copy = exam.copy[locale];
              const href = localPath(locale, `/exams/${exam.slug}`);
              return (
                <li key={exam.slug} className="exam-row">
                  <div className="exam-row-inner">
                    <div className="exam-identity">
                      <span className="exam-index data">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <ExamLogo logo={exam.logo} size="md" />
                      <h2 className="exam-title">{exam.name[locale]}</h2>
                      <p className="exam-tagline">{copy.tagline}</p>
                    </div>
                    <div className="exam-body">
                      <p className="exam-desc">{copy.description}</p>
                    </div>
                    <div className="exam-offer">
                      <p className="section-label">{t.common.specialOffer}</p>
                      <span className="offer-pill">
                        {t.common.discount} {exam.price.discount}
                      </span>
                      <div className="exam-actions">
                        <CTAButton exam={exam.name[locale]} />
                        <ExamLink href={href}>{t.common.more}</ExamLink>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section-y tint-sun">
        <div className="container-x interior-cta-inner">
          <div>
            <h2>{t.examsPage.notSureHeading}</h2>
            <p>{t.examsPage.notSureText}</p>
          </div>
          <CTAButton>{t.common.ctaConsult}</CTAButton>
        </div>
      </section>
    </div>
  );
}
