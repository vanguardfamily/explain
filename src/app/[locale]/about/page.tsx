import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { CTAButton } from "@/components/CTA";
import { CityFlag } from "@/components/CityFlag";
import { getDict, notFoundMetadata } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale, localPath } from "@/lib/i18n";
import { pageSeo } from "@/lib/seo";
import { CITY_COUNTRY, CITY_COUNTRY_KK, SITE } from "@/lib/site";

interface AboutProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AboutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return notFoundMetadata(DEFAULT_LOCALE);
  const t = getDict(locale);
  return {
    title: t.about.metaTitle,
    description: t.about.metaDescription,
    ...pageSeo(locale, "/about", t.about.metaTitle, t.about.metaDescription),
  };
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export default async function AboutPage({ params }: AboutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const countryOf = (city: string) =>
    (locale === "kk" ? CITY_COUNTRY_KK : CITY_COUNTRY)[city] ?? "";

  const crumbs = [
    { label: t.common.breadcrumbHome, href: localPath(locale, "/") },
    { label: t.common.navAbout, href: localPath(locale, "/about") },
  ];

  return (
    <div className="interior-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(crumbs, SITE.url)),
        }}
      />

      <section className="about-intro border-b">
        <div className="container-x">
          <Breadcrumbs items={crumbs} label={t.common.breadcrumbs} />
          <h1 className="mt-8">{t.about.h1}</h1>
          <p className="interior-lede">
            {t.about.ledeBefore}
            <mark className="bg-sun px-1">{t.about.ledeMark}</mark>
            {t.about.ledeAfter}
          </p>
          <div className="about-story">
            {t.about.story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="about-stats border-b">
        <div className="container-x">
          <dl className="stats-grid">
            {t.about.stats.map((s) => (
              <div key={s.label} className="stat">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <p className="stat-value">{s.value}</p>
                  <p className="stat-label">{s.label}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {t.about.team.length > 0 ? (
        <section className="about-team section-y border-b">
          <div className="container-x">
            <h2>{t.about.teamHeading}</h2>
            <ul className="team-list">
              {t.about.team.map((m) => (
                <li key={m.name} className="team-card">
                  <span className="team-initials" aria-hidden="true">
                    {initials(m.name)}
                  </span>
                  <div>
                    <h3 className="team-name">{m.name}</h3>
                    <p className="label">{m.role}</p>
                    <p className="team-bio">{m.bio}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="consent">{t.about.consent}</p>
          </div>
        </section>
      ) : null}

      <section className="about-cities section-y border-b">
        <div className="container-x cities-grid">
          <div>
            <h2>{t.about.citiesHeading}</h2>
            <p className="cities-note">{t.about.citiesNote}</p>
          </div>
          <ul className="about-cities-list">
            {SITE.cities.map((city) => (
              <li key={city}>
                <span className="city font-display inline-flex items-center gap-3">
                  <CityFlag city={city} />
                  {city}
                </span>
                <span className="data">
                  {countryOf(city)} · {t.common.offlineSupport}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-philosophy section-y border-b tint-gray">
        <div className="container-x philosophy-grid">
          <h2 className="text-[clamp(1.85rem,3.5vw,3rem)]">
            {t.about.philosophyHeading}
          </h2>
          <div>
            <p className="measure">{t.about.philosophyText}</p>
            <div className="philosophy-cta">
              <CTAButton />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y tint-sun">
        <div className="container-x interior-cta-inner">
          <div>
            <h2>{t.about.notSureHeading}</h2>
            <p>{t.about.notSureText}</p>
          </div>
          <CTAButton>{t.common.ctaConsult}</CTAButton>
        </div>
      </section>
    </div>
  );
}
