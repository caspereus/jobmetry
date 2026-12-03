"use client";

import { useSyncExternalStore } from "react";

import { ShaderBackground } from "@/components/motion/shader-background";

function subscribeNoop() {
  return () => {};
}

function subscribeDarkClass(onChange: () => void) {
  const root = document.documentElement;
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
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

const ditherLight = {
  colorFront: "#6db8aa",
  colorBack: "#ffffff",
  shape: "wave" as const,
  type: "4x4" as const,
  size: 4.5,
  scale: 1.2,
  speed: 0.035,
};

const ditherDark = {
  colorFront: "#4a8a7e",
  colorBack: "#151515",
  shape: "wave" as const,
  type: "4x4" as const,
  size: 4.5,
  scale: 1.2,
  speed: 0.035,
};

const ditherMask = {
  maskImage:
    "radial-gradient(ellipse 90% 78% at 88% 0%, black 0%, transparent 72%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 90% 78% at 88% 0%, black 0%, transparent 72%)",
} as const;

export function DashboardDecoration() {
  const mounted = useIsClient();
  const isDark = useIsDark();
  const dither = isDark ? ditherDark : ditherLight;
  const themeKey = isDark ? "dark" : "light";

  if (!mounted) {
    return null;
  }

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] sm:h-[32rem]"
      aria-hidden
    >
      <div className="absolute inset-0" style={ditherMask}>
        <ShaderBackground
          key={`dashboard-dither-${themeKey}`}
          variant="dithering"
          className="absolute inset-0"
          {...dither}
        />
      </div>
    </div>
  );
}
