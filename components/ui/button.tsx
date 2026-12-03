"use client";

import Link from "next/link";
import { cva } from "class-variance-authority";
import { motion } from "motion/react";
import {
  forwardRef,
  isValidElement,
  type ComponentProps,
  type ReactElement,
  type Ref,
} from "react";
import {
  Button as MotionButton,
  getButtonClassName,
  useButtonMotion,
  type ButtonSize as MotionButtonSize,
  type ButtonVariant as MotionButtonVariant,
} from "@/components/motion/button";
import { cn } from "@/lib/utils";

type UiButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "link";

type UiButtonSize = "default" | "sm" | "lg" | "icon" | "icon-sm";

const VARIANT_MAP: Record<UiButtonVariant, MotionButtonVariant> = {
  default: "primary",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  destructive: "destructive",
  link: "ghost",
};

const SIZE_MAP: Record<UiButtonSize, MotionButtonSize> = {
  default: "md",
  sm: "sm",
  lg: "lg",
  icon: "icon",
  "icon-sm": "icon",
};

const EXTRA_VARIANT_CLASS: Partial<Record<UiButtonVariant, string>> = {
  link: "h-auto rounded-none px-0 text-primary underline-offset-4 hover:bg-transparent hover:text-primary/80",
};

const EXTRA_SIZE_CLASS: Partial<Record<UiButtonSize, string>> = {
  "icon-sm":
    "size-10 [&_svg:not([class*='size-'])]:size-4 sm:size-6 sm:[&_svg:not([class*='size-'])]:size-3",
};

const MotionLink = motion.create(Link);

function isLinkRender(render: ReactElement): boolean {
  if (render.type === Link) return true;

  const props = render.props as { href?: unknown };
  return "href" in props && props.href != null;
}

const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium select-none transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary:
          "border border-border bg-card text-foreground hover:border-border",
        outline:
          "border border-border bg-background text-foreground hover:bg-muted",
        ghost:
          "text-muted-foreground hover:bg-primary/5 hover:text-foreground",
        destructive:
          "border-0 bg-destructive text-white hover:bg-destructive/90 dark:text-black",
        link: "h-auto rounded-none px-0 text-primary underline-offset-4 hover:bg-transparent hover:text-primary/80",
      },
      size: {
        // Comfortable mobile tap size; compact from sm+
        default: "h-10 gap-2 rounded-full px-5 text-sm",
        sm: "h-10 min-h-10 gap-1.5 rounded-full px-3.5 text-sm sm:h-8 sm:min-h-0 sm:px-3 sm:text-xs",
        lg: "h-12 min-h-12 gap-2 rounded-full px-6 text-base",
        icon: "size-10 rounded-lg sm:size-8",
        "icon-sm":
          "size-10 rounded-lg [&_svg:not([class*='size-'])]:size-4 sm:size-6 sm:[&_svg:not([class*='size-'])]:size-3",
      },
      animation: {
        all: "",
        none: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      animation: "all",
    },
  },
);

type ButtonProps = Omit<ComponentProps<typeof MotionButton>, "variant" | "size"> & {
  variant?: UiButtonVariant;
  size?: UiButtonSize;
  animation?: "all" | "none";
  render?: ReactElement;
  nativeButton?: boolean;
};

function ButtonInner({
  className = "",
  variant = "default",
  size = "default",
  animation = "all",
  children,
  render,
  nativeButton: _nativeButton, // eslint-disable-line @typescript-eslint/no-unused-vars
  pressScale = 0.93,
  ripple,
  whileHover,
  whileTap,
  disabled,
  ref,
  ...props
}: ButtonProps & { ref?: Ref<HTMLButtonElement> }) {
  const motionVariant = VARIANT_MAP[variant];
  const motionSize = SIZE_MAP[size];
  const resolvedPressScale = animation === "none" ? 1 : pressScale;
  const resolvedClassName = cn(
    EXTRA_VARIANT_CLASS[variant],
    EXTRA_SIZE_CLASS[size],
    className,
  );
  const motionInteraction = useButtonMotion({
    pressScale: resolvedPressScale,
    whileHover,
    whileTap: animation === "none" ? undefined : whileTap,
  });

  if (render && isValidElement(render) && isLinkRender(render)) {
    const linkProps = render.props as ComponentProps<typeof Link>;

    return (
      <MotionLink
        ref={ref as never}
        href={linkProps.href}
        prefetch={linkProps.prefetch}
        replace={linkProps.replace}
        scroll={linkProps.scroll}
        shallow={linkProps.shallow}
        locale={linkProps.locale}
        onClick={linkProps.onClick}
        aria-label={props["aria-label"] ?? linkProps["aria-label"]}
        aria-labelledby={props["aria-labelledby"] ?? linkProps["aria-labelledby"]}
        aria-describedby={props["aria-describedby"] ?? linkProps["aria-describedby"]}
        aria-expanded={props["aria-expanded"] ?? linkProps["aria-expanded"]}
        aria-busy={props["aria-busy"] ?? linkProps["aria-busy"]}
        id={props.id ?? linkProps.id}
        tabIndex={props.tabIndex ?? linkProps.tabIndex}
        title={props.title ?? linkProps.title}
        {...motionInteraction}
        aria-disabled={disabled || undefined}
        className={getButtonClassName({
          variant: motionVariant,
          size: motionSize,
          ripple,
          className: cn(
            resolvedClassName,
            linkProps.className,
            disabled && "pointer-events-none opacity-50",
          ),
        })}
      >
        {children ?? linkProps.children}
      </MotionLink>
    );
  }

  return (
    <MotionButton
      ref={ref}
      variant={motionVariant}
      size={motionSize}
      pressScale={resolvedPressScale}
      ripple={ripple}
      whileHover={whileHover}
      whileTap={animation === "none" ? undefined : whileTap}
      disabled={disabled}
      className={resolvedClassName}
      {...props}
    >
      {children}
    </MotionButton>
  );
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  props,
  ref,
) {
  return <ButtonInner {...props} ref={ref} />;
});

Button.displayName = "Button";

export { Button, buttonVariants };
