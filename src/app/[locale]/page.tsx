import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClientHero } from "@/components/ClientHero";
import { CTAButton } from "@/components/CTA";
import { CityFlag } from "@/components/CityFlag";
import { ExamLogo } from "@/components/ExamLogo";
import { Reveal } from "@/components/Reveal";
import { getDict, notFoundMetadata } from "@/i18n/translations";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import { CITY_COUNTRY, CITY_COUNTRY_KK, EXAMS, SITE } from "@/lib/site";

/*
 * Единственная страница сайта — для клиентов после оплаты брони.
 * Переходов на другие страницы нет; все кнопки ведут в WhatsApp.
 */

interface ClientProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ClientProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return notFoundMetadata(DEFAULT_LOCALE);
  const t = getDict(locale);
  return { title: { absolute: t.site.title } };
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

export default async function ClientPage({ params }: ClientProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const c = t.client;
  const countryOf = (city: string) =>
    (locale === "kk" ? CITY_COUNTRY_KK : CITY_COUNTRY)[city] ?? "";

  return (
    <div className="home-page">
      {/* Hero */}
      <ClientHero />

      {/* Steps — green field */}
      <section className="section-y field-green border-y-2 border-ink">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {c.stepsHeading}
            </Reveal>
            <p className="text-sm font-semibold text-ink/70">{c.stepsNote}</p>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.n}
                delay={(i % 3) * 140}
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

      {/* Mock test + rules */}
      <section className="home-method section-y border-b-2 border-ink">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {c.mockHeading}
            </Reveal>
            <p className="measure mt-5 text-ink-soft">{c.mockLead}</p>
            <Reveal as="ul" className="mt-6 flex flex-wrap gap-2.5" delay={90}>
              {c.mockPoints.map((m) => (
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
                {c.rulesCardTitle}
              </p>
              <p className="mt-4 max-w-md text-sm text-ink/75">
                {c.rulesCardText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Exams */}
      <section className="home-exams section-y border-b-2 border-ink tint-gray">
        <div className="container-x">
          <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
            {c.examsHeading}
          </Reveal>
          <p className="mt-4 max-w-xl text-sm text-ink-soft">{c.examsLead}</p>
          <Reveal
            as="ul"
            className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
            delay={90}
          >
            {EXAMS.map((exam) => (
              <li
                key={exam.slug}
                className="card card-glow flex flex-col gap-4 p-6"
              >
                <ExamLogo logo={exam.logo} />
                <div className="flex-1">
                  <h3 className="text-2xl">{exam.name[locale]}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft">
                    {exam.copy[locale].tagline}
                  </p>
                </div>
                <CTAButton
                  exam={exam.name[locale]}
                  variant="secondary"
                  className="self-start !text-xs"
                >
                  {c.examCta}
                </CTAButton>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Prepare */}
      <section className="home-goals section-y border-b-2 border-ink">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {c.prepareHeading}
            </Reveal>
            <p className="measure mt-5 text-ink-soft">{c.prepareLead}</p>
          </div>
          <Reveal
            as="ul"
            className="grid content-start gap-3 lg:col-span-6 lg:col-start-7"
            delay={90}
          >
            {c.prepare.map((item) => (
              <li key={item} className="card flex items-start gap-3 p-4 text-sm">
                <CheckIcon className="mt-0.5 shrink-0 text-accent-strong" />
                {item}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Cities */}
      <section className="home-cities section-y border-b-2 border-ink tint-gray">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
              {c.citiesHeading}
            </Reveal>
            <p className="measure mt-5 text-ink-soft">{c.citiesLead}</p>
            <div className="mt-8">
              <CTAButton />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label text-ink-soft">{c.citiesLabel}</p>
            <Reveal as="ul" className="mt-4 grid gap-4" delay={80}>
              {SITE.cities.map((city) => (
                <li
                  key={city}
                  className="card card-glow flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-6 py-5"
                >
                  <span className="flex items-center gap-4">
                    <CityFlag city={city} className="text-3xl sm:text-4xl" />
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

      {/* FAQ */}
      <section className="home-faq section-y border-b-2 border-ink">
        <div className="container-x">
          <Reveal as="h2" className="text-[clamp(1.85rem,3.5vw,3rem)]">
            {c.faqHeading}
          </Reveal>
          <Reveal className="mt-8 grid gap-5 md:grid-cols-2" delay={90}>
            {c.faq.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="text-lg">{f.q}</h3>
                <p className="mt-2 text-sm text-ink-soft">{f.a}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Final CTA — green */}
      <section className="home-conversion section-y">
        <div className="container-x flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal
              as="h2"
              className="max-w-xl text-[clamp(1.85rem,3.5vw,3.25rem)]"
            >
              {c.finalHeading}
            </Reveal>
            <p className="mt-4 max-w-lg text-sm text-ink/75">{c.finalText}</p>
            <p className="data mt-6 max-w-md text-xs text-ink/60">
              {c.privacyNote}
            </p>
          </div>
          <CTAButton variant="field" className="w-full md:w-auto" />
        </div>
      </section>
    </div>
  );
}
