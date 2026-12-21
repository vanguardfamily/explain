import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExamLogo } from "@/components/ExamLogo";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { PAGES } from "@/content/guide";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: { absolute: "Как записаться на экзамен, ExamAssist" } };

export default async function RegistrationHub({ params }: { params: Promise<{ locale: string }> }) {
  if (!isLocale((await params).locale)) notFound();
  return (
    <>
      <Header />
      <section className="forest">
        <div className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-2 lg:gap-16 lg:pb-24">
          <div>
            <h1 className="text-[clamp(1.75rem,4vw,3rem)]">На какой экзамен записываемся?</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-paper/85">Покажем каждый шаг: аккаунт, запись, подтверждение. Дату выбирайте вместе с техническим специалистом.</p>
          </div>
          <ul className="grid gap-3">
            {PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}/registration`} className="ticket [--stub:4.75rem]">
                  <span className="flex flex-wrap items-center gap-4 py-6 pl-5 sm:pl-7">{p.logos.map((l) => (<ExamLogo key={l.alt} logo={l} />))}</span>
                  <span className="ticket-stub flex items-center justify-center"><Icon name="arrow" size={24} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Footer />
    </>
  );
}
