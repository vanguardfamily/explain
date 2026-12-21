import { GIFT as RU } from "@/content/guide";
import { tr } from "@/content/localize";
import { getT } from "@/i18n/ui";

const WAVE = [0.4, 0.8, 0.55, 1, 0.7, 0.45, 0.9, 0.6, 0.35, 0.75, 0.5, 0.95, 0.65, 0.4];

/* Объёмная анимированная книга. Наведите — обложка откроется. */
export function GiftBook({ small = false, locale }: { small?: boolean; locale: string }) {
  const t = getT(locale);
  const GIFT = tr(locale, RU);
  return (
    <div
      className="book-scene"
      style={small ? ({ ["--bw" as string]: "120px" } as React.CSSProperties) : undefined}
      aria-label={`${t("Книга")} «${GIFT.title} ${GIFT.titleLine2}»`}
      role="img"
    >
      <div className="book-glow" aria-hidden="true" />
      {!small ? (
        <>
          <span className="book-float-sym" style={{ top: "6%", left: "2%" }} aria-hidden="true">/θ/</span>
          <span className="book-float-sym" style={{ top: "20%", right: "0%", animationDelay: "-2s" }} aria-hidden="true">/ð/</span>
          <span className="book-float-sym" style={{ bottom: "16%", left: "0%", animationDelay: "-4s" }} aria-hidden="true">/r/</span>
          <span className="book-float-sym" style={{ bottom: "4%", right: "6%", animationDelay: "-1s" }} aria-hidden="true">/æ/</span>
        </>
      ) : null}
      <div className="book" aria-hidden="true">
        <div className="book-back" />
        <div className="book-spine">
          <span>{`${GIFT.title} ${GIFT.titleLine2}`.toUpperCase()} · EXAMASSIST</span>
        </div>
        <div className="book-edge" />
        <div className="book-edge-top" />
        <div className="book-page">
          <h5>{t("День 1")}</h5>
          <p>
            {t("Звуки")} <span className="ipa">/θ/</span>, <span className="ipa">/ð/</span>: think, three, this, that.
          </p>
          <div className="lines">
            <i style={{ width: "92%" }} />
            <i style={{ width: "80%" }} />
            <i style={{ width: "88%" }} />
            <i style={{ width: "64%" }} />
            <i style={{ width: "85%" }} />
            <i style={{ width: "72%" }} />
          </div>
        </div>
        <div className="book-cover">
          <div className="book-cover-inside" />
          <div className="book-cover-front">
            <span className="bk-tag">{t("Произношение")}</span>
            <p className="bk-title">
              {GIFT.title}
              <br />
              <span>{GIFT.titleLine2}</span>
            </p>
            <p className="bk-sub">{GIFT.subtitle}</p>
            <div className="bk-wave">
              {WAVE.map((h, i) => (
                <i key={i} style={{ height: `${h * 100}%`, animationDelay: `${-i * 0.11}s` }} />
              ))}
            </div>
            <p className="bk-brand">ExamAssist</p>
          </div>
        </div>
      </div>
    </div>
  );
}
