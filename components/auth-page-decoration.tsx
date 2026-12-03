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
  size: 5,
  scale: 1.4,
  speed: 0.04,
};

const ditherDark = {
  colorFront: "#4a8a7e",
  colorBack: "#151515",
  shape: "wave" as const,
  type: "4x4" as const,
  size: 5,
  scale: 1.4,
  speed: 0.04,
};

const ditherMask = {
  maskImage:
    "radial-gradient(ellipse 90% 70% at 50% 100%, black 0%, transparent 72%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 90% 70% at 50% 100%, black 0%, transparent 72%)",
} as const;

export function AuthPageDecoration() {
  const mounted = useIsClient();
  const isDark = useIsDark();
  const dither = isDark ? ditherDark : ditherLight;
  const themeKey = isDark ? "dark" : "light";

  if (!mounted) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="absolute inset-0" style={ditherMask}>
        <ShaderBackground
          key={`auth-dither-${themeKey}`}
          variant="dithering"
          className="absolute inset-0"
          {...dither}
        />
      </div>
    </div>
  );
}
