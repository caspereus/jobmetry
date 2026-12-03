import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

type LandingMarqueeProps = {
  children: ReactNode;
  label: string;
  className?: string;
  reverse?: boolean;
  duration?: string;
  gap?: string;
};

function cloneTrack(children: ReactNode, track: string) {
  return Children.map(children, (child, index) => {
    if (!isValidElement(child)) return child;

    return cloneElement(child as ReactElement, {
      key: `${track}-${child.key ?? index}`,
    });
  });
}

export function LandingMarquee({
  children,
  label,
  className,
  reverse = false,
  duration = "48s",
  gap = "0.75rem",
}: LandingMarqueeProps) {
  const trackClassName = cn(
    "flex min-w-max shrink-0 items-stretch [gap:var(--gap)]",
    reverse ? "animate-marquee-reverse" : "animate-marquee",
    "group-hover:[animation-play-state:paused]",
    "group-focus-within:[animation-play-state:paused]",
  );

  return (
    <div
      aria-label={label}
      className={className}
      style={
        {
          "--duration": duration,
          "--gap": gap,
        } as CSSProperties
      }
    >
      <ul className="mx-auto hidden max-w-6xl flex-wrap items-stretch gap-3 px-5 motion-reduce:flex sm:px-8">
        {cloneTrack(children, "static")}
      </ul>

      <div
        className={cn(
          "group relative overflow-hidden motion-reduce:hidden",
          "[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]",
        )}
      >
        <div className="flex w-max [gap:var(--gap)]">
          <ul className={trackClassName}>{cloneTrack(children, "a")}</ul>
          <ul aria-hidden className={trackClassName}>
            {cloneTrack(children, "b")}
          </ul>
        </div>
      </div>
    </div>
  );
}
