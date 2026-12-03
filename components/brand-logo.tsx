import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  href?: string;
  size?: "sm" | "base" | "md" | "lg";
  className?: string;
};

const sizeClasses = {
  sm: "text-lg",
  base: "text-xl sm:text-2xl",
  md: "text-xl",
  lg: "text-2xl",
} as const;

export function BrandLogo({
  href = "/",
  size = "md",
  className,
}: BrandLogoProps) {
  const content = (
    <span
      className={cn(
        "inline-flex items-baseline font-brand font-bold tracking-tight text-foreground",
        sizeClasses[size],
        className,
      )}
    >
      Jobmetry
    </span>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
