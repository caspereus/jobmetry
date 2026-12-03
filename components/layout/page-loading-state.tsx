import { Loader } from "@/components/motion/loader";
import { cn } from "@/lib/utils";

type PageLoadingStateProps = {
  label?: string;
  className?: string;
};

export function PageLoadingState({
  label = "Loading",
  className,
}: PageLoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn(
        "glass flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-border/60 px-6 py-16",
        className,
      )}
    >
      <Loader variant="dots" size={28} label={label} />
      <p className="text-sm text-muted-foreground">{label}…</p>
    </div>
  );
}
