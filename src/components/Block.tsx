/* Раздел: слева заголовок и пояснение (прилипают), справа содержание. */
export function Block({ id, title, text, children, tone = "" }: { id?: string; title: string; text?: string; children: React.ReactNode; tone?: string }) {
  return (
    <section id={id} className={"scroll-mt-14 py-14 sm:py-20 " + tone}>
      <div className="wrap grid gap-8 lg:grid-cols-[19rem_1fr] lg:gap-14">
        <div>
          <div className="lg:sticky lg:top-24">
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)]">{title}</h2>
            {text ? <p className="mt-3 max-w-prose text-ink-soft">{text}</p> : null}
          </div>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
