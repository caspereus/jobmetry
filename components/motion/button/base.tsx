"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";
import {
  forwardRef,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useRef,
  useState,
} from "react";
import { EASE_OUT, SPRING_PRESS } from "@/lib/ease";
import { cn } from "@/lib/utils";
import { useHoverCapable } from "@/lib/hooks/use-hover-capable";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "outline"
  | "destructive";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends Omit<
  HTMLMotionProps<"button">,
  "children"
> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pressScale?: number;
  /** Spawn a Material-style ripple from the press point. Off by default. */
  ripple?: boolean;
  children?: ReactNode;
}

type Ripple = { id: number; x: number; y: number; size: number };

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "border border-border bg-card text-foreground hover:border-border",
  ghost: "text-muted-foreground hover:text-foreground hover:bg-primary/5",
  outline:
    "border border-border bg-background text-foreground hover:bg-muted",
  destructive:
    "border-0 bg-destructive text-white hover:bg-destructive/90 dark:text-black",
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  // Comfortable mobile tap size; compact from sm+
  sm: "h-10 min-h-10 px-3.5 text-sm gap-1.5 rounded-full sm:h-8 sm:min-h-0 sm:px-3 sm:text-xs",
  md: "h-10 px-5 text-sm gap-2 rounded-full",
  lg: "h-12 min-h-12 px-6 text-base gap-2 rounded-full",
  icon: "size-10 rounded-lg sm:size-8",
};

const BASE_CLASS =
  "inline-flex items-center justify-center font-medium select-none transition-colors disabled:pointer-events-none disabled:opacity-50";

export function getButtonClassName({
  variant = "primary",
  size = "md",
  ripple = false,
  className,
}: Pick<ButtonProps, "variant" | "size" | "ripple" | "className">) {
  return cn(
    BASE_CLASS,
    ripple && "relative overflow-hidden",
    VARIANT_CLASS[variant],
    SIZE_CLASS[size],
    className,
  );
}

export function useButtonMotion({
  pressScale = 0.93,
  whileHover: whileHoverProp,
  whileTap: whileTapProp,
}: {
  pressScale?: number;
  whileHover?: HTMLMotionProps<"button">["whileHover"];
  whileTap?: HTMLMotionProps<"button">["whileTap"];
} = {}) {
  const reduce = useReducedMotion();
  const canHover = useHoverCapable();

  return {
    whileTap: whileTapProp ?? (reduce ? undefined : { scale: pressScale }),
    whileHover:
      whileHoverProp ?? (reduce || !canHover ? undefined : { scale: 1.02 }),
    transition: SPRING_PRESS,
  };
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      pressScale = 0.93,
      ripple = false,
      className,
      children,
      onPointerDown,
      whileHover,
      whileTap,
      ...rest
    },
    ref,
  ) {
    const reduce = useReducedMotion();
    const [ripples, setRipples] = useState<Ripple[]>([]);
    const nextId = useRef(0);
    const motionProps = useButtonMotion({
      pressScale,
      whileHover,
      whileTap,
    });

    const handlePointerDown = useCallback(
      (event: PointerEvent<HTMLButtonElement>) => {
        if (ripple && !reduce) {
          const rect = event.currentTarget.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height) * 2;
          setRipples((prev) => [
            ...prev,
            {
              id: nextId.current++,
              x: event.clientX - rect.left,
              y: event.clientY - rect.top,
              size,
            },
          ]);
        }
        onPointerDown?.(event);
      },
      [ripple, reduce, onPointerDown],
    );

    return (
      <motion.button
        ref={ref}
        type="button"
        {...motionProps}
        onPointerDown={handlePointerDown}
        className={getButtonClassName({ variant, size, ripple, className })}
        {...rest}
      >
        {ripple && !reduce ? (
          <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <AnimatePresence>
              {ripples.map((r) => (
                <motion.span
                  key={r.id}
                  className="absolute rounded-full bg-current"
                  style={{
                    left: r.x,
                    top: r.y,
                    width: r.size,
                    height: r.size,
                    x: "-50%",
                    y: "-50%",
                  }}
                  initial={{ scale: 0.05, opacity: 0.3 }}
                  animate={{ scale: 1, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.6, ease: EASE_OUT }}
                  onAnimationComplete={() =>
                    setRipples((prev) => prev.filter((x) => x.id !== r.id))
                  }
                />
              ))}
            </AnimatePresence>
          </span>
        ) : null}
        {children}
      </motion.button>
    );
  },
);
