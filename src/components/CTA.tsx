"use client";

import Link from "next/link";
import { getDict } from "@/i18n/translations";
import { useLocale } from "@/lib/locale-context";
import { SITE } from "@/lib/site";

interface CTAButtonProps {
  exam?: string;
  message?: string;
  children?: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "field";
}

export function CTAButton({
  exam,
  message: customMessage,
  children,
  className = "",
  variant = "primary",
}: CTAButtonProps) {
  const locale = useLocale();
  const t = getDict(locale);
  const label = children ?? t.common.ctaTake;
  const message = customMessage
    ? customMessage
    : exam
    ? `${t.common.greetingExam} ${exam}.`
    : t.common.greeting;
  const href = SITE.whatsapp
    ? `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
    : "https://www.whatsapp.com/";
  const commonProps = {
    href,
    target: "_blank",
    rel: "noreferrer",
    "aria-label": `${label} ${t.common.whatsappAria}`,
  };

  if (variant === "secondary") {
    return (
      <a
        {...commonProps}
        className={
          "group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sun " +
          className
        }
      >
        {label}
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </a>
    );
  }

  if (variant === "dark") {
    return (
      <a
        {...commonProps}
        className={"btn btn-sun " + className}
      >
        {label}
      </a>
    );
  }

  if (variant === "field") {
    return (
      <a
        {...commonProps}
        className={"btn btn-white " + className}
      >
        {label}
      </a>
    );
  }

  return (
    <a
      {...commonProps}
      className={
        "btn btn-green " + className
      }
    >
      {label}
    </a>
  );
}

export function ExamLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={
        "group inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-accent-strong " +
        className
      }
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}
