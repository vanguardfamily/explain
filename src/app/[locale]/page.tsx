import { ClientStories } from "@/components/ClientStories";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTAButton, ExamLink } from "@/components/CTA";
import { CityFlag } from "@/components/CityFlag";
import { ExamLogo } from "@/components/ExamLogo";
import { Reveal } from "@/components/Reveal";
import { HeroRoute } from "@/components/HeroRoute";
import { getDict, notFoundMetadata } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale, localPath } from "@/lib/i18n";
import { pageSeo } from "@/lib/seo";
import { EXAMS, CITY_COUNTRY, CITY_COUNTRY_KK, SITE } from "@/lib/site";

interface HomeProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: HomeProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return notFoundMetadata(DEFAULT_LOCALE);
  const t = getDict(locale);
  return {
    title: { absolute: t.home.metaTitle },
    description: t.home.metaDescription,
    ...pageSeo(locale, "/", t.home.metaTitle, t.home.metaDescription),
  };
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      aria-hidden="true"
      className={className}
    >
      <circle cx="9" cy="9" r="9" fill="currentColor" />
      <path
        d="M5 9.2l2.6 2.6L13 6.5"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default async function HomePage({ params }: HomeProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const countryOf = (city: string) =>
    (locale === "kk" ? CITY_COUNTRY_KK : CITY_COUNTRY)[city] ?? "";

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: t.home.serviceType,
    provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
    areaServed: SITE.cities,
    inLanguage: locale,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.common.examsLabel,
      itemListElement: EXAMS.map((e) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: t.home.prepareFor(e.name[locale]),
          description: e.copy[locale].tagline,
        },
      })),
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.home.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="home-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <HeroRoute />
      {/* Exam links */}
      <section className="home-exam-strip container-x border-b border-line pb-10 pt-8">
        <aside>
          <p className="label text-ink-soft">{t.common.examsLabel}</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {EXAMS.map((exam) => (
              <Link
                key={exam.slug}
                href={localPath(locale, `/exams/${exam.slug}`)}
                className="chip"
              >
                <ExamLogo logo={exam.logo} size="sm" bare />
                {exam.name[locale]}
              </Link>
            ))}
          </div>
        </aside>

        <p className="mt-8 max-w-xl text-sm text-ink-soft">{t.home.stripNote}</p>
      </section>

      {/* Pain */}
      <section className="home-pain section-y border-b-2 border-ink tint-gray">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {t.home.painHeading}
            </Reveal>
            <p className="measure mt-5 text-ink-soft">{t.home.painLead}</p>
            <p className="mt-5 font-display text-xl text-accent-strong sm:text-2xl">
              {t.home.painAlt}
            </p>
          </div>
          <div className="lg:col-span-7">
            <Reveal as="ul" className="flex flex-wrap gap-2.5" delay={90}>
              {t.home.painPoints.map((p) => (
                <li
                  key={p}
                  className="chip pain-crossed text-ink-soft"
                >
                  {p}
                </li>
              ))}
            </Reveal>
            <p className="mt-8 max-w-2xl font-display text-xl leading-snug sm:text-2xl">
              {t.home.painFlow}
            </p>
            <p className="mt-3 max-w-md text-sm text-ink-soft">
              {t.home.painSave}
            </p>
          </div>
        </div>
      </section>

      {/* Method */}
      <section className="home-method section-y border-b-2 border-ink">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {t.home.methodHeading}
            </Reveal>
            <p className="measure mt-5 text-ink-soft">{t.home.methodLead}</p>
            <Reveal as="ul" className="mt-6 flex flex-wrap gap-2.5" delay={90}>
              {t.home.methodPoints.map((m) => (
                <li key={m} className="chip chip-green">
                  <CheckIcon className="text-accent-strong" />
                  {m}
                </li>
              ))}
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <div className="rotate-[-1.5deg] rounded-3xl border-2 border-ink bg-sun p-6 sm:p-8">
              <p className="font-display text-2xl leading-snug sm:text-3xl">
                {t.home.methodCardTitle}
              </p>
              <p className="mt-4 max-w-md text-sm text-ink/75">
                {t.home.methodCardText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Steps — full green field, chase light */}
      <section className="section-y field-green border-b-2 border-ink">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {t.home.stepsHeading}
            </Reveal>
            <p className="text-sm font-semibold text-ink/70">
              {t.home.stepsNote}
            </p>
          </div>

          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {t.home.steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.n}
                delay={i * 140}
                className="card flex flex-col gap-4 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="data rounded-full bg-ink px-3 py-1 text-sm font-medium text-paper">
                    {s.n}
                  </span>
                  <span className="led" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Goals */}
      <section className="home-goals section-y border-b-2 border-ink tint-gray">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-ink-soft">{t.home.goalsLabel}</p>
            <Reveal as="h2" className="mt-3 text-[clamp(1.85rem,3.5vw,3rem)]">
              {t.home.goalsHeading}
            </Reveal>
          </div>
          <Reveal
            as="ul"
            className="flex flex-wrap content-start gap-2.5 lg:col-span-6 lg:col-start-7"
            delay={90}
          >
            {t.home.goals.map((goal) => (
              <li key={goal} className="chip chip-green">
                {goal}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Cities */}
      <section className="home-cities section-y border-b-2 border-ink">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {t.home.citiesHeading}
            </Reveal>
            <p className="measure mt-5 text-ink-soft">{t.home.citiesLead}</p>
            <p className="mt-4 max-w-md text-sm font-semibold">
              {t.home.citiesStrong}
            </p>
            <div className="mt-8">
              <CTAButton>{t.common.ctaTake}</CTAButton>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label text-ink-soft">{t.home.citiesLabel}</p>
            <Reveal as="ul" className="mt-4 grid gap-4" delay={80}>
              {SITE.cities.map((city) => (
                <li
                  key={city}
                  className="card card-glow flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-6 py-5"
                >
                  <span className="flex items-center gap-4">
                    <CityFlag
                      city={city}
                      className="text-3xl sm:text-4xl"
                    />
                    <span className="flex flex-col">
                      <span className="font-display text-3xl sm:text-4xl">
                        {city}
                      </span>
                      <span className="data text-[11px] uppercase text-ink-soft">
                        {countryOf(city)}
                      </span>
                    </span>
                  </span>
                  <span className="data text-[11px] uppercase text-ink-soft">
                    {t.common.offlineSupport}
                  </span>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trust — yellow field */}
      <section className="home-trust section-y tint-sun border-b-2 border-ink">
        <div className="container-x">
          <Reveal
            as="h2"
            className="max-w-2xl text-[clamp(1.85rem,3.5vw,3rem)]"
          >
            {t.home.trustHeading}
          </Reveal>
          <Reveal className="trust-stat-stage mt-10" delay={90}>
            <div className="trust-orbit" aria-hidden="true">
              <span className="trust-orbit-ring trust-orbit-ring-a" />
              <span className="trust-orbit-ring trust-orbit-ring-b" />
              <span className="trust-orbit-core">✓</span>
            </div>
            <div className="trust-stat-grid grid gap-6 sm:grid-cols-2">
              {t.home.trustStats.map((s) => (
                <div key={s.title} className="card min-w-0 overflow-hidden p-6 sm:p-7">
                  <p className="data text-5xl text-accent-strong sm:text-6xl">
                    {s.value}
                  </p>
                  <h3 className="mt-3 text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{s.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal
            as="ul"
            className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            delay={140}
          >
            {t.home.trustPoints.map((p) => (
              <li key={p.title} className="card card-glow min-w-0 p-6">
                <CheckIcon className="text-accent-strong" />
                <h3 className="mt-2.5 break-words text-base tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-ink-soft">{p.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Exams */}
      <section className="home-exams section-y border-b-2 border-ink">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {t.home.examsHeading}
            </Reveal>
            <ExamLink href={localPath(locale, "/exams")}>
              {t.home.linkAllExams}
            </ExamLink>
          </div>

          <Reveal
            as="ul"
            className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            delay={90}
          >
            {EXAMS.map((exam) => (
              <li
                key={exam.slug}
                className="card card-glow flex flex-col gap-4 p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <ExamLogo logo={exam.logo} />
                  <span className="data rounded-full border-2 border-ink px-3 py-1 text-xs font-medium">
                    {exam.price.discount}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl">{exam.name[locale]}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft">
                    {exam.copy[locale].tagline}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <ExamLink href={localPath(locale, `/exams/${exam.slug}`)}>
                    {t.common.more}
                  </ExamLink>
                  <CTAButton
                    exam={exam.name[locale]}
                    variant="secondary"
                    className="!text-xs"
                  >
                    {t.common.ctaTake}
                  </CTAButton>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Guarantee */}
      <section className="home-guarantee section-y border-b-2 border-ink tint-gray">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {t.home.guaranteeHeading}
            </Reveal>
            <p className="mt-5 text-ink-soft">{t.home.guaranteeLead}</p>
            <Reveal as="ul" className="mt-5 flex flex-wrap gap-2.5" delay={90}>
              {t.home.guaranteeFix.map((g) => (
                <li key={g} className="chip">
                  {g}
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cases */}
      <section className="home-cases section-y border-b-2 border-ink">
        <div className="container-x">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {t.home.casesHeading}
            </Reveal>
          <ClientStories locale={locale} />
        </div>
      </section>

      {/* FAQ */}
      <section className="home-faq section-y border-b-2 border-ink tint-gray">
        <div className="container-x">
          <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
            {t.home.faqHeading}
          </Reveal>
          <Reveal
            className="mt-8 grid gap-5 md:grid-cols-2"
            delay={90}
          >
            {t.home.faq.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="text-lg">{f.q}</h3>
                <p className="mt-2 text-sm text-ink-soft">{f.a}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Final CTA field — green */}
      <section className="home-conversion section-y border-b-2 border-ink">
        <div className="container-x flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal
              as="h2"
              className="max-w-xl text-[clamp(1.85rem,3.5vw,3.25rem)]"
            >
              {t.home.conversionHeading}
            </Reveal>
            <p className="mt-4 max-w-lg text-sm text-ink/75">
              {t.home.conversionText}
            </p>
            <p className="data mt-6 max-w-md text-xs text-ink/60">
              {t.site.citiesLine}
            </p>
          </div>
          <CTAButton variant="field" className="w-full md:w-auto">
            {t.common.ctaTake}
          </CTAButton>
        </div>
      </section>

      {/* Final CTA (all pages pattern) */}
      <section className="home-advisory section-y">
        <div className="container-x grid gap-6 rounded-3xl border-2 border-ink p-8 sm:p-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal as="h2" className="text-[clamp(1.75rem,3vw,2.75rem)]">
              {t.home.advisoryHeading}
            </Reveal>
            <p className="mt-4 text-sm font-semibold">{t.home.advisoryLead}</p>
            <p className="mt-1 text-sm text-ink-soft">
              {t.home.advisoryLeadIn}
            </p>
            <ul className="mt-3 grid max-w-xl gap-1.5 text-sm sm:grid-cols-2">
              {t.home.advisoryBullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <CTAButton className="w-full lg:w-auto">
              {t.common.ctaConsult}
            </CTAButton>
          </div>
        </div>
        <div className="container-x mt-8">
          <p className="text-xs text-ink-soft">
            <Link
              href={localPath(locale, "/about")}
              className="underline-offset-4 hover:underline"
            >
              {t.home.linkTeam}
            </Link>
            {" · "}
            <Link
              href={localPath(locale, "/exams")}
              className="underline-offset-4 hover:underline"
            >
              {t.home.linkCatalog}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
