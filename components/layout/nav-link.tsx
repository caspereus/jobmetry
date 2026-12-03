"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId } from "react";
import { SPRING_LAYOUT } from "@/lib/ease";
import { type NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  item: NavItem;
  layoutId?: string;
  onNavigate?: () => void;
  showLabel?: boolean;
  className?: string;
};

export function NavLink({
  item,
  layoutId,
  onNavigate,
  showLabel = true,
  className,
}: NavLinkProps) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const isActive = pathname === item.href;
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium outline-none transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        isActive
          ? "text-foreground"
          : "text-muted-foreground hover:bg-primary/5 hover:text-foreground",
        className,
      )}
    >
      {isActive && layoutId ? (
        <motion.span
          layoutId={layoutId}
          transition={reduce ? { duration: 0 } : SPRING_LAYOUT}
          className="absolute inset-0 rounded-xl border border-border/60 bg-primary/10"
        />
      ) : null}
      <Icon
        className={cn(
          "relative size-[18px] shrink-0",
          isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
        )}
        aria-hidden="true"
      />
      {showLabel ? (
        <span className="relative truncate">{item.label}</span>
      ) : (
        <span className="sr-only">{item.label}</span>
      )}
    </Link>
  );
}

type NavListProps = {
  items: NavItem[];
  layoutId?: string;
  onNavigate?: () => void;
  showLabel?: boolean;
  className?: string;
};

export function NavList({
  items,
  layoutId,
  onNavigate,
  showLabel = true,
  className,
}: NavListProps) {
  return (
    <ul className={cn("flex flex-col gap-1", className)}>
      {items.map((item) => (
        <li key={item.href}>
          <NavLink
            item={item}
            layoutId={layoutId}
            onNavigate={onNavigate}
            showLabel={showLabel}
          />
        </li>
      ))}
    </ul>
  );
}

export function useNavLayoutId() {
  return useId();
}
