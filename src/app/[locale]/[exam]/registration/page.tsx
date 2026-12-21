import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { PAGES, getExams } from "@/content/guide";
import { LOCALES, isLocale } from "@/lib/i18n";

interface Props { params: Promise<{ locale: string; exam: string }> }
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.flatMap((locale) => PAGES.map((p) => ({ locale, exam: p.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam } = await params;
  return { title: { absolute: `Как записаться на ${PAGES.find((p) => p.slug === exam)?.title ?? "экзамен"}, ExamAssist` } };
}

export default async function Registration({ params }: Props) {
  const { locale, exam } = await params;
  const page = PAGES.find((p) => p.slug === exam);
  if (!isLocale(locale) || !page) notFound();
  const list = getExams(page.exams);
  return (
    <>
      <Header />
      <section className="forest">
        <div className="wrap pb-14 pt-4">
          <Link href={`/${page.slug}`} className="flex min-h-11 w-fit items-center gap-2 font-semibold text-paper/80 hover:text-sun"><Icon name="back" /> Гид по {page.title}</Link>
          <h1 className="mt-6 max-w-3xl text-[clamp(1.75rem,4vw,3rem)]">Как записаться на {page.title}</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper/85">Идите по шагам на официальном сайте экзамена. Чёрная метка показывает, какую кнопку искать на сайте.</p>
          {list.length > 1 ? <div className="mt-6 flex gap-3">{list.map((e) => (<a key={e.id} href={"#" + e.id} className="btn btn-line">{e.short}</a>))}</div> : null}
        </div>
      </section>
      {list.map((e, k) => (
        <section key={e.id} id={e.id} className={"scroll-mt-4 py-14 sm:py-20 " + (k ? "bg-paper-deep" : "")}>
          <div className="wrap grid gap-10 lg:grid-cols-[21rem_1fr] lg:gap-16">
            <aside className="lg:sticky lg:top-8 lg:self-start">
              {list.length > 1 ? <h2 className="mb-6 text-3xl">{e.short}</h2> : null}
              <h3 className="text-xl">Держите под рукой</h3>
              <ul className="mt-4 grid gap-3">{e.registration.prepare.map((x) => (<li key={x} className="flex gap-3 leading-snug"><Icon name="check" className="mt-0.5 text-accent" />{x}</li>))}</ul>
              <a href={e.site} target="_blank" rel="noreferrer" className="btn btn-forest mt-6 w-full">Открыть {e.siteLabel} <Icon name="out" /></a>
              <h3 className="mt-10 text-xl">Где чаще ошибаются</h3>
              <ul className="mt-4 grid gap-3">{e.registration.mistakes.map((x) => (<li key={x} className="flex gap-3 leading-snug"><Icon name="x" className="mt-0.5 text-danger" />{x}</li>))}</ul>
            </aside>
            <ol className="rounded-2xl bg-white px-5 sm:px-8">
              {e.registration.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-2 border-b border-line py-7 last:border-0 sm:grid-cols-[4rem_1fr]">
                  <span className="display text-3xl text-accent">{i + 1}</span>
                  <div>
                    <h3 className="text-lg">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
                    {s.press ? <p className="mt-3 flex flex-wrap items-center gap-2 text-[0.95rem]">Кнопка на сайте <span className="rounded-lg bg-ink px-3 py-1.5 font-bold text-white">{s.press}</span></p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}
      <Footer title="Застряли на каком-то шаге? Пришлите скриншот" />
    </>
  );
}
