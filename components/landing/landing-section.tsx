import {
  landingSectionClass,
  landingShellClass,
} from "@/lib/landing-layout";
import { cn } from "@/lib/utils";

type LandingSectionProps = {
  children: React.ReactNode;
  className?: string;
  shellClassName?: string;
  as?: "section" | "div";
  id?: string;
};

export function LandingSection({
  children,
  className,
  shellClassName,
  as: Tag = "section",
  id,
}: LandingSectionProps) {
  return (
    <Tag id={id} className={cn(landingSectionClass, className)}>
      <div className={cn(landingShellClass, shellClassName)}>{children}</div>
    </Tag>
  );
}
