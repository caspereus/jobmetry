import { Button } from "@/components/ui/button";

type SignOutDialogProps = {
  open: boolean;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function SignOutDialog({
  open,
  isLoading = false,
  onConfirm,
  onCancel,
}: SignOutDialogProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-xl border border-border/80 bg-card p-6 shadow-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sign-out-dialog-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="sign-out-dialog-title" className="text-lg font-semibold">
          Sign out?
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          You&apos;ll need to sign in again to access your dashboard and
          applications.
        </p>

        <div className="mt-6 flex gap-3">
          <Button
            variant="outline"
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isLoading}
            aria-busy={isLoading || undefined}
            className="flex-1"
          >
            {isLoading ? "Signing out..." : "Yes, sign out"}
          </Button>
        </div>
      </div>
    </div>
  );
}
