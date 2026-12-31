import { SCHEME, cameraScheme } from "@/content/scheme";
import { getT } from "@/i18n/ui";

/* Куда поставить второй телефон на CSCA. */
export function CameraScheme({ locale }: { locale: string }) {
  const t = getT(locale);
  return (
    <figure className="mt-4 rounded-2xl bg-white p-6 sm:p-8">
      <figcaption className="display text-xl">{t("Куда поставить второй телефон")}</figcaption>
      <div className="-mx-4 mt-4 max-w-3xl sm:mx-auto" dangerouslySetInnerHTML={{ __html: cameraScheme(SCHEME[locale] ?? SCHEME.ru) }} />
    </figure>
  );
}
