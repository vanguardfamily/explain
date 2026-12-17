import Image from "next/image";
import type { ExamLogo as LogoAsset } from "@/lib/site";

const LOGO_HEIGHT = { sm: 16, md: 24, lg: 34 } as const;

interface ExamLogoProps {
  logo: LogoAsset;
  size?: keyof typeof LOGO_HEIGHT;
  bare?: boolean;
  className?: string;
}

export function ExamLogo({
  logo,
  size = "md",
  bare = false,
  className,
}: ExamLogoProps) {
  const height = LOGO_HEIGHT[size];
  const width = Math.round((logo.width / logo.height) * height);
  const suffix = className ? ` ${className}` : "";
  const contrastClass = logo.src.includes("/shl.")
    ? " exam-logo-contrast"
    : "";

  const image = (
    <Image
      src={logo.src}
      alt=""
      width={width}
      height={height}
      unoptimized
      className="block"
      style={{ width, height }}
    />
  );

  if (bare) {
    return (
      <span className={`exam-logo inline-flex items-center${contrastClass}${suffix}`}>
        {image}
      </span>
    );
  }

  return (
    <span className={`exam-logo plate${size === "lg" ? " plate-lg" : ""}${contrastClass}${suffix}`}>
      {image}
    </span>
  );
}
