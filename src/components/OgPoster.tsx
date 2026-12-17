import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 } as const;

interface PosterBadge {
  text: string;
  accent?: boolean;
}

interface PosterProps {
  /** Подпись над заголовком (например, «Подготовка» или «О нас»). */
  label: string;
  /** Главный заголовок. */
  title: string;
  /** Подзаголовок под заголовком. */
  subtitle: string;
  /** Бейджи внизу карточки. */
  badges: PosterBadge[];
}

/**
 * Единый рендер OG-картинки (1200×630) через Satori.
 *
 * ВАЖНО: Satori требует явного `display: flex` у каждого элемента с более чем
 * одним ребёнком, а многострочный текст рендерится только внутри flex-контейнера
 * с `flexWrap: "wrap"`. Все строки собираем в единый шаблонный литерал, чтобы у
 * элемента был один текстовый узел.
 */
export function renderOgPoster({
  label,
  title,
  subtitle,
  badges,
}: PosterProps): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0d0d0d",
          color: "#eaffd0",
          fontFamily: "Unbounded, Manrope, sans-serif",
          border: "16px solid #224f10",
          padding: 64,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 2,
              fontWeight: 800,
              textTransform: "uppercase",
              color: "#eaffd0",
            }}
          >
            ExamAssist
          </div>
          <div
            style={{
              display: "flex",
              background: "#b0e454",
              color: "#0d0d0d",
              borderRadius: 6,
              padding: "8px 24px",
              fontWeight: 700,
              letterSpacing: 1,
              fontSize: 26,
              textTransform: "uppercase",
            }}
          >
            {label}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 60,
              lineHeight: 1.12,
              maxWidth: 1000,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 26,
              color: "#c8e5ac",
              fontWeight: 600,
              maxWidth: 900,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            fontSize: 30,
          }}
        >
          {badges.map((badge) => (
            <div
              key={badge.text}
              style={{
                display: "flex",
                border: "3px solid #b0e454",
                borderRadius: 6,
                padding: "8px 24px",
                fontFamily: "monospace",
                background: badge.accent ? "#b0e454" : "#224f10",
                color: badge.accent ? "#0d0d0d" : "#eaffd0",
              }}
            >
              {badge.text}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
