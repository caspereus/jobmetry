"use client";

import { useSyncExternalStore, type CSSProperties } from "react";

import { ShaderBackground } from "@/components/motion/shader-background";
import { cn } from "@/lib/utils";

function subscribeNoop() {
  return () => {};
}

function subscribeDarkClass(onChange: () => void) {
  const root = document.documentElement;
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function subscribeSm(onChange: () => void) {
  const media = window.matchMedia("(min-width: 640px)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useIsClient() {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}

/** Prefer the live `dark` class so we stay in sync with next-themes. */
function useIsDark() {
  return useSyncExternalStore(
    subscribeDarkClass,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
}

function useIsSm() {
  return useSyncExternalStore(
    subscribeSm,
    () => window.matchMedia("(min-width: 640px)").matches,
    () => false,
  );
}

const ditherLight = {
  colorFront: "#4d9a8c",
  colorBack: "#ffffff",
  shape: "simplex" as const,
  type: "4x4" as const,
  size: 3.25,
  scale: 1.05,
  speed: 0.1,
};

const ditherDark = {
  colorFront: "#62a898",
  colorBack: "#151515",
  shape: "simplex" as const,
  type: "4x4" as const,
  size: 3.25,
  scale: 1.05,
  speed: 0.1,
};

type DitherPlacement = "bottom" | "bottom-right" | "right";

function maskStyle(image: string): CSSProperties {
  return { maskImage: image, WebkitMaskImage: image };
}

/**
 * Full-canvas dither, masked away from the left copy column.
 * Mobile stays a bottom wash so stacked headlines stay clean.
 */
const ditherMaskStyles: Record<
  DitherPlacement,
  { mobile: CSSProperties; desktop: CSSProperties }
> = {
  bottom: {
    mobile: maskStyle(
      "linear-gradient(to bottom, transparent 0%, transparent 62%, black 100%)",
    ),
    desktop: maskStyle(
      "linear-gradient(to bottom, transparent 0%, transparent 58%, black 100%)",
    ),
  },
  "bottom-right": {
    mobile: maskStyle(
      "radial-gradient(ellipse 85% 90% at 100% 100%, black 0%, transparent 72%)",
    ),
    desktop: maskStyle(
      "radial-gradient(ellipse 58% 95% at 100% 100%, black 0%, transparent 70%)",
    ),
  },
  right: {
    mobile: maskStyle(
      "radial-gradient(ellipse 110% 58% at 80% 100%, black 0%, transparent 70%)",
    ),
    desktop: maskStyle(
      [
        "radial-gradient(ellipse 42rem 48rem at calc(100% + 2rem) 34%, black 0%, transparent 64%)",
        "radial-gradient(ellipse 70% 46% at 88% 100%, black 0%, transparent 68%)",
      ].join(", "),
    ),
  },
};

type LandingHeroDecorationProps = {
  placement?: DitherPlacement;
};

export function LandingHeroDecoration({
  placement = "bottom",
}: LandingHeroDecorationProps) {
  const mounted = useIsClient();
  const isDark = useIsDark();
  const isSm = useIsSm();
  const dither = isDark ? ditherDark : ditherLight;
  const themeKey = isDark ? "dark" : "light";
  const mask = ditherMaskStyles[placement][isSm ? "desktop" : "mobile"];

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 bg-background"
        aria-hidden
      />

      {mounted ? (
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={mask}
        >
          <ShaderBackground
            key={`dither-${themeKey}-${placement}`}
            variant="dithering"
            className="absolute inset-0"
            {...dither}
          />
        </div>
      ) : null}
    </>
  );
}

export const landingHeroBackgroundClassName =
  "relative overflow-hidden bg-background";

export const landingHeroAsideClassName = cn(
  landingHeroBackgroundClassName,
  "border-l border-border/40",
);
