import Link from "next/link";

export interface Crumb {
  label: string;
  href: string;
}

export function breadcrumbJsonLd(items: Crumb[], baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${baseUrl}${item.href === "/" ? "" : item.href}`,
    })),
  };
}

export function Breadcrumbs({
  items,
  label = "Хлебные крошки",
}: {
  items: Crumb[];
  label?: string;
}) {
  return (
    <nav aria-label={label} className="label breadcrumb">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={item.href} className="contents">
            {i > 0 && (
              <span aria-hidden="true">/</span>
            )}
            {last ? (
              <span className="text-ink" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link href={item.href}>{item.label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
